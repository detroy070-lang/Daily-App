// Recordatorios rápidos: dictar, guardar, sección propia, aviso dentro de la app, hecho y +10 min.
const { open, BE, sleep } = require('./harness.js');
(async () => {
  const out = {};
  const A = await open('rem'); await A.login('rem@x.co', 'secreta123', 'up');
  A.click(A.d.querySelector('[data-a=applyNeeds]')); await sleep(30); await A.slow();
  const $ = s => A.d.querySelector(s), $$ = s => [...A.d.querySelectorAll(s)];
  const rems = () => BE.tables.items.filter(r => r.col === 'rem' && r.user_id === 'uid_rem').map(r => r.data);
  const t0 = Date.now();

  // 1. Dictado con tiempo relativo
  await A.say('recuérdame en 20 minutos sacar la ropa');
  out.tarjeta = /Recordatorio/.test(A.txt('#sheet')) && /en 20 min/.test(A.txt('#sheet'));
  A.click($('[data-a=savePend]')); await sleep(80);
  const r1 = rems().find(r => r.texto === 'Sacar la ropa');
  out.guardado = !!r1 && Math.abs(r1.at - (t0 + 20 * 60000)) < 5000 && r1.hecho === false;
  out.toastHora = /Te aviso hoy a las/.test(A.d.querySelector('#savedPop').textContent + A.d.querySelector('#toastTx').textContent);

  // 2. «ahorita» sin hora → 15 min y se puede cambiar con los botones
  await A.say('recuérdame que ahorita tengo que salir');
  out.ahoritaAviso = /No dijiste la hora/.test(A.txt('#sheet'));
  A.click($('[data-a=remIn][data-v="60"]')); await sleep(10); A.click($('[data-a=savePend]')); await sleep(80);
  const r2 = rems().find(r => r.texto === 'Salir'); out.cambiaHora = !!r2 && Math.abs(r2.at - (Date.now() + 60 * 60000)) < 10000;

  // 3. Dos cosas en una frase
  await A.say('ahorita tengo que salir y recuérdame llamar a mi mamá a las 7 de la noche');
  out.dosPartes = $$('#sheet .card').length >= 2; A.click($('[data-a=savePend]')); await sleep(80);
  out.mama = rems().some(r => r.texto === 'Llamar a mi mamá' && new Date(r.at).getHours() === 19);

  // 4. Inicio muestra la fila y la sección existe
  await A.go(''); A.click(A.d.querySelector('[data-a=avisosSheet]')); await sleep(20); out.filaInicio = /Recordatorios · 3 pendientes/.test(A.txt('#sheet')); A.click(A.d.querySelector('[data-a=closeSheet]')); await sleep(10);
  await A.go('recordatorios'); out.seccion = /Próximos.*Sacar la ropa/.test(A.txt()) && /Llamar a mi mamá/.test(A.txt());
  out.avisoNavegador = /no deja enviar avisos|Activa los avisos|Para que el iPhone/.test(A.txt());

  // 5. Botones rápidos de la sección
  const i = $('#remTxt'); i.value = 'Tomar agua'; A.click($('[data-a=remQuick][data-v="30"]')); await sleep(60);
  out.rapido = rems().some(r => r.texto === 'Tomar agua' && Math.abs(r.at - (Date.now() + 30 * 60000)) < 10000);

  // 6. Llega la hora: se edita para que sea ya y suena dentro de la app
  await A.go('recordatorios');
  const b = $$('[data-a=edit][data-v=rem]').find(x => /Sacar la ropa/.test(x.textContent)); A.click(b); await sleep(10);
  const d = new Date(Date.now() - 30000); const p = n => String(n).padStart(2, '0');
  const inp = $('[data-f=ed][data-k=atLocal]'); inp.value = d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + 'T' + p(d.getHours()) + ':' + p(d.getMinutes());
  inp.dispatchEvent(new A.w.Event('input', { bubbles: true })); A.click($('[data-a=saveEdit]')); await sleep(200);
  await sleep(11000);
  out.suena = /⏰ Recordatorio/.test(A.txt('#sheet')) && /Sacar la ropa/.test(A.txt('#sheet'));
  A.click($('#sheet [data-a=remSnooze][data-v="10"]')); await sleep(80);
  const r3 = rems().find(r => r.texto === 'Sacar la ropa'); out.posponer = r3 && r3.at > Date.now() + 9 * 60000 && !r3.hecho;

  // 7. Marcar hecho
  await A.go('recordatorios'); const done = $$('[data-a=remDone]').find(x => /Tomar agua/.test(x.getAttribute('aria-label'))); A.click(done); await sleep(80);
  out.hecho = rems().find(r => r.texto === 'Tomar agua').hecho === true && /Hechos/.test(A.txt());

  // 8. Mis datos lo lista
  await A.go('datos'); out.misDatos = /Recordatorio ·/.test(A.txt());

  out.errors = A.errors;
  console.log(JSON.stringify(out, null, 1)); process.exit(0);
})().catch(e => { console.error('FAIL', e); process.exit(1); });
