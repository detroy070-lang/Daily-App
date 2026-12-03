// Recorrido automático: entra a cada pantalla, toca cada botón, abre cada ventana,
// envía cada formulario y cambia cada campo. Reporta errores JS y textos rotos.
const { open, BE, sleep } = require('./harness.js');
const BAD = /\bundefined\b|\bNaN\b|\[object Object\]|\bnull\b|Infinity/;
const SKIP = new Set(['spHide', 'hideShared', 'wipe', 'signOut', 'leave', 'spDel', 'doImport', 'copyCode', 'shareCode', 'exportCsv', 'exportJson']);
const issues = []; let clicks = 0, forms = 0, fields = 0; const formNames = new Set(), fieldNames = new Set();

function val(el) {
  const t = (el.getAttribute('type') || '').toLowerCase(), n = (el.getAttribute('name') || el.dataset.k || '').toLowerCase();
  if (t === 'date') return '2026-12-20'; if (t === 'time') return '18:30'; if (t === 'email') return 'prueba@x.co'; if (t === 'password') return 'clave12345'; if (t === 'number') return '5';
  if (/valor|objetivo|tope|ingreso|pasos|agua|min|km|dia|meta|fijos|libre|ahorro/.test(n) || el.getAttribute('inputmode') === 'numeric' || el.getAttribute('inputmode') === 'decimal') return '45000';
  if (n === 'code') return 'XXXXXX';
  return 'Prueba ' + n;
}
async function main() {
  const A = await open('daniel'); await A.login('daniel@x.co', 'secreta123', 'up');
  for (const k of ['plata', 'movimiento', 'agenda', 'nosotros', 'hogar', 'vehiculo', 'aprender', 'mascota']) A.click(A.d.querySelector('[data-a=toggleNeed][data-v=' + k + ']'));
  A.click(A.d.querySelector('[data-a=applyNeeds]')); await sleep(30); await A.slow();
  const B = await open('laura'); await B.login('laura@x.co', 'otra12345', 'up'); B.click(B.d.querySelector('[data-a=applyNeeds]')); await sleep(10); await B.slow();
  const code = BE.couples.find(c => c.id === BE.members['uid_daniel']).code;
  B.w.location.reload = () => {}; B.click(B.d.querySelector('[data-a=toggleNeed][data-v=nosotros]')); B.click(B.d.querySelector('[data-a=applyNeeds]')); await sleep(20); await B.slow();
  await B.go('nosotros'); const jf = B.d.querySelector('form[data-form=joinCode]'); jf.querySelector('[name=code]').value = code; jf.dispatchEvent(new B.w.Event('submit', { bubbles: true, cancelable: true })); await sleep(40);
  // Datos de ejemplo por captura
  const P = await open('daniel', { user: { id: 'uid_daniel', email: 'daniel@x.co' } }); await sleep(1300);
  for (const t of ['gasté 12 mil en empanadas con nequi', 'me pagaron 2.100.000 de sueldo', 'ahorré 200 mil', 'recuérdame pagar internet el 10 a las 6 pm', 'cine con ella el sábado', 'tomé 3 vasos de agua', 'caminé 8500 pasos', 'el SOAT vence el 20 de diciembre', 'comprar leche', 'estudié 30 minutos', 'pagué 60 mil del mercado, mitad y mitad', 'recuérdame en 20 minutos sacar la ropa', 'le debo 50 mil a Juan']) {
    await P.say(t); const sv = P.d.querySelector('[data-a=savePend]'); if (sv) { P.click(sv); await sleep(40); } else issues.push({ where: 'captura', what: 'no abrió confirmación: ' + t });
  }
  P.click(P.d.querySelector('[data-a=closeSheet]') || P.d.body); await sleep(20);
  P.click(P.d.querySelector('[data-a=openSettings]')); await sleep(20);
  const spaceIds = [...new Set([...P.d.querySelectorAll('#sheet [data-a=spSettings]')].map(b => b.dataset.id))].filter(id => !['plata', 'movimiento', 'agenda', 'nosotros'].includes(id)).map(id => 'sp-' + id);
  P.click(P.d.querySelector('[data-a=closeSheet]')); await sleep(10);
  const routes = ['', 'plata', 'movimiento', 'agenda', 'nosotros', 'datos', 'recordatorios', 'ayuda', ...spaceIds];
  const h = P; const d = h.d;
  const errMark = () => h.errors.length;
  const check = (where, before) => {
    if (h.errors.length > before) issues.push({ where, what: 'error JS: ' + h.errors.slice(before).join(' | ').slice(0, 300) });
    const txt = d.querySelector('#main').textContent + ' ' + d.querySelector('#sheet').textContent;
    const m = txt.match(BAD); if (m) issues.push({ where, what: 'texto roto «' + txt.slice(Math.max(0, m.index - 40), m.index + 30).replace(/\s+/g, ' ') + '»' });
  };
  async function crawlContainer(sel, route, label, depth, reopen) {
    const btns = () => [...d.querySelectorAll(sel + ' [data-a]')].filter(b => !SKIP.has(b.dataset.a));
    await reopen(); const n = btns().length;
    for (let i = 0; i < n; i++) {
      await reopen(); const b = btns()[i]; if (!b) continue; const name = b.dataset.a + (b.dataset.v ? ':' + b.dataset.v : '');
      const before = errMark(); h.click(b); clicks++; await sleep(25); check(label + ' › ' + name, before);
      if (depth > 0 && d.querySelector('#shade').classList.contains('open') && sel === '#main' && !['closeSheet'].includes(b.dataset.a)) {
        const reopenSheet = async () => { await reopen(); const bb = btns()[i]; if (bb) { h.click(bb); await sleep(20); } };
                await crawlContainer('#sheet', route, label + ' › ' + name, depth - 1, reopenSheet);
        await crawlForms('#sheet', label + ' › ' + name, reopenSheet);
      }
      if (d.querySelector('#shade').classList.contains('open')) { const c = d.querySelector('#sheet [data-a=closeSheet]'); if (c) h.click(c); }
    }
  }
  async function crawlForms(sel, label, reopen) {
    const fs = () => [...d.querySelectorAll(sel + ' form[data-form]')];
    await reopen(); const n = fs().length;
    for (let i = 0; i < n; i++) {
      await reopen(); const f = fs()[i]; if (!f) continue; const name = f.dataset.form; if (name === 'joinCode') continue;
      for (const inp of f.querySelectorAll('input,textarea')) if (inp.type !== 'checkbox' && inp.type !== 'hidden') inp.value = val(inp);
      const before = errMark(); f.dispatchEvent(new h.w.Event('submit', { bubbles: true, cancelable: true })); forms++; formNames.add(name); await sleep(40); check(label + ' › formulario ' + name, before);
      if (d.querySelector('#shade').classList.contains('open') && sel === '#main') { const c = d.querySelector('#sheet [data-a=closeSheet]'); if (c) h.click(c); }
    }
    // campos con cambio inmediato
    const fl = () => [...d.querySelectorAll(sel + ' [data-f]')].filter(x => !['import', 'cf', 'ed', 'q'].includes(x.dataset.f));
    await reopen(); const m = fl().length;
    for (let i = 0; i < m; i++) {
      await reopen(); const el = fl()[i]; if (!el) continue; const before = errMark();
      if (el.type === 'checkbox') el.checked = !el.checked; else el.value = el.tagName === 'SELECT' ? (el.options[1] || el.options[0] || {}).value : val(el);
      el.dispatchEvent(new h.w.Event('input', { bubbles: true })); el.dispatchEvent(new h.w.Event('change', { bubbles: true })); fields++; fieldNames.add(el.dataset.f); await sleep(25);
      check(label + ' › campo ' + el.dataset.f + (el.dataset.k ? ':' + el.dataset.k : ''), before);
    }
  }
  for (const r of routes) {
    const label = 'pantalla ' + (r || 'inicio');
    const reopen = async () => { if (d.querySelector('#shade').classList.contains('open')) h.click(d.querySelector('#sheet [data-a=closeSheet]') || d.body); await h.go(r === '' ? 'x' : ''); await h.go(r); };
    await reopen(); check(label, 0); 
    await crawlContainer('#main', r, label, 1, reopen);
    await crawlForms('#main', label, reopen);
  }
  // Mis datos: tocar cada registro (editor) y guardar sin cambios
  await h.go('datos'); const nrows = d.querySelectorAll('#main [data-a=edit]').length;
  for (let i = 0; i < nrows; i++) { await h.go('agenda'); await h.go('datos'); const b = d.querySelectorAll('#main [data-a=edit]')[i]; if (!b) continue; const before = errMark(); h.click(b); await sleep(15);
    if (!d.querySelector('#shade').classList.contains('open')) { issues.push({ where: 'Mis datos › editar ' + b.dataset.v, what: 'no abrió el editor' }); continue; }
    h.click(d.querySelector('[data-a=saveEdit]')); await sleep(20); check('Mis datos › editar y guardar ' + b.dataset.v, before); clicks += 2; }
  const uniq = []; const seen = new Set(); for (const x of issues) { const k = x.where.replace(/:\w+$/, '') + '|' + x.what.slice(0, 80); if (!seen.has(k)) { seen.add(k); uniq.push(x); } }
  console.log(JSON.stringify({ routes: routes.length, clicks, forms, fields, formNames: [...formNames], fieldNames: [...fieldNames], issues: uniq }, null, 1));
  process.exit(0);
}
main().catch(e => { console.error('FAIL', e); process.exit(1); });
