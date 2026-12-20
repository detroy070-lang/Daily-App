/* Daily App · Voz — captura de audio con un solo toque (sin abrir el teclado) y envío a /api/voz.
   Piezas (todas aquí para no repetir lógica en cada módulo):
   - permiso/capacidades: supported(), mic()
   - grabadora: start() → { stop(), cancel() } con nivel de voz real (Web Audio), contador y límite de tiempo
   - transcripción: probe() (¿hay proveedor?) y transcribe(blob, token)
   La interpretación y el guardado los sigue haciendo la app (L.parse + hoja de confirmación). */
(function () {
  'use strict';
  var MAX_MS = 60000, MIN_MS = 700, VOICE_LVL = 0.045, MIN_VOICED_MS = 250;
  // Formatos en el orden que prefiere cada navegador: Safari (iPhone) graba mp4/aac; Chrome y Android, webm/opus.
  var MIMES = ['audio/mp4', 'audio/webm;codecs=opus', 'audio/webm', 'audio/ogg;codecs=opus', 'audio/ogg'];
  function pickMime(MR) { MR = MR || window.MediaRecorder; if (!MR) return ''; if (!MR.isTypeSupported) return ''; for (var i = 0; i < MIMES.length; i++) { try { if (MR.isTypeSupported(MIMES[i])) return MIMES[i]; } catch (e) {} } return ''; }
  function supported() { return !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder && window.isSecureContext !== false); }
  var fmtTime = function (ms) { var s = Math.floor(ms / 1000); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  // Nivel 0..1 a partir de las muestras del analizador (0..255, centradas en 128).
  function level(bytes) { var sum = 0; for (var i = 0; i < bytes.length; i++) { var v = (bytes[i] - 128) / 128; sum += v * v; } return bytes.length ? Math.min(1, Math.sqrt(sum / bytes.length) * 3) : 0; }
  // Mensajes claros para cada fallo de permiso o de dispositivo.
  function errMsg(e) { var n = e && e.name || '';
    if (n === 'NotAllowedError' || n === 'SecurityError' || n === 'PermissionDeniedError') return { code: 'permiso', text: 'No tengo permiso para usar el micrófono. Actívalo en los ajustes del navegador o escribe a mano.' };
    if (n === 'NotFoundError' || n === 'OverconstrainedError' || n === 'DevicesNotFoundError') return { code: 'sin_mic', text: 'No encuentro un micrófono en este dispositivo.' };
    if (n === 'NotReadableError' || n === 'AbortError') return { code: 'ocupado', text: 'El micrófono está ocupado por otra app o llamada. Ciérrala e intenta de nuevo.' };
    return { code: 'error', text: 'No pude empezar a grabar. Intenta de nuevo o escribe a mano.' }; }

  // Grabadora. opts: { maxMs, onLevel(0..1), onTick(ms), onEnd(reason) }  reason: 'max' | 'interrumpido'
  async function start(opts) {
    opts = opts || {}; var maxMs = opts.maxMs || MAX_MS;
    if (!supported()) throw { code: 'incompatible', text: 'Este navegador no puede grabar voz. Usa el micrófono del teclado o escribe a mano.' };
    var stream; try { stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } }); } catch (e) { throw errMsg(e); }
    var mime = pickMime(), rec, chunks = [], t0 = Date.now(), voiced = 0, peak = 0, last = t0, done = false, raf = 0, timer = 0, ctx = null, an = null, buf = null, finish, wait;
    function release() { done = true; clearInterval(timer); cancelAnimationFrame(raf); try { stream.getTracks().forEach(function (t) { t.onended = null; t.stop(); }); } catch (e) {}
      try { if (ctx && ctx.state !== 'closed') ctx.close(); } catch (e) {} ctx = an = buf = null; document.removeEventListener('visibilitychange', onHide); }
    function onHide() { if (document.hidden && !done) { var r = rec; interrupt('interrumpido'); void r; } }
    function interrupt(why) { if (done) return; try { rec.onstop = null; if (rec.state !== 'inactive') rec.stop(); } catch (e) {} release(); if (opts.onEnd) opts.onEnd(why); }
    try { rec = mime ? new MediaRecorder(stream, { mimeType: mime, audioBitsPerSecond: 32000 }) : new MediaRecorder(stream); } catch (e) { release(); throw errMsg(e); }
    rec.ondataavailable = function (ev) { if (ev.data && ev.data.size) chunks.push(ev.data); };
    rec.onerror = function () { interrupt('interrumpido'); };
    // Si el sistema corta el micrófono (llamada, otra app), se cancela y se avisa.
    stream.getTracks().forEach(function (t) { t.onended = function () { interrupt('interrumpido'); }; });
    document.addEventListener('visibilitychange', onHide);
    try { var AC = window.AudioContext || window.webkitAudioContext; if (AC) { ctx = new AC(); if (ctx.resume) ctx.resume().catch(function () {}); var src = ctx.createMediaStreamSource(stream); an = ctx.createAnalyser(); an.fftSize = 512; src.connect(an); buf = new Uint8Array(an.fftSize); } } catch (e) { ctx = an = null; }
    function loop() { if (done) return; var now = Date.now(), dt = now - last; last = now;
      if (an) { an.getByteTimeDomainData(buf); var l = level(buf); if (l > peak) peak = l; if (l > VOICE_LVL) voiced += dt; if (opts.onLevel) opts.onLevel(l); }
      raf = requestAnimationFrame(loop); }
    rec.start(250); loop();
    timer = setInterval(function () { var ms = Date.now() - t0; if (opts.onTick) opts.onTick(ms); if (ms >= maxMs && !done) { stop().then(function (r) { if (opts.onEnd) opts.onEnd('max', r); }); } }, 250);
    function stop() { if (wait) return wait; wait = new Promise(function (res) { finish = res;
      if (done) { res(null); return; }
      rec.onstop = function () { var ms = Date.now() - t0, type = (rec.mimeType || mime || 'audio/mp4').split(';')[0], blob = new Blob(chunks, { type: type }); release();
        res({ blob: blob, type: type, ms: ms, peak: peak, voiced: voiced >= MIN_VOICED_MS || (!an && blob.size > 4000), tooShort: ms < MIN_MS }); };
      try { rec.stop(); } catch (e) { release(); res(null); } }); return wait; }
    function cancel() { if (done) return; try { rec.onstop = null; if (rec.state !== 'inactive') rec.stop(); } catch (e) {} release(); if (finish) finish(null); }
    return { stop: stop, cancel: cancel, mime: mime };
  }

  // ¿El servidor tiene proveedor de transcripción? (se pregunta una vez por sesión)
  var probed = null;
  function probe(f) { if (probed) return probed; probed = (f || fetch)('/api/voz', { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : { enabled: false }; }).then(function (j) { return !!(j && j.enabled); }).catch(function () { probed = null; return false; }); return probed; }
  // Envía el audio y devuelve el texto. Una sola petición a la vez (evita duplicados por varias pulsaciones).
  var busy = false;
  async function transcribe(blob, token, f) {
    if (busy) throw { code: 'ocupado', text: 'Ya estoy transcribiendo, espera un momento.' };
    if (!token) throw { code: 'sesion', text: 'Inicia sesión para usar la voz.' };
    if (typeof navigator !== 'undefined' && navigator.onLine === false) throw { code: 'sin_red', text: 'Sin conexión. Escribe a mano; la voz necesita internet.' };
    busy = true;
    try { var r = await (f || fetch)('/api/voz', { method: 'POST', headers: { 'Content-Type': blob.type, Authorization: 'Bearer ' + token }, body: blob });
      if (r.status === 501) throw { code: 'sin_proveedor', text: 'La voz por servidor no está activada.' };
      if (r.status === 429) throw { code: 'limite', text: 'Llegaste al límite de notas de voz de hoy. Escribe a mano o usa el micrófono del teclado.' };
      if (r.status === 413) throw { code: 'grande', text: 'La nota quedó muy larga. Graba un mensaje más corto.' };
      if (r.status === 422) throw { code: 'vacio', text: 'No te escuché. Acércate al micrófono y habla de una.' };
      if (r.status === 401) throw { code: 'sesion', text: 'Tu sesión venció. Entra de nuevo.' };
      if (!r.ok) throw { code: 'proveedor', text: 'No pude pasar tu voz a texto. Intenta de nuevo o escribe a mano.' };
      var j = await r.json(); var t = String(j.text || '').trim();
      if (!t) throw { code: 'vacio', text: 'No te escuché. Acércate al micrófono y habla de una.' };
      return t;
    } catch (e) { if (e && e.code) throw e; throw { code: 'sin_red', text: 'No pude conectar. Revisa tu internet o escribe a mano.' }; }
    finally { busy = false; } }

  window.Voz = { supported: supported, pickMime: pickMime, fmtTime: fmtTime, level: level, errMsg: errMsg, start: start, probe: probe, transcribe: transcribe, MAX_MS: MAX_MS };
})();
