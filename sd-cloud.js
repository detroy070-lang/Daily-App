/* Daily App · capa de nube
   Cumple la misma interfaz que usaba la app dentro de Claude (window.claude.use)
   pero guarda en Supabase: cuentas con correo y contraseña, datos privados por
   persona (tabla items) y el espacio Nosotros compartido (tabla shared). */
(function () {
  const CFG = window.SD_CONFIG || {};
  const SB = window.supabase && CFG.supabaseUrl ? window.supabase.createClient(CFG.supabaseUrl, CFG.supabaseKey, { auth: { persistSession: true, autoRefreshToken: true, experimental: { passkey: true } } }) : null;
  // Face ID / huella (passkeys de Supabase, experimental). Si el celular o la base no lo permiten, queda correo y contraseña.
  // En las vistas previas (…-detroy.vercel.app) Face ID no sirve: la llave está atada a dailyapp-murex.vercel.app.
  const PK = !!(SB && SB.auth && SB.auth.signInWithPasskey && window.PublicKeyCredential) && !/-detroy\.vercel\.app$/.test(location.hostname);
  // Safari (iPhone) solo abre Face ID si se pide justo en el toque. Por eso traemos el «permiso» de Supabase antes
  // (prep) y al tocar llamamos a Face ID de una vez, sin esperar la red. Sin eso, Safari lo cancela solo.
  const b64u = { dec: s => { s = String(s).replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '='; const b = atob(s), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u.buffer; },
    enc: buf => { const u = new Uint8Array(buf); let s = ''; for (let i = 0; i < u.length; i++) s += String.fromCharCode(u[i]); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); } };
  const pkIds = l => l && l.length ? l.map(x => Object.assign({}, x, { id: b64u.dec(x.id), type: x.type || 'public-key' })) : undefined;
  const pkCreateOpts = o => { try { if (PublicKeyCredential.parseCreationOptionsFromJSON) return PublicKeyCredential.parseCreationOptionsFromJSON(o); } catch (e) {}
    const c = Object.assign({}, o, { challenge: b64u.dec(o.challenge), user: Object.assign({}, o.user, { id: b64u.dec(o.user.id) }) }); const ex = pkIds(o.excludeCredentials); if (ex) c.excludeCredentials = ex; else delete c.excludeCredentials; return c; };
  const pkGetOpts = o => { try { if (PublicKeyCredential.parseRequestOptionsFromJSON) return PublicKeyCredential.parseRequestOptionsFromJSON(o); } catch (e) {}
    const c = Object.assign({}, o, { challenge: b64u.dec(o.challenge) }); const al = pkIds(o.allowCredentials); if (al) c.allowCredentials = al; else delete c.allowCredentials; return c; };
  const pkJSON = cr => { try { if (typeof cr.toJSON === 'function') return cr.toJSON(); } catch (e) {}
    const r = cr.response, o = { id: cr.id, rawId: cr.id, type: 'public-key', clientExtensionResults: cr.getClientExtensionResults ? cr.getClientExtensionResults() : {}, authenticatorAttachment: cr.authenticatorAttachment || undefined, response: { clientDataJSON: b64u.enc(r.clientDataJSON) } };
    if (r.attestationObject) { o.response.attestationObject = b64u.enc(r.attestationObject); if (r.getTransports) try { o.response.transports = r.getTransports(); } catch (e) {} }
    else { o.response.authenticatorData = b64u.enc(r.authenticatorData); o.response.signature = b64u.enc(r.signature); if (r.userHandle) o.response.userHandle = b64u.enc(r.userHandle); }
    return o; };
  const PKFAST = !!(PK && SB.auth._startPasskeyRegistration && SB.auth._verifyPasskeyRegistration && SB.auth._startPasskeyAuthentication && SB.auth._verifyPasskeyAuthentication && navigator.credentials && navigator.credentials.create);
  const PKP = { reg: null, auth: null }, PK_VIVE = 100000;
  function pkPrep(kind) { if (!PKFAST) return; const c = PKP[kind]; if (c && (c.cargando || Date.now() - c.t < PK_VIVE)) return;
    const e = PKP[kind] = { cargando: true, t: Date.now(), data: null };
    (kind === 'reg' ? SB.auth._startPasskeyRegistration() : SB.auth._startPasskeyAuthentication({ options: {} })).then(r => { e.cargando = false; e.t = Date.now(); if (r && !r.error && r.data) e.data = r.data; else PKP[kind] = null; }, () => { if (PKP[kind] === e) PKP[kind] = null; }); }
  // Devuelve el permiso ya traído (si sigue fresco) y lo gasta: cada permiso sirve una sola vez.
  const pkTomar = kind => { const c = PKP[kind]; if (!c || !c.data) return null; PKP[kind] = null; return Date.now() - c.t < PK_VIVE ? c.data : null; };
  async function pkRegistrar() { if (!PKFAST) { const r = await SB.auth.registerPasskey(); if (r && r.error) throw r.error; return; }
    let d = pkTomar('reg'); if (!d) { const r = await SB.auth._startPasskeyRegistration(); if (r.error) throw r.error; d = r.data; }
    const cr = await navigator.credentials.create({ publicKey: pkCreateOpts(d.options) });
    if (!cr) throw new Error('Face ID no devolvió la llave');
    const v = await SB.auth._verifyPasskeyRegistration({ challengeId: d.challenge_id, credential: pkJSON(cr) }); if (v && v.error) throw v.error; }
  async function pkEntrar() { if (!PKFAST) { const r = await SB.auth.signInWithPasskey(); if (r && r.error) throw r.error; return; }
    let d = pkTomar('auth'); if (!d) { const r = await SB.auth._startPasskeyAuthentication({ options: {} }); if (r.error) throw r.error; d = r.data; }
    const cr = await navigator.credentials.get({ publicKey: pkGetOpts(d.options) });
    if (!cr) throw new Error('Face ID no devolvió la llave');
    const v = await SB.auth._verifyPasskeyAuthentication({ challengeId: d.challenge_id, credential: pkJSON(cr) }); if (v && v.error) throw v.error; }
  const pkErrTx = e => String((e && (e.name || '')) + ' ' + (e && (e.code || '')) + ' ' + (e && e.message || e)).trim().slice(0, 300);
  const pkMsg = e => { const c = String(e && (e.code || e.name || e.message) || ''); return /NotAllowed|cancel|abort/i.test(c) ? 'Cancelaste Face ID. Puedes intentar de nuevo o entrar con tu correo.' : /credential_not_found/i.test(c) ? 'Este celular aún no tiene Face ID activado. Entra con tu correo y actívalo en Ajustes.' : /passkey_disabled/i.test(c) ? 'Face ID todavía no está listo. Entra con tu correo y contraseña.' : 'No se pudo con Face ID. Entra con tu correo y contraseña.'; };
  const FACE = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2M9 9.5v1M15 9.5v1M12 9.5v3.5h-1M9.5 16c1.4 1 3.6 1 5 0"/></svg>';
  const lsSet = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
  const clone = v => v === undefined ? undefined : JSON.parse(JSON.stringify(v));
  const err = (code, message) => Object.assign(new Error(message || code), { code });
  const mapErr = e => { const m = String(e && (e.message || e.code) || e); if (/JWT|auth|401/i.test(m)) return err('revoked', m); if (/row-level|permission|42501|403/i.test(m)) return err('invalid_argument', m); if (/fetch|network|Failed/i.test(m)) return err('unavailable', m); return err('internal', m); };
  let session = null, me = null, couple = null;
  let resolveReady; const readyP = new Promise(r => { resolveReady = r; });

  /* ---------- Caché local (arranque rápido y sin conexión) ---------- */
  const CK = uid => 'sd-cache-' + uid;
  let cache = { items: {}, shared: {} };
  const loadCache = uid => { try { const c = JSON.parse(localStorage.getItem(CK(uid)) || 'null'); if (c && c.items) cache = c; } catch (e) {} };
  let ct = null; const saveCache = () => { clearTimeout(ct); ct = setTimeout(() => { try { if (session) localStorage.setItem(CK(session.user.id), JSON.stringify(cache)); } catch (e) {} }, 400); };
  const key = (col, id) => col + '/' + id;

  /* ---------- Rutas de la app → tablas ---------- */
  // data/users/<uid>/app           → items(col 'doc', id 'app')
  // data/users/<uid>/log           → items(col 'doc', id 'log')
  // data/users/<uid>/app/<c>/<id>  → items(col c, id)
  // pareja/<id>                    → shared(id)
  function parse(path) {
    const p = String(path).split('/');
    if (p[0] === 'pareja') return { t: 'shared', id: p[1] };
    if (p[0] === 'data' && p[1] === 'users') { if (p.length === 4) return { t: 'items', col: 'doc', id: p[3] }; if (p.length === 6) return { t: 'items', col: p[4], id: p[5] }; }
    throw err('invalid_argument', 'Ruta no soportada: ' + path);
  }
  const listeners = new Set();
  const emit = () => { for (const l of listeners) { try { l(); } catch (e) { console.error(e); } } };
  let loaded = false;
  const pending = new Map(); // writes not yet confirmed (offline queue)
  const QK = () => 'sd-queue-' + (session ? session.user.id : '');
  const saveQueue = () => { try { localStorage.setItem(QK(), JSON.stringify([...pending.values()])); } catch (e) {} };

  async function write(op) {
    pending.set(op.k, op); saveQueue();
    try {
      let r;
      // Documentos enteros (app, log): antes de subir se leen del servidor y se unen los cambios de otros aparatos
      // (otro celular, Siri) con los de aquí, para que ninguno borre lo del otro.
      let merged = false;
      if (op.t === 'items' && !op.del && op.base !== undefined && typeof L !== 'undefined' && L.merge3) {
        const cur = await SB.from('items').select('data').eq('user_id', session.user.id).eq('col', op.col).eq('id', op.id).maybeSingle();
        if (cur.error) throw cur.error;
        const srv = cur.data ? cur.data.data : undefined;
        if (srv !== undefined && JSON.stringify(srv) !== op.base) { op.data = L.merge3(op.base ? JSON.parse(op.base) : {}, op.data, srv); merged = true; } }
      if (op.t === 'items') r = op.del ? await SB.from('items').delete().eq('user_id', session.user.id).eq('col', op.col).eq('id', op.id)
        : await SB.from('items').upsert({ user_id: session.user.id, col: op.col, id: op.id, data: op.data, updated_at: new Date().toISOString() });
      else { const cid = op.cid || (couple && couple.couple_id); if (!cid) throw err('unavailable');
        r = op.del ? await SB.from('shared').delete().eq('couple_id', cid).eq('id', op.id)
        : await SB.from('shared').upsert({ couple_id: cid, id: op.id, data: op.data, by: session.user.id, updated_at: new Date().toISOString() }); }
      if (r.error) throw r.error;
      retryMs = 8000; failed.delete(op.k);
      if (pending.get(op.k) === op) { pending.delete(op.k); saveQueue(); if (merged) setLocal({ t: op.t, col: op.col, id: op.id }, clone(op.data)); }
      return { data: op.data, merged };
    } catch (e) { const m = mapErr(e);
      // Nada se descarta: si el servidor no lo acepta, queda guardado en este celular y se reintenta solo.
      scheduleRetry(); if (m.code === 'unavailable') return; failed.add(op.k); throw m; }
  }
  let rt = null, retryMs = 8000; const failed = new Set();
  function scheduleRetry() { clearTimeout(rt); rt = setTimeout(flushQueue, retryMs); retryMs = Math.min(retryMs * 2, 300000); }
  async function flushQueue() { for (const op of [...pending.values()]) { try { await write(op); } catch (e) {} } if (!pending.size) failed.clear(); }
  addEventListener('online', flushQueue);

  function setLocal(loc, data) {
    if (loc.t === 'shared') { if (data === null) delete cache.shared[loc.id]; else cache.shared[loc.id] = data; }
    else { const k = key(loc.col, loc.id); if (data === null) delete cache.items[k]; else cache.items[k] = data; }
    saveCache(); emit();
  }
  function docRef(path) {
    const loc = parse(path);
    const get = () => loc.t === 'shared' ? cache.shared[loc.id] : cache.items[key(loc.col, loc.id)];
    return {
      id: loc.id, path,
      // opts.base: la última versión que este aparato vio en el servidor (texto JSON). Con ella se unen cambios ajenos.
      async set(data, opts) { const d = clone(data); setLocal(loc, d); return write({ k: loc.t + ':' + (loc.col || '') + ':' + loc.id, t: loc.t, col: loc.col, id: loc.id, data: d, cid: couple && couple.couple_id, base: opts && typeof opts.base === 'string' ? opts.base : undefined }); },
      async delete() { setLocal(loc, null); await write({ k: loc.t + ':' + (loc.col || '') + ':' + loc.id, t: loc.t, col: loc.col, id: loc.id, del: true, cid: couple && couple.couple_id }); },
      async get() { const v = get(); return { id: loc.id, exists: v !== undefined, data: () => clone(v), metadata: { fromCache: !loaded } }; },
      onSnapshot(next, onErr) { const f = () => { const v = get(); next({ id: loc.id, exists: v !== undefined, data: () => clone(v), metadata: { fromCache: !loaded, hasPendingWrites: false } }); };
        listeners.add(f); setTimeout(f, 0); return () => listeners.delete(f); },
      collection: sub => colRef(path + '/' + sub)
    };
  }
  function colRef(path, opts = {}) {
    const p = String(path).split('/'); const isShared = p[0] === 'pareja'; const col = isShared ? null : p[4];
    const rows = () => { let out;
      if (isShared) out = Object.entries(cache.shared).map(([id, d]) => ({ id, d }));
      else { const pre = col + '/'; out = Object.entries(cache.items).filter(([k]) => k.startsWith(pre)).map(([k, d]) => ({ id: k.slice(pre.length), d })); }
      if (opts.order) { const [f, dir] = opts.order; out.sort((a, z) => { const x = (a.d || {})[f] ?? '', y = (z.d || {})[f] ?? ''; return (x < y ? -1 : x > y ? 1 : 0) * (dir === 'desc' ? -1 : 1); }); }
      if (opts.lim) out = out.slice(0, opts.lim); return out; };
    return {
      orderBy: (f, dir) => colRef(path, Object.assign({}, opts, { order: [f, dir || 'asc'] })),
      limit: n => colRef(path, Object.assign({}, opts, { lim: n })),
      where() { return this; },
      doc: id => docRef(path + '/' + (id || Math.random().toString(36).slice(2))),
      onSnapshot(next, onErr) { const f = () => { const r = rows(); next({ size: r.length, empty: !r.length, docs: r.map(x => ({ id: x.id, exists: true, data: () => clone(x.d), metadata: {} })), metadata: { fromCache: !loaded, hasPendingWrites: false } }); };
        listeners.add(f); setTimeout(f, 0); return () => listeners.delete(f); }
    };
  }
  const DB = { doc: docRef, collection: colRef };

  /* ---------- Carga inicial + tiempo real ---------- */
  async function loadAll() {
    const uid = session.user.id;
    const [a, b] = await Promise.all([SB.from('items').select('col,id,data').eq('user_id', uid).limit(20000), SB.from('shared').select('id,data').eq('couple_id', couple ? couple.couple_id : '00000000-0000-0000-0000-000000000000').limit(5000)]);
    if (a.error) throw mapErr(a.error); if (b.error) throw mapErr(b.error);
    const items = {}; for (const r of a.data) items[key(r.col, r.id)] = r.data;
    const shared = {}; for (const r of b.data) shared[r.id] = r.data;
    for (const op of pending.values()) { if (op.t === 'shared' && couple && op.cid && op.cid !== couple.couple_id) continue; if (op.t === 'items') { const k = key(op.col, op.id); if (op.del) delete items[k]; else items[k] = op.data; } else { if (op.del) delete shared[op.id]; else shared[op.id] = op.data; } }
    cache = { items, shared }; loaded = true; saveCache(); emit();
  }
  function subscribe() {
    const uid = session.user.id;
    SB.channel('sd-' + uid)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'items', filter: 'user_id=eq.' + uid }, ch => {
        const r = ch.new && ch.new.id ? ch.new : ch.old; if (!r || !r.col || (r.user_id && r.user_id !== uid)) return; const k = key(r.col, r.id);
        if (pending.has('items:' + r.col + ':' + r.id)) return;
        if (ch.eventType === 'DELETE') delete cache.items[k]; else cache.items[k] = ch.new.data; saveCache(); emit(); })
      .on('postgres_changes', { event: '*', schema: 'public', table: 'shared', filter: 'couple_id=eq.' + (couple ? couple.couple_id : 'none') }, ch => {
        const r = ch.new && ch.new.id ? ch.new : ch.old; if (!r || !r.id || (r.couple_id && couple && r.couple_id !== couple.couple_id)) return;
        if (pending.has('shared::' + r.id)) return;
        if (ch.eventType === 'DELETE') delete cache.shared[r.id]; else cache.shared[r.id] = ch.new.data; saveCache(); emit(); })
      .subscribe();
    // Al volver a la app (iPhone la duerme), recargar por si se perdieron eventos.
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') loadAll().catch(() => {}); });
  }

  /* ---------- Usuario ---------- */
  const USER = {
    id: async () => (await readyP, session.user.id),
    me: async () => { await readyP; return { id: session.user.id, name: me && me.name || '', email: session.user.email }; },
    isOwner: async () => false,
    profiles: async ids => { const r = await SB.from('profiles').select('id,name').in('id', ids); const o = {}; for (const p of (r.data || [])) o[p.id] = { name: p.name || '' }; return o; },
    signOut: async () => { try { localStorage.removeItem(CK(session.user.id)); } catch (e) {} await SB.auth.signOut(); location.reload(); }
  };

  /* ---------- Descargas ---------- */
  const DL = { async save({ filename, data, mime }) {
    const type = mime || (/\.csv$/i.test(filename) ? 'text/csv' : /\.json$/i.test(filename) ? 'application/json' : 'text/plain');
    const blob = new Blob([data], { type: type + ';charset=utf-8' });
    try { const file = new File([blob], filename, { type }); if (navigator.canShare && navigator.canShare({ files: [file] }) && /iPhone|iPad/.test(navigator.userAgent)) { await navigator.share({ files: [file], title: filename }); return { status: 'saved' }; } } catch (e) { if (e && e.name === 'AbortError') throw err('declined'); }
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = filename; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500); return { status: 'saved' }; } };

  /* ---------- Dictado (Safari y Chrome, si el navegador lo permite) ---------- */
  function makeDict() { const R = window.SpeechRecognition || window.webkitSpeechRecognition; if (!R) return null;
    // En iPhone, desde el ícono de la pantalla de inicio, Apple no deja usar el reconocimiento de voz web.
    if (navigator.standalone === true) return null;
    let rec = null, cb = { p: () => {}, f: () => {}, s: () => {} };
    return { onPartial(f) { cb.p = f; }, onFinal(f) { cb.f = f; }, onState(f) { cb.s = f; },
      async start() { rec = new R(); rec.lang = 'es-CO'; rec.interimResults = true; rec.continuous = false; rec.maxAlternatives = 1;
        rec.onresult = e => { let part = ''; for (let i = e.resultIndex; i < e.results.length; i++) { const t = e.results[i][0].transcript; if (e.results[i].isFinal) cb.f({ text: t.trim() }); else part += t; } if (part) cb.p({ text: part.trim() }); };
        rec.onerror = e => { cb.s({ state: 'idle', error: e && e.error || 'error' }); };
        rec.onend = () => cb.s({ state: 'idle' });
        try { rec.start(); cb.s({ state: 'listening' }); } catch (e) { throw err('not_granted'); } },
      async stop() { if (rec) rec.stop(); } }; }

  /* ---------- Google Sheets por Apps Script (opcional) ---------- */
  const MCP = CFG.sheetsWebhook ? { async callTool(server, tool, input) {
    let r; try { r = await fetch(CFG.sheetsWebhook, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ token: CFG.sheetsToken || '', values: input.values, quien: me && me.name || '' }) }); } catch (e) { throw err('unknown'); }
    let j = {}; try { j = await r.json(); } catch (e) {} if (!r.ok || !j.ok) throw err('tool_error'); return { payload: j }; } } : null;

  window.claude = { use: async name => {
    if (name === 'db') { await readyP; return DB; }
    if (name === 'user') { await readyP; return USER; }
    if (name === 'downloads') return DL;
    if (name === 'dictation') { const d = makeDict(); if (!d) throw err('unsupported'); return d; }
    if (name === 'mcp') { if (!MCP) throw err('unsupported'); return MCP; }
    throw err('unsupported'); } };
  /* ---------- Registro automático de errores (para corregirlos rápido) ---------- */
  const seenErr = new Set(); let errCount = 0;
  function reportError(msg, stack) {
    try { if (!session || !SB) return; msg = String(msg || 'Error').slice(0, 500);
      // Ruido de extensiones y navegadores (billeteras de Brave, etc.): no es de la app
      if (/ethereum|solana|__gCrWeb|webkit\.messageHandlers/i.test(msg) || (msg === 'Script error.' && !stack) || /(chrome|moz|safari)-extension|^CSP bloqueó \S+ (?:inline|eval)?\s*$/i.test(msg + ' ' + (stack || '')) && /extension/.test(String(stack))) return; const k = msg + '|' + String(stack || '').slice(0, 120);
      if (seenErr.has(k) || errCount >= 15) return; seenErr.add(k); errCount++;
      SB.from('client_errors').insert({ user_id: session.user.id, version: window.APP_VERSION || '', route: location.hash.slice(0, 60), msg, stack: String(stack || '').slice(0, 2000), ua: navigator.userAgent.slice(0, 200) }).then(() => {}, () => {}); } catch (e) {}
  }
  addEventListener('error', e => { if (e && (e.error || e.message)) reportError(e.message || (e.error && e.error.message), e.error && e.error.stack); });
  document.addEventListener('securitypolicyviolation', e => reportError('CSP bloqueó ' + (e.violatedDirective || '') + ' ' + String(e.blockedURI || '').slice(0, 120), (e.sourceFile || '') + ':' + (e.lineNumber || '')));
  addEventListener('unhandledrejection', e => { const r = e && e.reason; if (r && /AbortError|NotAllowedError/.test(r.name || '')) return; reportError((r && r.message) || String(r), r && r.stack); });
  const rpcErr = e => { const m = String(e && e.message || e); return /codigo_invalido/.test(m) ? 'Ese código no existe. Revísalo.' : /pareja_completa/.test(m) ? 'Ese código ya lo usan dos personas.' : /fetch|network/i.test(m) ? 'Sin conexión. Intenta de nuevo.' : 'No se pudo. Intenta de nuevo.'; };
  window.SD_CLOUD = { signOut: () => USER.signOut(),
    // Face ID: activar en este celular (necesita sesión abierta) y saber si ya hay uno.
    passkey: { supported: () => PK, prep: () => pkPrep('reg'), active: () => { try { return localStorage.getItem('da-pk') === '1'; } catch (e) { return false; } },
      register: async () => { if (!PK) return { ok: false, msg: 'Este celular no permite Face ID para la app.' };
        try { await pkRegistrar(); lsSet('da-pk', '1'); return { ok: true }; }
        catch (e) { const c = String(e && (e.code || e.name || e.message) || ''); if (!/credential_exists/i.test(c)) { reportError('Face ID (activar): ' + pkErrTx(e), e && e.stack); pkPrep('reg'); } if (/credential_exists/i.test(c)) { lsSet('da-pk', '1'); return { ok: true }; } return { ok: false, msg: /NotAllowed|cancel|abort/i.test(c) ? 'Cancelaste Face ID. Puedes intentarlo cuando quieras.' : /passkey_disabled/i.test(c) ? 'Face ID todavía no está listo en la app. Te aviso cuando lo esté.' : 'No se pudo activar Face ID. Intenta de nuevo.' }; } } }, status: () => ({ online: navigator.onLine, pending: pending.size, failed: failed.size, loaded }), retry: () => { retryMs = 8000; return flushQueue(); },
    couple: () => couple,
    profile: () => me,
    email: () => session ? session.user.email : '',
    async links() { const r = await SB.rpc('my_sheet_links'); if (r.error) throw new Error(rpcErr(r.error)); return r.data || {}; },
    async rotateLink() { const r = await SB.rpc('rotate_sheet_link'); if (r.error) throw new Error(rpcErr(r.error)); },
    async newRecoveryCode() { const r = await account({ action: 'newcode' }); if (!r.ok) throw new Error('No se pudo crear el código. Intenta de nuevo.'); return r.code; },
    async changePassword(p) { const r = await SB.auth.updateUser({ password: p }); if (r.error) throw new Error(/should be different/i.test(r.error.message) ? 'Usa una contraseña distinta a la actual.' : /at least|weak/i.test(r.error.message) ? 'Debe tener al menos 8 caracteres.' : 'No se pudo cambiar. Intenta de nuevo.'); },
    async join(code) { const r = await SB.rpc('join_couple', { p_code: String(code || '') }); if (r.error) throw new Error(rpcErr(r.error)); couple = r.data; location.reload(); },
    async leave() { const r = await SB.rpc('leave_couple'); if (r.error) throw new Error(rpcErr(r.error)); couple = r.data; location.reload(); },
    async misIdeas() { const r = await SB.from('feedback').select('id,texto,titulo,estado,nota,publicada_en,pasos,created_at,hilo,avance,estado_at,act_at,updated_at').order('created_at', { ascending: false }).limit(30); if (r.error) throw new Error(rpcErr(r.error)); return r.data || []; },
    async responderIdea(id, texto) { const r = await SB.rpc('feedback_responder', { p_id: +id, p_texto: String(texto).slice(0, 1000) }); if (r.error) throw new Error(rpcErr(r.error)); return r.data; },
    async feedback(texto, ctx) { const r = await SB.from('feedback').insert({ user_id: session.user.id, texto: String(texto).slice(0, 2000), ctx: ctx || null, version: window.APP_VERSION || '' }); if (r.error) throw new Error(rpcErr(r.error)); },
    vapid: () => CFG.vapidPublic || '',
    async savePush(sub) { const j = sub && sub.toJSON ? sub.toJSON() : sub; if (!j || !j.endpoint || !j.keys) throw new Error('sub'); const r = await SB.rpc('save_push', { p_endpoint: j.endpoint, p_p256dh: j.keys.p256dh, p_auth: j.keys.auth, p_ua: navigator.userAgent.slice(0, 200) }); if (r.error) throw new Error(rpcErr(r.error)); return true; },
    async makeKey() { let tz = ''; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {} const r = await SB.rpc('make_api_key', { p_tz: tz }); if (r.error || !r.data || !r.data.key) throw new Error('llave'); return r.data; },
    async makeCalKey() { const r = await SB.rpc('make_cal_key'); if (r.error) throw new Error('llave'); return r.data; },
    async dropKey() { const r = await SB.rpc('drop_api_key'); if (r.error) throw new Error('llave'); },
    async keyInfo() { const r = await SB.rpc('api_key_info'); return r.error ? null : r.data; },
    async setTz() { try { const tz = Intl.DateTimeFormat().resolvedOptions().timeZone; if (tz) await SB.rpc('set_push_tz', { p_tz: tz }); } catch (e) {} },
    async dropPush(endpoint) { await SB.rpc('drop_push', { p_endpoint: endpoint }); },
    async testPush() { const r = await SB.functions.invoke('push', { body: { test: true } }); if (r.error) throw new Error('No se pudo enviar la prueba.'); return r.data || {}; },
    async setName(name) { if (!session) return; const n = String(name || '').trim().slice(0, 40); if (!n) return; await SB.from('profiles').upsert({ id: session.user.id, name: n }); if (me) me.name = n; } };

  /* ---------- Pantalla de entrada ---------- */
  async function account(body) {
    try { const r = await SB.functions.invoke('account', { body }); if (r.error) { try { return await r.error.context.json(); } catch (e) { return { ok: false, reason: 'error' }; } } return r.data || { ok: false, reason: 'error' }; }
    catch (e) { return { ok: false, reason: 'network' }; }
  }
  const REASON = { email: 'Ese correo no parece válido.', weak: 'La contraseña debe tener al menos 8 caracteres.', exists: 'Ese correo ya tiene cuenta. Toca Entrar.', busy: 'Hay muchos registros ahora mismo. Intenta en un rato.',
    invalid: 'El correo o el código no coinciden.', locked: 'Demasiados intentos. Espera 15 minutos y vuelve a intentar.', network: 'Sin conexión. Revisa tu internet.', error: 'Algo falló. Intenta de nuevo.' };
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const brand = () => '<div style="display:flex;align-items:center;gap:12px;margin-bottom:14px"><img src="/icons/logo-96.png" width="48" height="48" alt="" style="border-radius:14px"><div><div style="font-weight:800;font-size:18px;letter-spacing:-.3px">Daily App</div><div class="sub">Tu día, tu plata y tus planes</div></div></div>';
  // Pantalla de entrada con el logo de fondo: Face ID primero; correo y contraseña guardados abajo.
  const logoHero = () => '<div class="gh" aria-hidden="false"><div class="gh-logo"><img src="/icons/icon-192.png" width="96" height="96" alt=""></div><h1 class="gh-t">Daily App</h1><p class="gh-s">Un día a la vez</p></div>';
  function gateBox() { let el = document.getElementById('gate'); if (!el) { el = document.createElement('div'); el.id = 'gate'; document.body.appendChild(el); } return el; }
  const card = inner => '<div class="g card" style="max-width:380px;width:100%;padding:22px">' + inner + '</div>';
  function codeScreen(code, email, password, title) {
    const el = gateBox(); el.classList.remove('logo');
    el.innerHTML = card(brand() + '<h1 style="font-size:26px;margin-bottom:6px">' + esc(title) + '</h1>' +
      '<p style="margin:0 0 12px;font-size:15px">Este es tu <strong>código de recuperación</strong>. Si algún día olvidas la contraseña, lo necesitas junto con tu correo. Guárdalo en tus notas o hazle captura de pantalla.</p>' +
      '<div class="g card ambar tint" style="text-align:center"><div class="num" style="letter-spacing:2px;font-size:24px">' + esc(code) + '</div></div>' +
      '<button class="btn gl" id="cpy" style="width:100%;margin-top:10px">Copiar código</button>' +
      '<label class="chk" style="margin-top:12px"><input type="checkbox" id="saved"><span>Ya lo guardé</span></label>' +
      '<p id="gateMsg" role="alert" style="margin:6px 0 0;font-size:14px;color:var(--coral-t)"></p>' +
      '<button class="btn pri" id="go" style="width:100%;margin-top:8px" disabled>Entrar a la app</button>');
    el.querySelector('#cpy').onclick = async () => { try { await navigator.clipboard.writeText(code); el.querySelector('#cpy').textContent = 'Copiado ✓'; } catch (e) { el.querySelector('#cpy').textContent = 'Anótalo a mano'; } };
    el.querySelector('#saved').onchange = e => { el.querySelector('#go').disabled = !e.target.checked; };
    el.querySelector('#go').onclick = async () => { const m = el.querySelector('#gateMsg'); m.style.color = 'var(--mu)'; m.textContent = 'Entrando…';
      const r = await SB.auth.signInWithPassword({ email, password }); if (r.error) { m.style.color = 'var(--coral-t)'; m.textContent = 'No se pudo entrar. Toca Entrar de nuevo.'; } };
  }
  function gate(msg) {
    const el = gateBox(); el.classList.add('logo');
    const form = '<form id="gateForm" class="stack"><label class="f">Correo<input name="email" type="email" autocomplete="username" required></label>' +
      '<label class="f">Contraseña<input name="pass" type="password" autocomplete="current-password" minlength="8" required></label>' +
      '<button class="btn ' + (PK ? 'gl' : 'pri') + '" name="go" value="in">Entrar</button><button class="btn gl" name="go" value="up">Crear mi cuenta</button>' +
      '<button class="btn tx sm" type="button" id="gateReset">Olvidé mi contraseña</button></form>';
    el.innerHTML = '<div class="gw">' + logoHero() + '<div class="gb">' +
      (PK ? '<button class="btn pri gpk" type="button" id="gatePk">' + FACE + 'Entrar con Face ID</button>' : '') +
      '<p id="gateMsg" role="alert" style="margin:0;font-size:14px;color:var(--coral-t);text-align:center">' + esc(msg || '') + '</p>' +
      (PK ? '<button class="btn tx sm" type="button" id="gateMasB" aria-expanded="false" aria-controls="gateMas">Usar correo y contraseña</button><div id="gateMas" hidden>' + form + '</div>' : form) +
      '</div></div>';
    const mb = el.querySelector('#gateMasB'); if (mb) mb.onclick = () => { const box = el.querySelector('#gateMas'); box.hidden = !box.hidden; mb.setAttribute('aria-expanded', String(!box.hidden)); if (!box.hidden) { const i = box.querySelector('input'); if (i) i.focus(); } };
    const f = el.querySelector('#gateForm'); const m = el.querySelector('#gateMsg');
    const pkB = el.querySelector('#gatePk');
    const tryPk = async silencio => { m.style.color = 'var(--mu)'; m.textContent = 'Mirando tu cara…'; pkB.disabled = true;
      try { await pkEntrar(); lsSet('da-pk', '1'); } catch (e) { m.style.color = 'var(--coral-t)'; m.textContent = silencio ? '' : pkMsg(e); pkPrep('auth'); } pkB.disabled = false; };
    if (pkB) { pkB.onclick = () => tryPk(false); pkPrep('auth'); const iv = setInterval(() => { if (!document.body.contains(pkB)) clearInterval(iv); else pkPrep('auth'); }, 30000); }
    // Si este celular ya tiene Face ID activado, lo pedimos solo al abrir, sobre el logo (sin mostrar el formulario).
    let ls = null; try { ls = localStorage.getItem('da-pk'); } catch (e) {}
    if (pkB && ls === '1' && !msg && !gate.auto) { gate.auto = true; setTimeout(() => { if (document.body.contains(pkB)) tryPk(true); }, 350); }
    f.addEventListener('submit', async e => { e.preventDefault(); const mode = (e.submitter && e.submitter.value) || 'in';
      const email = f.querySelector('[name=email]').value.trim().toLowerCase(), password = f.querySelector('[name=pass]').value;
      m.style.color = 'var(--mu)'; m.textContent = mode === 'up' ? 'Creando tu cuenta…' : 'Entrando…';
      if (mode === 'up') { const r = await account({ action: 'signup', email, password }); if (!r.ok) { m.style.color = 'var(--coral-t)'; m.textContent = REASON[r.reason] || REASON.error; return; } codeScreen(r.code, email, password, '¡Cuenta creada!'); return; }
      const r = await SB.auth.signInWithPassword({ email, password });
      if (!r.error && PK) lsSet('da-pk-ofrecer', '1');
      if (r.error) { m.style.color = 'var(--coral-t)'; m.textContent = /Invalid login/i.test(r.error.message) ? 'Correo o contraseña incorrectos.' : /fetch|network/i.test(r.error.message) ? REASON.network : r.error.message; } });
    el.querySelector('#gateReset').addEventListener('click', () => recoverGate(f.querySelector('[name=email]').value.trim()));
  }
  function recoverGate(email0) {
    const el = gateBox(); el.classList.remove('logo');
    el.innerHTML = card(brand() + '<h1 style="font-size:26px;margin-bottom:6px">Recuperar cuenta</h1><p class="sub" style="margin:0 0 14px">Usa el código de recuperación que guardaste al crear tu cuenta.</p>' +
      '<form id="recForm" class="stack"><label class="f">Correo<input name="email" type="email" autocomplete="username" required value="' + esc(email0 || '') + '"></label>' +
      '<label class="f">Código de recuperación<input name="code" required autocapitalize="characters" autocomplete="off" placeholder="XXXX-XXXX-XXXX-XXXX"></label>' +
      '<label class="f">Contraseña nueva<input name="pass" type="password" autocomplete="new-password" minlength="8" required></label>' +
      '<p id="recMsg" role="alert" style="margin:0;font-size:14px;color:var(--coral-t)"></p><button class="btn pri">Cambiar contraseña</button>' +
      '<button class="btn tx sm" type="button" id="back">Volver</button><p class="sub" style="margin:0">¿Perdiste el código? Pídele a quien te invitó a la app que te ayude.</p></form>');
    const f = el.querySelector('#recForm'); const m = el.querySelector('#recMsg');
    el.querySelector('#back').onclick = () => gate();
    f.addEventListener('submit', async e => { e.preventDefault(); m.style.color = 'var(--mu)'; m.textContent = 'Revisando…';
      const email = f.querySelector('[name=email]').value.trim().toLowerCase(), password = f.querySelector('[name=pass]').value;
      const r = await account({ action: 'recover', email, code: f.querySelector('[name=code]').value, password });
      if (!r.ok) { m.style.color = 'var(--coral-t)'; m.textContent = REASON[r.reason] || REASON.error; return; }
      codeScreen(r.code, email, password, 'Contraseña cambiada'); });
  }
  const ungate = () => { clearTimeout(vigia); const el = document.getElementById('gate'); if (el) el.remove(); };

  let started = false, vigia = null;
  async function start() {
    if (started || !session) return; started = true; ungate(); window.DA_SESION_OK = true; if (window.DA_ENTRADA) window.DA_ENTRADA();
    try { const q = JSON.parse(localStorage.getItem(QK()) || '[]'); for (const op of q) pending.set(op.k, op); } catch (e) {}
    loadCache(session.user.id); emit();
    // Vigía: si la red se queda colgada, la app abre igual con lo guardado en el celular (sin página en blanco).
    const tope = (pr, ms) => Promise.race([pr, new Promise(r => setTimeout(() => r({ error: { message: 'timeout' } }), ms))]);
    try { const p = await tope(SB.from('profiles').select('id,name').eq('id', session.user.id).maybeSingle(), 6000); me = p && p.data;
      if (!me && !p.error) { const ins = await SB.from('profiles').insert({ id: session.user.id, name: ((session.user.email || '').split('@')[0].replace(/[._\d]+/g, ' ').trim().split(' ')[0] || '').replace(/^./, c => c.toUpperCase()) }).select('id,name').maybeSingle(); me = ins && ins.data; } } catch (e) {}
    try { const c = await tope(SB.rpc('ensure_couple'), 6000); if (!c.error) couple = c.data; } catch (e) {}
    try { if (couple) localStorage.setItem('sd-couple-' + session.user.id, JSON.stringify(couple)); else couple = JSON.parse(localStorage.getItem('sd-couple-' + session.user.id) || 'null'); } catch (e) {}
    resolveReady();
    try { await loadAll(); } catch (e) { console.error(e); }
    subscribe(); flushQueue();
  }
  if (!SB) { document.addEventListener('DOMContentLoaded', () => { const m = document.getElementById('main'); if (m) m.innerHTML = '<p class="g card">Falta configurar la base de datos (config.js).</p>'; }); return; }
  SB.auth.onAuthStateChange((ev, s) => { session = s; if (s) start(); });
  // Si el celular no responde al revisar la sesión en 8 s, mostramos la entrada en vez de dejar la pantalla vacía.
  vigia = setTimeout(() => { if (!started && !document.getElementById('gate')) gate('Tu celular tardó en abrir la sesión. Entra de nuevo.'); }, 8000);
  SB.auth.getSession().then(({ data }) => { session = data.session; if (session) start(); else gate(); }).catch(() => { if (!started) gate('No pudimos abrir tu sesión. Entra de nuevo.'); });
})();
