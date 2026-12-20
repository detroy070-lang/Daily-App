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
  // 1. Planear el día: varias actividades con desde/hasta, importancia y la guía
  out.botonPlanear = !!$('#main .dia-c [data-a=planSheet]');
  A.click($('#main [data-a=planSheet]')); await sleep(20);
  let f = $('#sheet form[data-form=planDia]');
  out.lineaRapida = !!$('#plNuevo') && /Escribe lo primero/.test(A.txt('#sheet'));
  f.dispatchEvent(new A.w.Event('submit', { bubbles: true, cancelable: true })); await sleep(30);
  out.vacioNoDiceListo = $('#shade').classList.contains('open') && /al menos una cosa/.test(A.txt('#planMsg'));
  const escribir = async tx => { const q = $('#plNuevo'); q.value = tx; q.dispatchEvent(new A.w.KeyboardEvent('keydown', { key: 'Enter', bubbles: true })); await sleep(20); };
  await escribir('Enviar la cotización'); await escribir('Llamar a mamá'); await escribir('Gimnasio');
  out.enterAgrega = $$('#sheet .pl-r').length === 3 && $('#plNuevo').value === '';
  const pick = sel => { const e = $(sel); e.checked = true; e.dispatchEvent(new A.w.Event('change', { bubbles: true })); };
  pick('#sheet input[name=mo0][value="m:En la mañana"]');
  const hs1 = $('#sheet select[name=hx1]'); hs1.value = '19:30'; hs1.dispatchEvent(new A.w.Event('change', { bubbles: true }));
  pick('#sheet input[name=du1][value="30"]');
  const h2 = $('#sheet select[name=hx2]'); h2.value = '06:00'; h2.dispatchEvent(new A.w.Event('change', { bubbles: true }));
  out.primeraEsSiOSi = $('#sheet input[name=ti0][value=si]').checked && $('#sheet input[name=ti1][value=quiero]').checked;
  A.click($('#sheet [data-a=planQuitar][data-v="2"]')); await sleep(20);
  out.quitar = $$('#sheet .pl-r').length === 2 && $('#sheet select[name=hx1]').value === '19:30';
  await escribir('Gimnasio'); const h3 = $('#sheet select[name=hx2]'); h3.value = '06:00'; h3.dispatchEvent(new A.w.Event('change', { bubbles: true }));
  f = $('#sheet form[data-form=planDia]');
  f.dispatchEvent(new A.w.Event('submit', { bubbles: true, cancelable: true })); await sleep(60);
  const items = $$('#main .dia-c .linea li');
  out.planEnInicio = items.length === 3 && /Enviar la cotización/.test(A.txt('#main .dia-c')) && /En la mañana/.test(A.txt('#main .dia-c'));
  out.ordenadoPorHora = items.length === 3 && /Gimnasio/.test(items[0].textContent) && /Llamar a mamá/.test(items[2].textContent);
  const cb = $('#main .dia-c input[type=checkbox]'); cb.checked = true; cb.dispatchEvent(new A.w.Event('change', { bubbles: true })); await sleep(60);
  out.marcarCumplida = /1 de 3/.test(A.txt('#main .dia-c'));
  A.click($('#main .dia-c [data-a=planSheet]')); await sleep(20);
  out.editarConserva = $$('#sheet .pl-r').length === 3 && $$('#sheet select[name^=hx]').some(e => e.value === '19:30') && $$('#sheet input[name^=du][value="30"]').some(e => e.checked);
  A.click($('#sheet [data-a=planGuia]')); await sleep(20);
  out.guiaCuatroPasos = $$('#sheet .paso').length === 4 && /sí o sí/.test(A.txt('#sheet')) && /imprevisto/.test(A.txt('#sheet'));
  A.click($('#sheet [data-a=planSheet]')); await sleep(20);
  A.click($('#sheet [data-a=planTab][data-v=semana]')); await sleep(20);
  f = $('#sheet form[data-form=objPlan]'); f.querySelector('[name=ob0]').value = 'Ir al gimnasio 4 veces';
  f.dispatchEvent(new A.w.Event('submit', { bubbles: true, cancelable: true })); await sleep(40);
  out.objetivoSemana = !!$('#sheet [name=ob0]') && $('#sheet [name=ob0]').value === 'Ir al gimnasio 4 veces';
  A.click($('[data-a=closeSheet]')); await sleep(20);
  // 2. Ánimo: 5 caritas al empezar y al terminar; si terminas triste, la nota
  out.cincoCaritas = $$('#main .animo-l .caras button').length === 5;
  A.click($('#main [data-a=cara][data-v=i4]')); await sleep(40);
  out.inicioGuardado = !!$('#main [data-a=cara][aria-pressed=true]');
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
  out.munecoYMonedas = /Cómo vas esta semana/.test(A.txt('#sheet')) && /Monedas/.test(A.txt('#sheet')) && $$('#sheet .esc').length === 2;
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
