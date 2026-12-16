// Datos seguros: dos celulares con la misma cuenta no se borran cosas, y lo que la nube rechaza no se pierde.
const fs = require('fs'); const path = require('path');
const { open, BE, sleep } = require('./harness.js');
const L = new Function(fs.readFileSync(path.join(__dirname, '..', 'logic.js'), 'utf8') + ';return L;')();
(async () => {
  const out = {};
  // 1. La regla de unir cambios (sin navegador)
  const b = { tasks: [{ id: 'a', t: 'A' }, { id: 'b', t: 'B' }], plan: { x: 1 }, hid: ['s1'] };
  const m = { tasks: [{ id: 'a', t: 'A2' }, { id: 'b', t: 'B' }, { id: 'c', t: 'C' }], plan: { x: 1 }, hid: ['s1', 's2'] };
  const t = { tasks: [{ id: 'b', t: 'B' }, { id: 'd', t: 'D' }], plan: { x: 1, y: 2 }, hid: [] };
  const r = L.merge3(b, m, t); const ids = r.tasks.map(x => x.id).sort().join('');
  out.uneTareasDeLosDos = ids === 'abcd' && r.tasks.find(x => x.id === 'a').t === 'A2';
  out.uneAjustes = r.plan.y === 2 && r.plan.x === 1;
  out.listasSimples = JSON.stringify(r.hid) === '["s2"]';
  const del = L.merge3({ tasks: [{ id: 'a' }, { id: 'b' }] }, { tasks: [{ id: 'b' }] }, { tasks: [{ id: 'a' }, { id: 'b' }, { id: 'n' }] });
  out.borradoNoRevive = del.tasks.map(x => x.id).join('') === 'bn';
  out.sinCambiosAqui = JSON.stringify(L.merge3(b, b, t)) === JSON.stringify(t);

  // 2. Dos celulares, misma cuenta; el segundo «dormido» (no recibe tiempo real)
  const A = await open('dos'); await A.login('dos@x.co', 'secreta123', 'up');
  A.click(A.d.querySelector('[data-a=applyNeeds]')); await sleep(30);
  const sess = { user: { id: 'uid_dos', email: 'dos@x.co' } };
  const P1 = await open('p1', sess), P2 = await open('p2', sess); await sleep(300);
  const addTask = async (P, txt) => { await P.go('agenda'); const i = P.d.querySelector('#taskIn'); i.value = txt; i.closest('form').dispatchEvent(new P.w.Event('submit', { bubbles: true, cancelable: true })); };
  BE.asleep = new Set(['p2']);
  await addTask(P1, 'tarea del uno'); await sleep(800);
  await addTask(P2, 'tarea del dos'); await sleep(900);
  BE.asleep = null; await sleep(300);
  const srvApp = () => (BE.tables.items.find(x => x.user_id === 'uid_dos' && x.col === 'doc' && x.id === 'app') || {}).data || {};
  const srvTasks = (srvApp().tasks || []).map(x => x.texto).join('|');
  out.servidorTieneLasDos = /tarea del uno/i.test(srvTasks) && /tarea del dos/i.test(srvTasks);
  await P1.go('agenda'); await P2.go('agenda');
  out.celularUnoVeLasDos = /tarea del uno/i.test(P1.txt()) && /tarea del dos/i.test(P1.txt());
  out.celularDosVeLasDos = /tarea del uno/i.test(P2.txt()) && /tarea del dos/i.test(P2.txt());

  // 3. La nube rechaza un guardado: queda en el celular, avisa y se sube al reintentar
  BE.reject = true;
  await P1.go(''); await P1.say('gasté 9 mil en pan'); await sleep(200);
  const enNube = () => BE.tables.items.some(x => x.col === 'movs' && /pan/i.test(x.data.concepto || ''));
  out.rechazoNoSube = !enNube();
  out.rechazoAvisa = /Quedó guardado en este celular/.test(P1.txt());
  await P1.go('plata'); out.rechazoSeVeAqui = /Pan/.test(P1.txt());
  await P1.go('datos'); out.rechazoBotonReintentar = !!P1.d.querySelector('[data-a=syncRetry]');
  BE.reject = false; P1.click(P1.d.querySelector('[data-a=syncRetry]')); await sleep(300);
  out.reintentarSube = enNube() && P1.w.SD_CLOUD.status().pending === 0;

  // 4. Ruido de extensiones del navegador no se anota como error de la app; uno real sí
  const errs = () => (BE.tables.client_errors || []).filter(x => x.user_id === 'uid_dos').map(x => x.msg);
  const fire = (msg, stack) => { const E = P1.w.ErrorEvent; P1.w.dispatchEvent(new E('error', { message: msg, error: Object.assign(new P1.w.Error(msg), { stack }) })); };
  fire("Cannot redefine property: ethereum", 'at chrome-extension://abc/inpage.js:1');
  fire('Script error.', ''); P1.w.dispatchEvent(new P1.w.ErrorEvent('error', { message: 'Script error.' }));
  fire('x is not defined', 'at app.js:10:5'); await sleep(50);
  out.ruidoNoSeAnota = !errs().some(m => /ethereum|Script error/.test(m));
  out.errorRealSeAnota = errs().some(m => /x is not defined/.test(m));

  out.errors = [A, P1, P2].map(x => x.errors).flat().filter(e => !/row-level|ethereum|Script error|x is not defined/.test(e));
  console.log(JSON.stringify(out)); process.exit(0);
})().catch(e => { console.log(JSON.stringify({ errors: [String(e && e.stack || e)] })); process.exit(0); });
