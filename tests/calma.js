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
  out.fraseDelBanco = !!$('#entrada .e-frase') && A.w.DA_FRASES.includes($('#entrada').dataset.frase);
  await sleep(500); out.fraseMientrasSeLlena = $('#entrada').classList.contains('con-frase') && !$('#entrada').classList.contains('llena');
  await sleep(2200); out.brilloAlLlenarse = $('#entrada').classList.contains('llena') && $$('#entrada .e-chispa').length === 10;
  await sleep(2600); out.pasaSolaAlInicio = !$('#entrada');
  await A.go('#'); await sleep(30);

  // 1. Inicio limpio (ronda 5): sin los 2 cuadros, 4 vasitos arriba, línea de caritas y la campanita con lo demás
  out.sinCuadrosArriba = !$('#main .wids');
  out.vasitosArriba = $$('#main .vasos2 .tile.liq').length >= 1 && $$('#main .vasos2 .tile.liq').length <= 4;
  out.caritaDerecha = !!$('#main .salw .cara6');
  A.click($('[data-a=avisosSheet]')); await sleep(30);
  out.proverbioEnAvisos = !!$('#sheet .avisos-l [data-a=openMsg]');
  out.habitosEnAvisos = $$('#sheet .sl[aria-label="Hábitos de hoy"] button').length === 4;
  A.click($('#sheet [data-a=habTog][data-v=leer]')); await sleep(90);
  out.leerConUnToque = $('#sheet [data-a=habTog][data-v=leer]').getAttribute('aria-pressed') === 'true';
  A.click($('[data-a=closeSheet]')); await sleep(20);
  const lq = () => { const t = $$('.tile.liq').find(x => /Movimiento/.test(x.textContent)); return t ? parseFloat(t.querySelector('.lq').style.height) : NaN; };
  await sleep(80); const antes = lq();
  A.click($('[data-a=avisosSheet]')); await sleep(30); A.click($('#sheet .sl [data-a=addAgua]')); await sleep(40); A.click($('[data-a=closeSheet]')); await sleep(150);
  A.click($('[data-a=avisosSheet]')); await sleep(30); out.aguaSumaUnVaso = /1\/8/.test(A.txt('#sheet .sl[aria-label="Hábitos de hoy"] [data-a=addAgua]')); A.click($('[data-a=closeSheet]')); await sleep(20);
  out.liquidoSubeEnVivo = lq() > antes;
  if (!out.liquidoSubeEnVivo) out.dbgLiq = [antes, lq()];
  out.estrellitas = $$('#main .estrellas i').length > 0;
  out.sinCitaFija = !$('#main .cita');
  out.barrasDeAbajoFuera = !$('#main > .hoy') && !$('#main > a.hoy');

  // 2. Avisos que insisten (ahora en la campanita): anotar gasto en un toque
  A.click($('[data-a=avisosSheet]')); await sleep(30);
  out.avisoGastos = /¿Ya anotaste tus gastos de hoy\?/.test(A.txt('#sheet'));
  A.click($('#sheet [data-a=plRapido][data-v=gasto]')); await sleep(80);
  out.gastoRapidoAbre = /¿Cuánto gastaste\?/.test(A.txt('#sheet')) && !!$('#pwV') && /Gasto · Paso 1 de 3/.test(A.txt('#sheet .wz-paso'));
  const ch = (k, v) => { const i = $('#sheet [data-k=' + k + ']'); i.value = v; i.dispatchEvent(new A.w.Event('change', { bubbles: true })); };
  const subm = sel => $(sel).dispatchEvent(new A.w.Event('submit', { bubbles: true, cancelable: true }));
  subm('#sheet form[data-form=pwValor]'); await sleep(30);
  out.gastoSinValorNoAvanza = !!$('#pwV') && /Escribe cuánto fue/.test(A.txt('#wzMsg'));
  $('#pwV').value = '18.000'; subm('#sheet form[data-form=pwValor]'); await sleep(30);
  out.gastoPaso2 = /¿En qué fue\?/.test(A.txt('#sheet')) && /18\.000/.test(A.txt('#sheet .wz-chip'));
  $('#pwC').value = 'Almuerzo'; const cat = $('#sheet .wz-cats input[name=cat][value=Comida]'); if (cat) cat.checked = true;
  subm('#sheet form[data-form=pwQue]'); await sleep(30);
  out.gastoPaso3 = /¿Cuándo fue\?/.test(A.txt('#sheet')) && $('#sheet [data-a=pwFecha]').getAttribute('aria-checked') === 'true';
  A.click($('#sheet [data-a=pwFin]')); await sleep(150); await A.go('#'); await sleep(40);
  A.click($('[data-a=avisosSheet]')); await sleep(30);
  out.avisoSeVaAlAnotar = !/¿Ya anotaste tus gastos de hoy\?/.test(A.txt('#sheet'));
  A.click($('[data-a=closeSheet]')); await sleep(20);

  // 3. Personalizar: toque largo en los vasitos abre Personalizar; estrellitas se apagan
  $('#main .vasos2').dispatchEvent(new A.w.Event('pointerdown', { bubbles: true })); await sleep(650);
  out.toqueLargoPersonaliza = /Personalizar inicio/.test(A.txt('#sheet'));
  const es = $('#sheet [data-f=homeOpt][data-k=estrellas]'); es.checked = false; es.dispatchEvent(new A.w.Event('change', { bubbles: true })); await sleep(30);
  A.click($('[data-a=closeSheet]')); await sleep(20); out.estrellitasSeApagan = !$('#main .estrellas');

  // 4. Plata ordenada
  await A.go('plata'); await sleep(30);
  out.botonesRapidos = ['gasto', 'ingreso', 'deuda', 'pago', 'ahorro'].every(k => $('#main [data-a=plRapido][data-v=' + k + ']')) && !!$('#main .rapidos [data-a=dictar]');
  out.pestanas = $$('#main .tab').length === 5 && $('.tab[aria-selected=true]').dataset.v === 'resumen';
  A.click($('.tab[data-v=dia]')); await sleep(30);
  out.diaHoyConGasto = /Hoy/.test(A.txt('#plList')) && /Almuerzo/.test(A.txt('#plList')) && $$('.dia').length === 7;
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
