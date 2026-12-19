// Sistema gota (19 dic): planear el día con 3 cosas y su cuándo, ánimo en un toque, hábitos como gotas,
// espacios con el título arriba y Plata en cajas alineadas.
const { open, sleep } = require('./harness.js');
(async () => {
  const out = {};
  const A = await open('gota'); const $ = s => A.d.querySelector(s), $$ = s => [...A.d.querySelectorAll(s)];
  await A.login('gota@x.co', 'secreta123', 'up');
  for (const k of ['plata', 'emociones']) A.click($('#sheet [data-a=toggleNeed][data-v=' + k + ']'));
  A.click($('#sheet [data-a=applyNeeds]')); await sleep(40);
  await A.go('#'); await sleep(40);
  // 1. Planear el día
  out.botonPlanear = !!$('#main .plan-vacio[data-a=planSheet]');
  A.click($('#main [data-a=planSheet]')); await sleep(20);
  const f = $('#sheet form[data-form=planDia]');
  out.tresFilasConCuando = !!f && $$('#sheet [name^=tx]').length === 3 && $$('#sheet select[name^=cu]').length === 3;
  f.querySelector('[name=tx0]').value = 'Enviar la cotización'; f.querySelector('[name=cu0]').value = 'En la mañana';
  f.querySelector('[name=tx1]').value = 'Llamar a mamá'; f.querySelector('[name=ho1]').value = '19:30';
  f.dispatchEvent(new A.w.Event('submit', { bubbles: true, cancelable: true })); await sleep(60);
  out.planEnInicio = $$('#main .plan .plan-r').length === 2 && /Enviar la cotización/.test(A.txt('#main .plan')) && /En la mañana/.test(A.txt('#main .plan'));
  const cb = $("#main .plan input[type=checkbox]"); cb.checked = true; cb.dispatchEvent(new A.w.Event('change', { bubbles: true })); await sleep(60);
  out.marcarCumplida = /1 de 2/.test(A.txt('#main .plan'));
  // 2. Ánimo en un toque (va a Emociones)
  out.filaAnimo = $$('#main .hoy-c .emos-mini button').length === 7;
  A.click($('#main [data-a=animoHoy][data-v=bien]')); await sleep(40);
  out.animoGuardado = /Hoy te sientes/.test(A.txt('.hoy-c')) && /Bien/.test(A.txt('.hoy-c'));
  // 3. Hábitos como gotas
  A.click($('#main .gota-b[data-v=medita]')); await sleep(40);
  out.gotaLlena = $('#main .gota-b[data-v=medita]').getAttribute('aria-pressed') === 'true';
  // 4. Espacios: título arriba, número abajo
  const tiles = $$('#main .tile.liq');
  out.titulosArriba = tiles.length > 0 && tiles.every(t => !!t.querySelector(':scope > .t-h .lbl') && t.lastElementChild.classList.contains('num'));
  // 5. Plata: cifras alineadas y el resto en «Ver más»
  await A.go('plata'); await sleep(40);
  out.cifrasEnCaja = $$('#main .cifras .cifra').length >= 3;
  out.restoEnVerMas = !!$('#main details.mas') && /Tu plan del mes/.test(A.txt('#main details.mas'));
  out.errors = A.errors;
  console.log(JSON.stringify(out, null, 1)); process.exit(0);
})().catch(e => { console.error('FAIL', e); process.exit(1); });
