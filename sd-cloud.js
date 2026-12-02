/* Daily use app SD · capa de nube
   Cumple la misma interfaz que usaba la app dentro de Claude (window.claude.use)
   pero guarda en Supabase: cuentas con correo y contraseña, datos privados por
   persona (tabla items) y el espacio Nosotros compartido (tabla shared). */
(function () {
  const CFG = window.SD_CONFIG || {};
  const SB = window.supabase && CFG.supabaseUrl ? window.supabase.createClient(CFG.supabaseUrl, CFG.supabaseKey, { auth: { persistSession: true, autoRefreshToken: true } }) : null;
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
      if (op.t === 'items') r = op.del ? await SB.from('items').delete().eq('user_id', session.user.id).eq('col', op.col).eq('id', op.id)
        : await SB.from('items').upsert({ user_id: session.user.id, col: op.col, id: op.id, data: op.data, updated_at: new Date().toISOString() });
      else { const cid = op.cid || (couple && couple.couple_id); if (!cid) throw err('unavailable');
        r = op.del ? await SB.from('shared').delete().eq('couple_id', cid).eq('id', op.id)
        : await SB.from('shared').upsert({ couple_id: cid, id: op.id, data: op.data, by: session.user.id, updated_at: new Date().toISOString() }); }
      if (r.error) throw r.error;
      if (pending.get(op.k) === op) { pending.delete(op.k); saveQueue(); }
    } catch (e) { const m = mapErr(e); if (m.code === 'unavailable') { scheduleRetry(); return; } pending.delete(op.k); saveQueue(); throw m; }
  }
  let rt = null; function scheduleRetry() { clearTimeout(rt); rt = setTimeout(flushQueue, 8000); }
  async function flushQueue() { for (const op of [...pending.values()]) { try { await write(op); } catch (e) {} } }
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
      async set(data) { const d = clone(data); setLocal(loc, d); await write({ k: loc.t + ':' + (loc.col || '') + ':' + loc.id, t: loc.t, col: loc.col, id: loc.id, data: d, cid: couple && couple.couple_id }); },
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
    let rec = null, cb = { p: () => {}, f: () => {}, s: () => {} };
    return { onPartial(f) { cb.p = f; }, onFinal(f) { cb.f = f; }, onState(f) { cb.s = f; },
      async start() { rec = new R(); rec.lang = 'es-CO'; rec.interimResults = true; rec.continuous = true;
        rec.onresult = e => { let part = ''; for (let i = e.resultIndex; i < e.results.length; i++) { const t = e.results[i][0].transcript; if (e.results[i].isFinal) cb.f({ text: t.trim() }); else part += t; } if (part) cb.p({ text: part.trim() }); };
        rec.onerror = e => { cb.s({ state: 'idle' }); };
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
  const rpcErr = e => { const m = String(e && e.message || e); return /codigo_invalido/.test(m) ? 'Ese código no existe. Revísalo.' : /pareja_completa/.test(m) ? 'Ese código ya lo usan dos personas.' : /fetch|network/i.test(m) ? 'Sin conexión. Intenta de nuevo.' : 'No se pudo. Intenta de nuevo.'; };
  window.SD_CLOUD = { signOut: () => USER.signOut(), status: () => ({ online: navigator.onLine, pending: pending.size, loaded }),
    couple: () => couple,
    profile: () => me,
    email: () => session ? session.user.email : '',
    async sheets() { const r = await SB.rpc('my_sheets'); if (r.error) throw new Error(rpcErr(r.error)); return r.data || []; },
    async rebuildSheets() { const r = await SB.rpc('request_sheet_rebuild'); if (r.error) throw new Error(rpcErr(r.error)); },
    async setGoogleEmail(v) { const r = await SB.from('profiles').update({ google_email: v || null }).eq('id', session.user.id); if (r.error) throw new Error(rpcErr(r.error)); if (me) me.google_email = v || null; },
    async setSheetPrivate(v) { const r = await SB.from('profiles').update({ sheet_private: !!v }).eq('id', session.user.id); if (r.error) throw new Error(rpcErr(r.error)); if (me) me.sheet_private = !!v; },
    async changePassword(p) { const r = await SB.auth.updateUser({ password: p }); if (r.error) throw new Error(/should be different/i.test(r.error.message) ? 'Usa una contraseña distinta a la actual.' : /at least|weak/i.test(r.error.message) ? 'Debe tener al menos 8 caracteres.' : 'No se pudo cambiar. Intenta de nuevo.'); },
    async join(code) { const r = await SB.rpc('join_couple', { p_code: String(code || '') }); if (r.error) throw new Error(rpcErr(r.error)); couple = r.data; location.reload(); },
    async leave() { const r = await SB.rpc('leave_couple'); if (r.error) throw new Error(rpcErr(r.error)); couple = r.data; location.reload(); },
    async feedback(texto, ctx) { const r = await SB.from('feedback').insert({ user_id: session.user.id, texto: String(texto).slice(0, 2000), ctx: ctx || null }); if (r.error) throw new Error(rpcErr(r.error)); },
    async setName(name) { if (!session) return; const n = String(name || '').trim().slice(0, 40); if (!n) return; await SB.from('profiles').upsert({ id: session.user.id, name: n }); if (me) me.name = n; } };

  /* ---------- Pantalla de entrada ---------- */
  function gate(msg) {
    let el = document.getElementById('gate');
    if (!el) { el = document.createElement('div'); el.id = 'gate'; document.body.appendChild(el); }
    el.innerHTML = '<div class="g card" style="max-width:380px;width:100%;padding:22px">' +
      '<div class="eb">Daily use app SD</div><h1 style="font-size:28px;margin-bottom:6px">Entrar</h1><p class="sub" style="margin:0 0 16px">Tu día, tu plata y tus planes en un solo lugar.</p>' +
      '<form id="gateForm" class="stack"><label class="f">Correo<input name="email" type="email" autocomplete="username" required></label>' +
      '<label class="f">Contraseña<input name="pass" type="password" autocomplete="current-password" minlength="8" required></label>' +
      '<p id="gateMsg" role="alert" style="margin:0;font-size:14px;color:var(--coral-t)">' + (msg || '') + '</p>' +
      '<button class="btn pri" name="go" value="in">Entrar</button><button class="btn gl" name="go" value="up">Crear mi cuenta</button>' +
      '<button class="btn tx sm" type="button" id="gateReset">Olvidé mi contraseña</button></form></div>';
    const f = el.querySelector('#gateForm'); const m = el.querySelector('#gateMsg');
    f.addEventListener('submit', async e => { e.preventDefault(); const mode = (e.submitter && e.submitter.value) || 'in'; const email = f.querySelector('[name=email]').value.trim().toLowerCase(), password = f.querySelector('[name=pass]').value;
      m.style.color = 'var(--mu)'; m.textContent = mode === 'up' ? 'Creando tu cuenta…' : 'Entrando…';
      const r = mode === 'up' ? await SB.auth.signUp({ email, password, options: { emailRedirectTo: location.origin } }) : await SB.auth.signInWithPassword({ email, password });
      if (r.error) { m.style.color = 'var(--coral-t)'; m.textContent = /Invalid login/i.test(r.error.message) ? 'Correo o contraseña incorrectos.' : /registered/i.test(r.error.message) ? 'Ese correo ya tiene cuenta. Toca Entrar.' : /confirm/i.test(r.error.message) ? 'Confirma tu correo con el enlace que te llegó y luego entra.' : r.error.message; return; }
      if (mode === 'up' && !r.data.session) { m.style.color = 'var(--menta-t)'; m.textContent = 'Cuenta creada. Si te llega un correo de confirmación, ábrelo y luego entra aquí.'; } });
    el.querySelector('#gateReset').addEventListener('click', async () => { const email = f.querySelector('[name=email]').value.trim(); if (!email) { m.textContent = 'Escribe tu correo primero.'; return; }
      const r = await SB.auth.resetPasswordForEmail(email, { redirectTo: location.origin + '/?reset=1' }); m.style.color = 'var(--mu)'; m.textContent = r.error ? 'No se pudo enviar el correo. Pídele a quien te invitó que te ayude a restablecerla.' : 'Te enviamos un correo para cambiar la contraseña.'; });
  }
  function newPassGate() {
    let el = document.getElementById('gate'); if (!el) { el = document.createElement('div'); el.id = 'gate'; document.body.appendChild(el); }
    el.innerHTML = '<div class="g card" style="max-width:380px;width:100%;padding:22px"><h1 style="font-size:26px">Nueva contraseña</h1><form id="npF" class="stack" style="margin-top:12px"><label class="f">Contraseña nueva<input name="pass" type="password" autocomplete="new-password" minlength="8" required></label><p id="npM" role="alert" style="margin:0;font-size:14px"></p><button class="btn pri">Guardar</button></form></div>';
    el.querySelector('#npF').addEventListener('submit', async e => { e.preventDefault(); const r = await SB.auth.updateUser({ password: e.target.querySelector('[name=pass]').value }); const m = el.querySelector('#npM'); if (r.error) { m.textContent = r.error.message; return; } history.replaceState(null, '', location.pathname); el.remove(); start(); });
  }
  const ungate = () => { const el = document.getElementById('gate'); if (el) el.remove(); };

  let started = false;
  async function start() {
    if (started || !session) return; started = true; ungate();
    try { const q = JSON.parse(localStorage.getItem(QK()) || '[]'); for (const op of q) pending.set(op.k, op); } catch (e) {}
    loadCache(session.user.id); emit();
    try { const p = await SB.from('profiles').select('id,name,google_email,sheet_private').eq('id', session.user.id).maybeSingle(); me = p && p.data;
      if (!me && !p.error) { const ins = await SB.from('profiles').insert({ id: session.user.id, name: ((session.user.email || '').split('@')[0].replace(/[._\d]+/g, ' ').trim().split(' ')[0] || '').replace(/^./, c => c.toUpperCase()) }).select('id,name,google_email,sheet_private').maybeSingle(); me = ins && ins.data; } } catch (e) {}
    try { const c = await SB.rpc('ensure_couple'); if (!c.error) couple = c.data; } catch (e) {}
    try { if (couple) localStorage.setItem('sd-couple-' + session.user.id, JSON.stringify(couple)); else couple = JSON.parse(localStorage.getItem('sd-couple-' + session.user.id) || 'null'); } catch (e) {}
    resolveReady();
    try { await loadAll(); } catch (e) { console.error(e); }
    subscribe(); flushQueue();
  }
  if (!SB) { document.addEventListener('DOMContentLoaded', () => { const m = document.getElementById('main'); if (m) m.innerHTML = '<p class="g card">Falta configurar la base de datos (config.js).</p>'; }); return; }
  SB.auth.onAuthStateChange((ev, s) => { session = s; if (ev === 'PASSWORD_RECOVERY') { newPassGate(); return; } if (s) start(); });
  SB.auth.getSession().then(({ data }) => { session = data.session; if (/reset=1/.test(location.search) && session) { newPassGate(); return; } if (session) start(); else gate(); });
})();
