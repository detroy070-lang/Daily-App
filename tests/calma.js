// Diseño calmado, ronda 2: entrada con logo, frase durante la gota y brillo; inicio con 2 cuadros
// (Inspiración y Metas que pasan solas), avisos que insisten, líquido en vivo, estrellitas y Plata ordenada.
const { open, sleep } = require('./harness.js');
(async () => {
  const out = {};
  // 0. Vigía: si el celular no responde al revisar la sesión, sale la entrada (no pantalla vacía)
  const H = await open('colgada', null, { colgar: true }); out.sinVigiaAntes = !H.$('#gate');
  await sleep(8300); out.vigiaMuestraEntrada = !!H.$('#gate #gateForm') && /tardó/.test(H.$('#gateMsg').textContent);

  const A = await open('calma'); const $ = s => A.d.querySelector(s), $$ = s => [...A.d.querySelectorAll(s)];
  out.entradaConLogo = !!$('#gate.logo .gh-logo') && /Daily App/.test($('#gate .gh-t').textContent);
  out.sinEntradaAntesDeEntrar = !$('#entrada');
  await A.login('calma@x.co', 'secreta123', 'up');
  out.entradaAlEntrar = !!$('#entrada');
  for (const k of ['plata', 'movimiento', 'aprender', 'vehiculo']) A.click($('[data-a=toggleNeed][data-v=' + k + ']'));
  A.click($('[data-a=applyNeeds]')); await sleep(30);
  out.fraseDelBanco = !!$('#entrada .e-frase') && A.w.DA_FRASES.includes($('#entrada .e-frase').textContent);
  await sleep(500); out.fraseMientrasSeLlena = $('#entrada').classList.contains('con-frase') && !$('#entrada').classList.contains('llena');
  await sleep(2200); out.brilloAlLlenarse = $('#entrada').classList.contains('llena') && $$('#entrada .e-chispa').length === 10;
  await sleep(2600); out.pasaSolaAlInicio = !$('#entrada');
  await A.go('#'); await sleep(30);

  // 1. Dos cuadros arriba
  out.inspiracionIzquierda = !!$('.wids > .wid.insp:first-child .wid-b[data-a=openMsg]');
  out.metasDerecha = !!$('.wids > .wid.car[data-car=r]') && $$('.wid.car[data-car=r] .sl').length >= 3;
  out.puntosDelCarrusel = $$('.car-dots.out i').length === $$('.wid.car[data-car=r] .sl').length;
  out.cuatroChecks = $$('.habits-grid .habit-item').length === 4 && /Hoy/.test(A.txt('.wids')) && /pendientes? hoy/.test(A.txt('.wids'));
  A.click($('.habit-item[data-v=leer]')); await sleep(40);
  out.leerConUnToque = $('.habit-item[data-v=leer]').getAttribute('aria-pressed') === 'true';
  const lq = () => { const t = $$('.tile.liq').find(x => /Movimiento/.test(x.textContent)); return t ? parseFloat(t.querySelector('.lq').style.height) : NaN; };
  await sleep(80); const antes = lq();
  A.click($('.habit-item[data-a=addAgua]')); await sleep(150);
  out.aguaSumaUnVaso = /Agua\s*1\//.test(A.txt('.habits-grid'));
  out.liquidoSubeEnVivo = lq() > antes;
  if (!out.liquidoSubeEnVivo) out.dbgLiq = [antes, lq()];
  out.estrellitas = $$('#main .estrellas i').length > 0;
  out.citaAbajo = !!$('#main .cita');
  out.barrasDeAbajoFuera = !$('#main > .hoy') && !$('#main > a.hoy');

  // 2. Avisos que insisten: anotar gasto en un toque
  out.avisoGastos = /¿Ya anotaste tus gastos de hoy\?/.test(A.txt('.wids'));
  A.click($('.wids [data-a=plRapido][data-v=gasto]')); await sleep(80);
  out.gastoRapidoAbre = /Gasto/.test(A.txt('#sheet')) && !!$('#sheet [data-k=valor]');
  const ch = (k, v) => { const i = $('#sheet [data-k=' + k + ']'); i.value = v; i.dispatchEvent(new A.w.Event('change', { bubbles: true })); };
  ch('valor', '18000'); ch('concepto', 'Almuerzo');
  A.click($('#sheet [data-a=savePend]')); await sleep(150); await A.go('#'); await sleep(40);
  out.avisoSeVaAlAnotar = !/¿Ya anotaste tus gastos de hoy\?/.test(A.txt('.wids'));

  // 3. Cambiar los cuadros
  A.click($('.wid-e[data-v=l]')); await sleep(30);
  out.hojaCuadro = $$('#sheet [data-a=setCuadro]').length === 6;
  A.click($('#sheet [data-a=setCuadro][data-v="l:avisos"]')); await sleep(60);
  out.izquierdoAvisos = !!$('.wid.car[data-car=l]') && !$('.wid.insp');
  A.click($('.wid-e[data-v=l]')); await sleep(30); A.click($('#sheet [data-a=setCuadro][data-v="l:nada"]')); await sleep(60);
  out.unSoloCuadro = !!$('.wids.uno') && $$('.wids > .wid').length === 1;
  A.click($('.wid-e[data-v=r]')); await sleep(30); A.click($('#sheet [data-a=setCuadro][data-v="r:plata"]')); await sleep(60);
  out.cuadroPlata = /Plata de hoy/.test(A.txt('.wids')) && /Almuerzo/.test(A.txt('.wids'));
  A.click($('[data-a=homeSheet]')); await sleep(20); const es = $('#sheet [data-f=homeOpt][data-k=estrellas]'); es.checked = false; es.dispatchEvent(new A.w.Event('change', { bubbles: true })); await sleep(30);
  A.click($('[data-a=closeSheet]')); await sleep(20); out.estrellitasSeApagan = !$('#main .estrellas');

  // 4. Plata ordenada
  await A.go('plata'); await sleep(30);
  out.botonesRapidos = ['gasto', 'ingreso', 'deuda', 'pago', 'ahorro'].every(k => $('#main [data-a=plRapido][data-v=' + k + ']')) && !!$('#main .rapidos [data-a=dictar]');
  out.pestanas = $$('#main .tab').length === 5 && $('.tab[aria-selected=true]').dataset.v === 'resumen';
  A.click($('.tab[data-v=dia]')); await sleep(30);
  out.diaHoyConGasto = /Hoy/.test(A.txt('#plList')) && /Almuerzo/.test(A.txt('#plList')) && $$('.dia').length === 14;
  A.click($$('.dia')[1]); await sleep(30);
  out.diaAnteriorVacio = /Nada anotado este día/.test(A.txt('#plList'));
  const q = $('[data-f=plQ]'); q.value = 'almu'; q.dispatchEvent(new A.w.Event('input', { bubbles: true })); await sleep(260);
  out.buscar = /Resultados · 1/.test(A.txt('#plList')) && /Almuerzo/.test(A.txt('#plList'));
  A.click($('.rapidos [data-a=plRapido][data-v=deuda]')); await sleep(40);
  out.deudaRapida = /Yo debo/.test(A.txt('#sheet'));
  ch('quien', 'Juan'); ch('valor', '50000'); A.click($('#sheet [data-a=savePend]')); await sleep(150);
  await A.go('deudas'); await sleep(30);
  out.panelDeudas = $('.tab[aria-selected=true]').dataset.v === 'deudas' && /Juan/.test(A.txt());
  A.click($('[data-a=delDeuda]')); await sleep(60);
  out.borrarDeuda = !A.d.querySelector('[data-a=delDeuda]') && /Borré la deuda con Juan/.test($('#toastTx').textContent);
  A.click($('#toastBtn')); await sleep(60); out.deshacerBorrar = !!A.d.querySelector('[data-a=delDeuda]') && /Faltan/.test(A.txt('.pl-cuerpo'));

  out.errors = A.errors.concat(H.errors);
  console.log(JSON.stringify(out, null, 1)); process.exit(0);
})().catch(e => { console.error('FAIL', e); process.exit(1); });
