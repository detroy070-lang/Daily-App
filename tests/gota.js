// Ronda 5 «Orden» (20 dic) sobre el sistema gota: tu día por horas con «sí o sí» y «quiero», guía para planear,
// objetivos de semana/mes/año, línea de 5 caritas al empezar y al terminar, plata en orden, tu muñeco y el saludo sin correo.
const { open, sleep } = require('./harness.js');
(async () => {
  const out = {};
  const A = await open('gota'); const $ = s => A.d.querySelector(s), $$ = s => [...A.d.querySelectorAll(s)];
  await A.login('gota@x.co', 'secreta123', 'up');
  for (const k of ['plata', 'emociones']) A.click($('#sheet [data-a=toggleNeed][data-v=' + k + ']'));
  A.click($('#sheet [data-a=applyNeeds]')); await sleep(40);
  await A.go('#'); await sleep(40);
  // 1. Planear el día paso a paso: prioridad, qué, hora y aviso; una cosa por pantalla
  out.botonPlanear = !!$('#main .dia-c [data-a=planSheet]');
  A.click($('#main [data-a=planSheet]')); await sleep(30);
  out.paso1Prioridad = /¿Qué tan importante es\?/.test(A.txt('#sheet')) && $$('#sheet .wz-pr').length === 3 && /Planea tu día · Paso 1 de 4/.test(A.txt('#sheet .wz-paso'));
  out.tresColores = ['Sí o sí', 'Hay que', 'Quiero'].every(t => A.txt('#sheet .wz-prio').includes(t));
  const sub = sel => { const f = $(sel); f.dispatchEvent(new A.w.Event('submit', { bubbles: true, cancelable: true })); };
  const agregar = async (prio, tx, hora, aviso) => {
    if (!$('#sheet .wz-prio')) { A.click($('#sheet [data-a=wzNuevo]')); await sleep(20); }
    A.click($('#sheet [data-a=wzPrio][data-v=' + prio + ']')); await sleep(20);
    $('#wzTx').value = tx; sub('#sheet form[data-form=wzTx]'); await sleep(40);
    if (hora) { $('#wzH').value = hora; A.click($('#sheet [data-a=wzHora][data-v=rueda]')); } else A.click($('#sheet [data-a=wzHora][data-v=""]'));
    await sleep(20); if (!hora) out.sinHoraSoloCalONada = $$('#sheet .wz-o').length === 2 && !!$('#sheet [data-a=wzAviso][data-v=cal]'); if (aviso) A.click($('#sheet [data-a=wzAviso][data-v=' + aviso + ']'));
    A.click($('#sheet [data-a=wzFin]')); await sleep(60); };
  A.click($('#sheet [data-a=wzPrio][data-v=si]')); await sleep(20);
  out.paso2Que = /¿Qué vas a hacer\?/.test(A.txt('#sheet')) && !!$('#wzTx') && /Sí o sí/.test(A.txt('#sheet .wz-chip'));
  sub('#sheet form[data-form=wzTx]'); await sleep(30);
  out.vacioNoAvanza = !!$('#wzTx') && /Escribe qué vas a hacer/.test(A.txt('#wzMsg'));
  $('#wzTx').value = 'Enviar la cotización'; sub('#sheet form[data-form=wzTx]'); await sleep(40);
  out.paso3Hora = /¿A qué hora\?/.test(A.txt('#sheet')) && $$('#sheet .rd-col').length === 3;
  A.click($$('#sheet .rd-col[data-k=h] .rd-it')[8]); A.click($$('#sheet .rd-col[data-k=a] .rd-it')[0]); A.click($$('#sheet .rd-col[data-k=m] .rd-it')[0]); await sleep(30);
  out.ruedaTocar = $('#wzH').value === '09:00';
  A.click($('#sheet [data-a=wzHora][data-v=rueda]')); await sleep(20);
  out.paso4Aviso = /¿Te aviso\?/.test(A.txt('#sheet')) && $$('#sheet .wz-o').length === 4;
  A.click($('#sheet [data-a=wzAviso][data-v=mensaje]')); A.click($('#sheet [data-a=wzFin]')); await sleep(60);
  out.vuelveALaLista = $$('#sheet .pl6-r').length === 1 && /9:00/.test(A.txt('#sheet .pl6-r'));
  await agregar('quiero', 'Llamar a mamá', '', '');
  await agregar('hay', 'Gimnasio', '06:00', 'no');
  out.tresEnLista = $$('#sheet .pl6-r').length === 3;
  A.click($$('#sheet [data-a=planQuitar6]')[2]); await sleep(30);
  out.quitar = $$('#sheet .pl6-r').length === 2;
  await agregar('quiero', 'Llamar a mamá', '', '');
  A.click($('#sheet [data-a=planListo]')); await sleep(60);
  const items = $$('#main .dia-c .linea li');
  out.planEnInicio = items.length === 3 && /Enviar la cotización/.test(A.txt('#main .dia-c'));
  out.ordenadoPorHora = items.length === 3 && /Gimnasio/.test(items[0].textContent) && /Llamar a mamá/.test(items[2].textContent);
  if (!out.ordenadoPorHora) out.dbgOrden = items.map(x => x.textContent.trim());
  out.puntoDeColor = !!$('#main .dia-c .pd-si') && !!$('#main .dia-c .pd-hay');
  const cb = $('#main .dia-c input[type=checkbox]'); cb.checked = true; cb.dispatchEvent(new A.w.Event('change', { bubbles: true })); await sleep(60);
  out.marcarCumplida = /1 de 3/.test(A.txt('#main .dia-c'));
  A.click($('#main .dia-c [data-a=planSheet]')); await sleep(20);
  const fila = $$('#sheet .pl6-b').find(b => /cotización/.test(b.textContent)); A.click(fila); await sleep(20);
  out.editarAbrePasos = $('#sheet [data-a=wzPrio][data-v=si]').getAttribute('aria-pressed') === 'true';
  A.click($('#sheet [data-a=wzPrio][data-v=si]')); await sleep(20);
  out.editarConservaTexto = $('#wzTx').value === 'Enviar la cotización';
  sub('#sheet form[data-form=wzTx]'); await sleep(40);
  out.editarConservaHora = $('#wzH').value === '09:00';
  A.click($('#sheet [data-a=wzAtras]')); A.click($('#sheet [data-a=wzAtras]')); await sleep(20); A.click($('#sheet [data-a=wzAtras]')); await sleep(20);
  out.atrasVuelveALista = $$('#sheet .pl6-r').length === 3;
  A.click($('#sheet [data-a=planGuia]')); await sleep(20);
  out.guiaCuatroPasos = $$('#sheet .paso').length === 4 && /sí o sí/.test(A.txt('#sheet')) && /imprevisto/.test(A.txt('#sheet'));
  A.click($('#sheet [data-a=planSheet]')); await sleep(20);
  A.click($('#sheet [data-a=planTab][data-v=semana]')); await sleep(20);
  let f = $('#sheet form[data-form=objPlan]'); f.querySelector('[name=ob0]').value = 'Ir al gimnasio 4 veces';
  f.dispatchEvent(new A.w.Event('submit', { bubbles: true, cancelable: true })); await sleep(40);
  out.objetivoSemana = !!$('#sheet [name=ob0]') && $('#sheet [name=ob0]').value === 'Ir al gimnasio 4 veces';
  A.click($('[data-a=closeSheet]')); await sleep(20);
  // 2. Cómo te sientes: circulito a la derecha con «?», barrita vertical, la elegida brilla
  out.circuloConPregunta = !!$('#main .salw .cara6') && /\?/.test(A.txt('#main .cara6'));
  A.click($('#main [data-a=caraAbrir]')); await sleep(40);
  out.barritaCinco = $$('#caraCapa .cara-it').length === 5 && !!$('#caraCapa .cara-it[aria-pressed=true]');
  A.click($('#caraCapa [data-a=caraSel][data-v="4"]')); await sleep(40);
  out.elegidaBrilla = !$('#caraCapa') && $('#main .cara6').classList.contains('on') && !/\?/.test(A.txt('#main .cara6'));
  const bf = A.d.createElement('button'); bf.dataset.a = 'cara'; bf.dataset.v = 'f2'; A.d.body.appendChild(bf); A.click(bf); await sleep(40); bf.remove();
  out.notaSiTerminasTriste = /¿Qué pasó hoy para sentirte así\?/.test(A.txt('#sheet'));
  const fn = $('#sheet form[data-form=animoNota]'); fn.querySelector('[name=nota]').value = 'Mucho trabajo';
  fn.dispatchEvent(new A.w.Event('submit', { bubbles: true, cancelable: true })); await sleep(40);
  out.notaGuardada = !$('#shade').classList.contains('open');
  // 3. Espacios como vasitos arriba: título arriba, número abajo
  const tiles = $$('#main .vasos2 .tile.liq');
  out.titulosArriba = tiles.length > 0 && tiles.every(t => !!t.querySelector(':scope > .t-h .lbl') && t.lastElementChild.classList.contains('num'));
  // 4. Plata en orden: 4 cifras, cuánto por día, fijos y el resto en «Ver más»
  await A.go('plata'); await sleep(40);
  out.cuatroCifras = $$('#main .cifras4 .cif').length === 4 && /Te queda/.test(A.txt('#main .cifras4'));
  out.porDia = /Puedes gastar al día/.test(A.txt('#main .dia-tope'));
  out.fijosConFecha = /Gastos fijos/.test(A.txt('#main'));
  out.restoEnVerMas = !!$('#main details.mas') && /Tu plan del mes/.test(A.txt('#main details.mas'));
  // 5. Tu muñeco: nota, monedas, billetera y mensaje con salida
  await A.go('#'); await sleep(30);
  out.inicialConPunto = !!$('#main .av > i');
  A.click($('#main [data-a=avatarSheet]')); await sleep(30);
  out.munecoYMonedas = /Esta semana/.test(A.txt('#sheet')) && /Monedas/.test(A.txt('#sheet')) && $$('#sheet .esc').length === 2;
  out.monedasPorCumplir = +A.txt('#sheet .grid2 .num[style]') >= 5;
  if (!out.monedasPorCumplir) out.dbgMonedas = A.txt('#sheet .grid2');
  const fg = $('#sheet form[data-form=gameTag]'); fg.querySelector('[name=tag]').value = 'ElDani'; fg.querySelector('[name=apodo]').value = 'Dani';
  fg.dispatchEvent(new A.w.Event('submit', { bubbles: true, cancelable: true })); await sleep(40);
  out.gamertag = /@ElDani/.test(A.txt('#sheet'));
  A.click($('[data-a=closeSheet]')); await sleep(20);
  out.saludaConApodo = /Dani\b/.test(A.txt('#main .hola h1'));
  out.errors = A.errors;

  // 6. Saludo sin correo: un correo largo da solo el nombre
  const B = await open('nombre'); const $b = s => B.d.querySelector(s);
  await B.login('danielperezortiz007@x.co', 'secreta123', 'up');
  if ($b('#sheet [data-a=applyNeeds]')) { B.click($b('#sheet [data-a=applyNeeds]')); await sleep(40); }
  await B.go('#'); await sleep(40);
  const h1 = B.txt('#main .hola h1').trim();
  out.holaDaniel = /, Daniel$/.test(h1) && !/@|perez/i.test(h1);
  if (!out.holaDaniel) out.dbgHola = h1;
  out.errors = out.errors.concat(B.errors);
  console.log(JSON.stringify(out, null, 1)); process.exit(0);
})().catch(e => { console.error('FAIL', e); process.exit(1); });
