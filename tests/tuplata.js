// «Tu plata»: ingresos suman, gastos restan, «tengo…» dice cuánto tienes; cada tipo se ve distinto.
const { open, BE, sleep } = require('./harness.js');
(async () => {
  const out = {};
  const A = await open('tp'); await A.login('tp@x.co', 'secreta123', 'up');
  A.click(A.d.querySelector('[data-a=applyNeeds]')); await sleep(30);
  const $ = s => A.d.querySelector(s);
  const movs = () => BE.tables.items.filter(r => r.col === 'movs' && r.user_id === 'uid_tp').map(r => r.data);
  const doc = () => (BE.tables.items.find(r => r.col === 'doc' && r.id === 'app' && r.user_id === 'uid_tp') || {}).data || {};
  const pop = () => $('#savedPop'); const close = () => { const b = $('#savedPop [data-a=savedClose]'); if (b && !pop().hidden) A.click(b); };

  await A.say('ingresé 100 mil'); await sleep(80);
  out.ingreseIngreso = movs().some(m => m.valor === 100000 && m.tipo === 'Ingreso') && /Ingreso · \+/.test(pop().textContent);
  out.preguntaSaldo = /Cuánta plata tienes en total/.test(pop().textContent); close();

  await A.say('tengo un saldo de 300 mil'); await sleep(80);
  out.saldoNoEsGasto = !movs().some(m => m.valor === 300000) && /Tu plata · \$\s?300\.000/.test(pop().textContent); close();
  await sleep(700); out.saldoGuardado = doc().saldo && doc().saldo.base === 300000;

  await A.say('gasté 20 mil en almuerzo'); await sleep(80);
  out.restaGasto = /Tu plata ahora: \$\s?280\.000/.test(pop().textContent) && /Gasto · −/.test(pop().textContent); close();
  await A.say('recibí 50 mil'); await sleep(80);
  out.sumaIngreso = /Tu plata ahora: \$\s?330\.000/.test(pop().textContent); close();
  await A.say('ahorré 30 mil'); await sleep(80);
  out.ahorroNoResta = movs().some(m => m.tipo === 'Ahorro' && m.valor === 30000) && /Ahorro · /.test(pop().textContent); close();

  await A.say('tengo 200 mil en nequi'); await sleep(80);
  out.cuentaSuma = /Tu plata · \$\s?530\.000/.test(pop().textContent) && /Nequi: \$\s?200\.000/.test(pop().textContent);
  A.click($('#savedPop [data-a=savedUndo]')); await sleep(80);

  await A.go('plata'); const t = A.txt();
  out.tarjetaPlataYCancelar = /Tu plata/.test(t) && /\$\s?330\.000/.test(t); // 330 = el «Nequi» se canceló
  out.tiposDistintos = !!A.d.querySelector('.mov-p.coral') && !!A.d.querySelector('.mov-p.menta') && !!A.d.querySelector('.mov-p.cielo');

  await A.say('¿cuánta plata tengo?'); await sleep(60);
  out.pregunta = /\$\s?330\.000/.test(A.txt('#sheet') || '');

  out.errors = A.errors;
  console.log(JSON.stringify(out, null, 1)); process.exit(0);
})().catch(e => { console.error('FAIL', e); process.exit(1); });
