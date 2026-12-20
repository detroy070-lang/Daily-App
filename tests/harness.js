// Simulador de Supabase + navegador (jsdom) para probar la app sin tocar datos reales.
// Prueba de la versión web con un Supabase simulado: dos personas, login, datos privados, Nosotros compartido, tiempo real, recarga.
const fs = require('fs'); const { JSDOM } = require('jsdom');
const W = require('path').join(__dirname, '..') + '/';
let html = fs.readFileSync(W + 'index.html', 'utf8');
html = html.replace('<script src="/config.js"></script>', '<script>window.SD_CONFIG={supabaseUrl:"https://x.supabase.co",supabaseKey:"anon"};window.DA_SIN_POP=' + (process.env.DA_POP ? 'false' : 'true') + ';window.DA_SIN_BURBUJA=' + (process.env.DA_BURB ? 'false' : 'true') + ';</script>')
  .replace('<script src="/vendor/supabase.js"></script>', '')
  .replace(/<script src="\/(version|frases|entrada|sd-cloud|logic|app)\.js"><\/script>/g, (m, f) => '<script>' + fs.readFileSync(W + f + '.js', 'utf8') + '</script>');
const sleep = ms => new Promise(r => setTimeout(r, ms)); const STEP = (n) => process.stderr.write('· ' + n + '\n');
// ---- backend en memoria ----
const BE = { users: {}, tables: { items: [], shared: [], profiles: [], feedback: [], client_errors: [] }, couples: [], members: {}, chans: [] };
function client(storageKey) {
  let session = null; const authCbs = [];
  const tok = () => session && session.user;
  const allowed = () => !!tok();
  const myC = () => tok() && BE.members[tok().id];
  const rls = (t, r) => { if (!tok()) return false; if (t === 'items' || t === 'feedback' || t === 'client_errors') return (r.user_id || tok().id) === tok().id; if (t === 'shared') return r.couple_id === myC(); if (t === 'profiles') return r.id === tok().id || BE.members[r.id] === myC(); return true; };
  const ensure = () => { const me = tok().id; if (!BE.members[me]) { const id = 'c' + BE.couples.length; BE.couples.push({ id, code: 'CODE' + BE.couples.length }); BE.members[me] = id; }
    const cid = BE.members[me]; const pid = Object.keys(BE.members).find(u => u !== me && BE.members[u] === cid); const pr = BE.tables.profiles.find(p => p.id === pid);
    return { couple_id: cid, code: BE.couples.find(c => c.id === cid).code, partner_id: pid || null, partner_name: pr ? pr.name : null }; };
  const broadcast = (t, ev, nw, old) => { for (const c of BE.chans) if (!(BE.asleep && BE.asleep.has(c.who))) for (const h of c.hs) if (h.table === t) { if (h.filter) { const [f, v] = h.filter.split('=eq.'); const rec = ev === 'DELETE' ? old : nw; if (ev !== 'DELETE' && rec[f] !== v) continue; }  setTimeout(() => h.cb({ eventType: ev, new: nw || {}, old: old || {} }), 5); } };
  function q(t) { const st = { t, f: [], op: 'select', lim: 1e9 };
    const api = {
      select() { if (st.op === 'insert') st.ret = true; else st.op = 'select'; return api; }, eq(k, v) { st.f.push(r => r[k] === v); return api; }, in(k, vs) { st.f.push(r => vs.includes(r[k])); return api; }, limit(n) { st.lim = n; return api; }, order(k, o) { st.ord = [k, !(o && o.ascending === false)]; return api; },
      upsert(row) { st.op = 'upsert'; st.row = row; return api; }, update(row) { st.op = 'update'; st.row = row; return api; }, insert(row) { st.op = 'insert'; st.row = row; return api; }, delete() { st.op = 'delete'; return api; },
      maybeSingle() { st.single = true; return api; },
      then(res, rej) { try { res(run()); } catch (e) { rej(e); } } };
    function run() { const T = BE.tables[t];
      if (st.op === 'select') { const rows = T.filter(r => rls(t, r) && st.f.every(f => f(r))).sort((a, z) => st.ord ? (String(a[st.ord[0]]) < String(z[st.ord[0]]) ? -1 : String(a[st.ord[0]]) > String(z[st.ord[0]]) ? 1 : 0) * (st.ord[1] ? 1 : -1) : 0).slice(0, st.lim).map(r => JSON.parse(JSON.stringify(r))); return { data: st.single ? rows[0] || null : rows, error: null }; }
      if (BE.offline && st.op !== 'select') return { data: null, error: { message: 'TypeError: Failed to fetch' } };
      if (BE.reject && st.op !== 'select' && t !== 'client_errors') return { data: null, error: { message: 'new row violates row-level security policy' } };
      if (st.op === 'upsert' || st.op === 'insert') { const row = Object.assign({}, st.row); if (t === 'items' || t === 'feedback' || t === 'client_errors') row.user_id = row.user_id || tok().id;
        if (!rls(t, row)) return { data: null, error: { message: 'new row violates row-level security policy' } };
        const pk = t === 'items' ? r => r.user_id === row.user_id && r.col === row.col && r.id === row.id : t === 'shared' ? r => r.couple_id === row.couple_id && r.id === row.id : (t === 'feedback' || t === 'client_errors') ? () => false : r => r.id === row.id;
        const i = T.findIndex(pk); if (i >= 0) T[i] = row; else T.push(row); broadcast(t, i >= 0 ? 'UPDATE' : 'INSERT', row); return { data: st.single ? row : [row], error: null }; }
      if (st.op === 'update') { const rs = T.filter(r => rls(t, r) && st.f.every(f => f(r))); for (const r of rs) Object.assign(r, st.row); return { data: null, error: null }; }
      if (st.op === 'delete') { const del = T.filter(r => rls(t, r) && st.f.every(f => f(r))); BE.tables[t] = T.filter(r => !del.includes(r)); for (const r of del) broadcast(t, 'DELETE', null, t === 'items' ? { user_id: r.user_id, col: r.col, id: r.id } : { couple_id: r.couple_id, id: r.id }); return { data: null, error: null }; } }
    return api; }
  return {
    auth: {
      getSession: async () => ({ data: { session } }),
      onAuthStateChange: cb => { authCbs.push(cb); return { data: { subscription: { unsubscribe() {} } } }; },
      signUp: async ({ email, password }) => { if (BE.users[email]) return { error: { message: 'User already registered' } }; BE.users[email] = { id: 'uid_' + email.split('@')[0], email, password }; session = { user: { id: BE.users[email].id, email } }; authCbs.forEach(f => f('SIGNED_IN', session)); return { data: { session }, error: null }; },
      signInWithPassword: async ({ email, password }) => { const u = BE.users[email]; if (!u || u.password !== password) return { error: { message: 'Invalid login credentials' } }; session = { user: { id: u.id, email } }; authCbs.forEach(f => f('SIGNED_IN', session)); return { data: { session }, error: null }; },
      updateUser: async ({ password }) => { const u = Object.values(BE.users).find(x => x.id === tok().id); u.password = password; return { data: {}, error: null }; },
      // Face ID (passkeys): una llave por celular (nombre del cliente). BE.pkOff simula que Supabase aún no lo tiene encendido.
      registerPasskey: async () => { if (BE.pkOff) return { error: { code: 'passkey_disabled', message: 'Passkeys are disabled' } }; if (!tok()) return { error: { message: 'no session' } }; BE.pk = BE.pk || {}; BE.pk[storageKey] = tok(); return { data: {}, error: null }; },
      signInWithPasskey: async () => { if (BE.pkOff) return { error: { code: 'passkey_disabled', message: 'Passkeys are disabled' } }; const u = BE.pk && BE.pk[storageKey]; if (!u) return { error: { code: 'webauthn_credential_not_found', message: 'not found' } }; session = { user: u }; authCbs.forEach(f => f('SIGNED_IN', session)); return { data: { session }, error: null }; },
      signOut: async () => { session = null; authCbs.forEach(f => f('SIGNED_OUT', null)); }, resetPasswordForEmail: async () => ({})
    },
    functions: { invoke: async (name, { body }) => {
      if (name !== 'account') return { data: null, error: { message: 'no fn' } };
      if (body.action === 'signup') { if (BE.users[body.email]) return { data: { ok: false, reason: 'exists' }, error: null }; if ((body.password || '').length < 8) return { data: { ok: false, reason: 'weak' }, error: null };
        BE.users[body.email] = { id: 'uid_' + body.email.split('@')[0], email: body.email, password: body.password }; BE.codes = BE.codes || {}; BE.codes[body.email] = 'CODE-' + body.email.split('@')[0].toUpperCase(); return { data: { ok: true, code: BE.codes[body.email] }, error: null }; }
      if (body.action === 'recover') { const ok = BE.codes && BE.codes[body.email] && BE.codes[body.email].replace(/[^A-Z0-9]/gi, '').toUpperCase() === String(body.code).replace(/[^A-Z0-9]/gi, '').toUpperCase();
        if (!ok) return { data: { ok: false, reason: 'invalid' }, error: null }; BE.users[body.email].password = body.password; BE.codes[body.email] = 'NEW-' + Date.now(); return { data: { ok: true, code: BE.codes[body.email] }, error: null }; }
      if (body.action === 'newcode') { const e = tok().email; BE.codes[e] = 'NEWCODE-' + e.split('@')[0]; return { data: { ok: true, code: BE.codes[e] }, error: null }; }
    } },
    from: q, rpc: async (n, a) => { if (n === 'ensure_couple') return { data: ensure(), error: null };
      if (n === 'feedback_responder') { const r = BE.tables.feedback.find(x => x.id === a.p_id && x.user_id === tok().id); if (!r || r.estado !== 'consulta') return { data: null, error: { message: 'estado' } };
        r.hilo = (r.hilo || []).concat([{ de: 'usuario', t: a.p_texto, at: new Date().toISOString() }]); r.estado = 'revision'; r.act_at = r.estado_at = new Date().toISOString(); return { data: { ok: true }, error: null }; }
      if (n === 'join_couple') { const c = BE.couples.find(x => x.code === String(a.p_code).toUpperCase().trim()); if (!c) return { data: null, error: { message: 'codigo_invalido' } };
        const n2 = Object.values(BE.members).filter(v => v === c.id).length; if (n2 >= 2 && BE.members[tok().id] !== c.id) return { data: null, error: { message: 'pareja_completa' } };
        const old = BE.members[tok().id]; for (const r of BE.tables.shared.filter(r => r.couple_id === old)) if (!BE.tables.shared.some(z => z.couple_id === c.id && z.id === r.id)) BE.tables.shared.push(Object.assign({}, r, { couple_id: c.id }));
        BE.members[tok().id] = c.id; return { data: ensure(), error: null }; }
      if (n === 'my_sheet_links') { BE.keys = BE.keys || {}; BE.keys[tok().id] = BE.keys[tok().id] || 'k' + tok().id; const full = Object.values(BE.members).filter(v => v === BE.members[tok().id]).length === 2; return { data: { user: 'https://x/excel?k=' + BE.keys[tok().id], couple: full ? 'https://x/excel?k=' + BE.keys[tok().id] + '&t=pareja' : null }, error: null }; }
      if (n === 'rotate_sheet_link') { BE.keys[tok().id] = 'r' + Date.now(); return { data: null, error: null }; }
      if (n === 'my_sheets') return { data: [{ type: 'user', url: null, status: 'creating', pending: 1, errors: 0, last_error: 'not_configured: x' }].concat(Object.values(BE.members).filter(v => v === BE.members[tok().id]).length === 2 ? [{ type: 'couple', url: 'https://docs.google.com/x', status: 'ok', pending: 0, errors: 0, last_sync_at: new Date().toISOString() }] : []), error: null };
      if (n === 'make_api_key') { BE.api = BE.api || {}; const k = { key: 'da_' + 'K'.repeat(28) + String(Date.now()).slice(-4), cal: 'dc_' + 'C'.repeat(24), tz: a.p_tz }; BE.api[tok().id] = k; return { data: { key: k.key, cal: k.cal }, error: null }; }
      if (n === 'make_cal_key') { const k = BE.api && BE.api[tok().id]; if (!k) return { data: null, error: null }; k.cal = 'dc_' + 'D'.repeat(24); return { data: k.cal, error: null }; }
      if (n === 'drop_api_key') { if (BE.api) delete BE.api[tok().id]; return { data: null, error: null }; }
      if (n === 'api_key_info') return { data: BE.api && BE.api[tok().id] ? { created_at: 'x' } : null, error: null };
      if (n === 'request_sheet_rebuild') { BE.rebuilds = (BE.rebuilds || 0) + 1; return { data: null, error: null }; }
      return { data: null, error: { message: 'unknown rpc ' + n } }; },
    channel: () => { const c = { hs: [], user: null, who: storageKey }; const api = { on: (_, o, cb) => { c.hs.push({ table: o.table, filter: o.filter, cb }); if (o.filter) c.user = o.filter.split('=eq.')[1]; return api; }, subscribe: () => { BE.chans.push(c); return api; } }; return api; },
    _setSession: s => { session = s; }
  };
}
async function open(name, existingSession, opts) { opts = opts || {};
  const errors = [];
  const vc = new (require('jsdom').VirtualConsole)(); vc.on('jsdomError', e => /Not implemented/.test(String(e && e.message)) ? 0 : errors.push('JS: ' + (e && (e.detail && e.detail.stack || e.message) || e).toString().slice(0, 300)));
  const dom = new JSDOM(html, { runScripts: 'dangerously', url: 'https://sd.vercel.app/', pretendToBeVisual: true, virtualConsole: vc,
    beforeParse(w) { const c = client(name); if (existingSession) c._setSession(existingSession); w.supabase = { createClient: () => c }; w._c = c; if (opts.pk) w.PublicKeyCredential = function () {}; if (opts.colgar) c.auth.getSession = () => new Promise(() => {});
      w.matchMedia = () => ({ matches: false, addEventListener() {} }); w.scrollTo = () => {}; w.HTMLElement.prototype.focus = function () {};
      w.addEventListener('error', e => errors.push(e.message + ' @' + e.lineno)); } });
  const w = dom.window, d = w.document; w.console.error = (...a) => errors.push(a.map(String).join(' '));
  await sleep(80);
  const $ = s => d.querySelector(s);
  const h = { w, d, $, errors,
    click: el => { if (!el) throw new Error('missing'); el.dispatchEvent(new w.MouseEvent('click', { bubbles: true })); },
    // Pide confirmación siempre (apaga «guardar al instante») para probar la tarjeta de revisión
    slow: async () => { const i = d.createElement('input'); i.type = 'checkbox'; i.checked = false; i.dataset.f = 'homeOpt'; i.dataset.k = 'rapido'; d.body.appendChild(i); i.dispatchEvent(new w.Event('change', { bubbles: true })); i.remove(); await sleep(20); },
    say: async t => { $('#capIn').value = t; $('#capForm').dispatchEvent(new w.Event('submit', { bubbles: true, cancelable: true })); await sleep(20); },
    txt: s => (s ? $(s) : $('#main')).textContent.replace(/\s+/g, ' '),
    go: async hh => { w.location.hash = hh; w.dispatchEvent(new w.HashChangeEvent('hashchange')); await sleep(15); },
    login: async (email, pass, mode) => { const f = $('#gateForm'); f.querySelector('[name=email]').value = email; f.querySelector('[name=pass]').value = pass; const ev = new w.Event('submit', { bubbles: true, cancelable: true }); ev.submitter = f.querySelector('[value=' + (mode || 'in') + ']'); f.dispatchEvent(ev); await sleep(80);
      if (mode === 'up' && d.querySelector('#saved')) { h.codeShown = d.querySelector('#gate .num').textContent; const sv = d.querySelector('#saved'); sv.checked = true; sv.dispatchEvent(new w.Event('change', { bubbles: true })); d.querySelector('#go').click(); await sleep(120); } } };
  return h;
}
module.exports = { open, BE, sleep };
