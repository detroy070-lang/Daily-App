// Ronda 5 «Orden»: «Planea tu día» sale solo la primera vez del día, y la burbujita trae el proverbio y se va sola.
process.env.DA_POP = '1'; process.env.DA_BURB = '1';
const { open, sleep } = require('./harness.js');
(async () => {
  const out = {};
  const A = await open('orden'); const $ = s => A.d.querySelector(s);
  await A.login('laura.gomez@x.co', 'secreta123', 'up');
  if ($('#sheet [data-a=applyNeeds]')) { A.click($('#sheet [data-a=applyNeeds]')); await sleep(40); }
  if ($('[data-a=closeSheet]')) { A.click($('[data-a=closeSheet]')); await sleep(20); }
  await A.go('#'); await sleep(300); if ($('#entrada')) { $('#entrada').click(); await sleep(600); }
  await sleep(1300);
  out.planeaTuDiaSolo = /Planea tu día/.test(A.txt('#sheet')) && /¿Qué tan importante es\?/.test(A.txt('#sheet')) && $('#shade').classList.contains('open');
  A.click($('#sheet [data-a=wzAtras]')); await sleep(20); await A.go('plata'); await A.go('#'); await sleep(1200);
  out.soloUnaVezAlDia = !$('#shade').classList.contains('open');
  out.holaLaura = /, Laura$/.test(A.txt('#main .hola h1').trim());
  A.w.DA_BURBUJA(); await sleep(60);
  const b = $('#burbuja');
  out.burbujaProverbio = !!b && /Proverbio del día/.test(b.textContent);
  if (b) { b.querySelector('[data-burb]').click(); await sleep(300); }
  out.tocarAbreProverbio = $('#shade').classList.contains('open') && !$('#burbuja');
  A.click($('[data-a=closeSheet]')); await sleep(20);
  A.w.DA_BURBUJA(); await sleep(60);
  out.esperaEntreBurbujas = !$('#burbuja');
  out.errors = A.errors;
  console.log(JSON.stringify(out, null, 1)); process.exit(0);
})().catch(e => { console.error('FAIL', e); process.exit(1); });
