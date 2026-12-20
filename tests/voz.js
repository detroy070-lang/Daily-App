// Voz por servidor: formatos, nivel de audio, errores, transcripción (sin gastar nada: todo simulado), /api/voz y el botón en pantalla.
const fs = require('fs'), path = require('path'), vm = require('vm');
const { open, sleep } = require('./harness.js');
const o = {};
(async () => {
  // ---- 1. Módulo del navegador (voz.js) con navegadores simulados ----
  const win = { isSecureContext: true, addEventListener() {} };
  const ctx = vm.createContext({ window: win, navigator: { onLine: true, mediaDevices: { getUserMedia() {} } }, document: { addEventListener() {}, removeEventListener() {}, hidden: false }, setInterval, clearInterval, requestAnimationFrame: () => 0, cancelAnimationFrame() {}, Blob, fetch: undefined, console });
  vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'voz.js'), 'utf8'), ctx); const V = win.Voz;
  const MR = ok => ({ isTypeSupported: t => ok.includes(t) });
  o.safariEligeMp4 = V.pickMime(MR(['audio/mp4'])) === 'audio/mp4';
  o.chromeEligeWebm = V.pickMime(MR(['audio/webm;codecs=opus', 'audio/webm'])) === 'audio/webm;codecs=opus';
  o.sinFormatoNoInventa = V.pickMime(MR([])) === '' && V.pickMime({}) === '';
  o.contador = V.fmtTime(0) === '0:00' && V.fmtTime(65400) === '1:05' && V.fmtTime(59999) === '0:59';
  const silencio = new Uint8Array(512).fill(128), fuerte = new Uint8Array(512).map((_, i) => i % 2 ? 250 : 6);
  o.nivelSilencio = V.level(silencio) === 0 && V.level(fuerte) > 0.9 && V.level(new Uint8Array(0)) === 0;
  o.errPermiso = V.errMsg({ name: 'NotAllowedError' }).code === 'permiso' && V.errMsg({ name: 'NotFoundError' }).code === 'sin_mic' && V.errMsg({ name: 'NotReadableError' }).code === 'ocupado' && V.errMsg({}).code === 'error';
  const resp = (status, json) => async () => ({ ok: status < 400, status, json: async () => json });
  const code = async f => { try { await V.transcribe({ type: 'audio/mp4' }, 'tok', f); return 'ok'; } catch (e) { return e.code; } };
  o.transcribeOk = (await V.transcribe({ type: 'audio/mp4' }, 'tok', resp(200, { text: ' gasté 50 mil en gasolina ' }))) === 'gasté 50 mil en gasolina';
  o.estados = (await code(resp(501, {}))) === 'sin_proveedor' && (await code(resp(429, {}))) === 'limite' && (await code(resp(413, {}))) === 'grande' && (await code(resp(422, {}))) === 'vacio' && (await code(resp(401, {}))) === 'sesion' && (await code(resp(500, {}))) === 'proveedor' && (await code(resp(200, { text: '  ' }))) === 'vacio';
  o.sinSesion = await V.transcribe({ type: 'audio/mp4' }, null, resp(200, { text: 'x' })).then(() => false, e => e.code === 'sesion');
  o.sinRed = (await code(async () => { throw new Error('fetch'); })) === 'sin_red';
  // Una sola petición a la vez: la segunda pulsación no duplica el envío
  let n = 0; const lenta = async () => { n++; await sleep(60); return { ok: true, status: 200, json: async () => ({ text: 'hola' }) }; };
  const [a, b] = await Promise.allSettled([V.transcribe({ type: 'audio/mp4' }, 't', lenta), V.transcribe({ type: 'audio/mp4' }, 't', lenta)]);
  o.sinDuplicados = n === 1 && a.status === 'fulfilled' && b.status === 'rejected' && b.reason.code === 'ocupado';

  // ---- 2. Servidor: /api/voz (OpenAI y Supabase simulados; no sale ninguna petición real) ----
  const { default: handler, estado } = await import('../api/voz.mjs');
  const mkRes = () => { const r = { h: {}, setHeader(k, v) { r.h[k] = v; }, status(c) { r.code = c; return r; }, send(b) { r.body = JSON.parse(b); return r; } }; return r; };
  const call = async (m, hdr, body) => { const res = mkRes(); const req = { method: m, headers: hdr || {}, body: body }; await handler(req, res); return res; };
  const audio = Buffer.alloc(6000, 7), H = (t, extra) => Object.assign({ authorization: 'Bearer abc', 'content-type': t || 'audio/mp4', 'content-length': String(audio.length) }, extra);
  let llamadas = [], usuarioOk = true, texto = 'hoy gasté cincuenta mil pesos en gasolina';
  estado.fetch = async (url, init) => { llamadas.push(String(url)); if (/auth\/v1\/user/.test(url)) return usuarioOk ? { ok: true, json: async () => ({ id: 'u1' }) } : { ok: false, json: async () => ({}) };
    if (/openai|groq/.test(url)) { llamadas.push('form:' + [...init.body.keys()].join(',')); return { ok: true, json: async () => ({ text: texto }) }; } throw new Error('petición inesperada ' + url); };
  delete process.env.OPENAI_API_KEY; delete process.env.GROQ_API_KEY;
  o.getSinClave = (await call('GET')).body.enabled === false;
  o.postSinClave501 = (await call('POST', H(), audio)).code === 501 && llamadas.length === 0;
  process.env.GROQ_API_KEY = 'gsk-test-no-real';
  o.getConClave = (await call('GET')).body.enabled === true;
  o.sinSesion401 = (await call('POST', { 'content-type': 'audio/mp4' }, audio)).code === 401;
  o.formato415 = (await call('POST', H('text/plain'), audio)).code === 415;
  o.grande413 = (await call('POST', H('audio/mp4', { 'content-length': String(5 * 1024 * 1024) }), audio)).code === 413;
  usuarioOk = false; o.sesionMala401 = (await call('POST', H(), audio)).code === 401; usuarioOk = true;
  o.vacio422 = (await call('POST', H('audio/mp4', { 'content-length': '100' }), Buffer.alloc(100))).code === 422;
  llamadas = []; const ok = await call('POST', H(), audio);
  o.transcribe = ok.code === 200 && ok.body.text === texto && ok.h['Cache-Control'] === 'no-store';
  o.formularioCompleto = llamadas.some(x => /form:.*file.*model.*language/.test(x)) && !llamadas.some(x => x.includes('sk-test'));
  o.metodo405 = (await call('PUT')).code === 405;
  process.env.VOZ_MAX_DIA = '2'; estado.usos.clear(); await call('POST', H(), audio); await call('POST', H(), audio); o.limiteDiario429 = (await call('POST', H(), audio)).code === 429;
  delete process.env.VOZ_MAX_DIA;
  const logs = []; const ce = console.error; console.error = (...x) => logs.push(x.join(' '));
  estado.usos.clear(); estado.fetch = async url => /auth/.test(url) ? { ok: true, json: async () => ({ id: 'u2' }) } : { ok: false, status: 500, text: async () => texto };
  const fallo = await call('POST', H(), audio); console.error = ce;
  o.falloProveedor502 = fallo.code === 502 && !JSON.stringify(fallo.body).includes('gasolina');
  o.logsSinTexto = logs.length > 0 && !logs.join(' ').includes('gasolina') && !logs.join(' ').includes('sk-');
  delete process.env.OPENAI_API_KEY; delete process.env.GROQ_API_KEY;

  // ---- 3. Pantalla: un toque graba, se ve la escucha, se transcribe y el texto queda editable (sin guardar solo) ----
  const A = await open('voz'); await A.login('voz@x.co', 'secreta123', 'up'); await sleep(80);
  const w = A.w; let parado = 0, cancelado = 0, tokenPedido = 0, enviados = 0;
  const ctrl = { stop: async () => { parado++; return { blob: { type: 'audio/mp4', size: 5000 }, type: 'audio/mp4', ms: 2500, peak: .5, voiced: true, tooShort: false }; }, cancel() { cancelado++; } };
  w.Voz.supported = () => true; w.Voz.probe = async () => true; w.Voz.start = async () => ctrl;
  w.Voz.transcribe = async () => { enviados++; return 'gasté 50 mil en gasolina'; };
  const origUse = w.claude.use; w.claude.use = async n => { if (n === 'token') { tokenPedido++; return 'tok'; } return origUse(n); };
  A.d.querySelector('#micBtn').hidden = true; w.eval("if (typeof setupMic==='function') setupMic()"); await sleep(60);
  const mic = A.d.querySelector('#micBtn'), barra = () => A.txt('#vbar');
  A.click(mic); await sleep(40);
  o.escucha = /Te escucho/.test(barra()) && !!A.d.querySelector('#vbar .vwave') && !!A.d.querySelector('#vbar [data-a=vzCancel]') && !!A.d.querySelector('#vbar [data-a=vzDone]') && mic.classList.contains('on');
  o.avisaPrivacidad = /se envía a un servicio de transcripción/.test(barra()) && /No se guarda/.test(barra());
  A.click(A.d.querySelector('#vbar [data-a=vzDone]')); await sleep(80);
  o.textoEditable = A.d.querySelector('#capIn').value === 'gasté 50 mil en gasolina' && /Esto entendí/.test(barra()) && parado === 1 && enviados === 1 && tokenPedido === 1;
  o.noGuardaSolo = !A.txt().includes('Guardado') && !A.d.querySelector('#sheet.open');
  A.click(mic); await sleep(40); A.click(mic); await sleep(60); // segundo toque en el micrófono = terminar
  o.segundoToqueTermina = parado === 2;
  A.d.querySelector('#capIn').value = ''; w.Voz.start = async () => ctrl; A.click(mic); await sleep(40);
  A.click(A.d.querySelector('#vbar [data-a=vzCancel]')); await sleep(30);
  o.cancelaYLibera = cancelado === 1 && !mic.classList.contains('on') && !A.d.querySelector('#vbar .vwave');
  w.Voz.start = async () => { throw { code: 'permiso', text: 'No tengo permiso para usar el micrófono. Actívalo en los ajustes del navegador o escribe a mano.' }; };
  A.click(mic); await sleep(40);
  o.errorConReintentar = /No tengo permiso/.test(barra()) && !!A.d.querySelector('#vbar [data-a=vzRetry]');
  w.Voz.start = async () => ctrl; w.Voz.transcribe = async () => { throw { code: 'vacio', text: 'No te escuché.' }; };
  A.click(A.d.querySelector('#vbar [data-a=vzRetry]')); await sleep(40); A.click(A.d.querySelector('#vbar [data-a=vzDone]')); await sleep(80);
  o.errorTranscripcion = /No te escuché/.test(barra());
  // Audio vacío (sin voz) no se envía
  let env2 = 0; w.Voz.transcribe = async () => { env2++; return 'x'; }; w.Voz.start = async () => ({ stop: async () => ({ blob: { type: 'audio/mp4' }, ms: 2000, voiced: false, tooShort: false }), cancel() {} });
  A.click(A.d.querySelector('#vbar [data-a=vOff]') || mic); await sleep(20); A.click(mic); await sleep(40); A.click(A.d.querySelector('#vbar [data-a=vzDone]')); await sleep(60);
  o.vacioNoSeEnvia = env2 === 0;
  // Sin proveedor en el servidor: se conserva el flujo anterior (micrófono del teclado)
  const B = await open('voz2'); await B.login('voz2@x.co', 'secreta123', 'up'); await sleep(80);
  B.w.Voz.supported = () => true; B.w.Voz.probe = async () => false; let usoVoz = 0; B.w.Voz.start = async () => { usoVoz++; return ctrl; };
  B.w.eval("if (typeof setupMic==='function') setupMic()"); await sleep(60); B.click(B.d.querySelector('#micBtn')); await sleep(60);
  o.sinProveedorUsaFlujoAnterior = usoVoz === 0 && !B.d.querySelector('#vbar .vwave');
  o.sinErroresJS = A.errors.length === 0 && B.errors.length === 0;
  o.errors = [...A.errors, ...B.errors].slice(0, 3);
  console.log(JSON.stringify(o)); process.exit(0);
})().catch(e => { console.log(JSON.stringify({ errors: [String(e && e.stack || e).slice(0, 400)] })); process.exit(1); });
