// Guardar al instante, ventana «Guardado» (Editar/Deshacer), preguntas y búsqueda, personalizar, versículo fijado, avisos.
// La prueba usa «a las 6»: fijamos una zona donde ahora es mediodía para que el resultado no dependa de la hora en que se corre.
{ let off = 12 - new Date().getUTCHours(); if (off > 14) off -= 24; if (off < -12) off += 24;
  process.env.TZ = 'Etc/GMT' + (off > 0 ? '-' + off : off < 0 ? '+' + (-off) : ''); }
const { open, BE, sleep } = require('./harness.js');
(async () => {
  const out = {};
  const A = await open('rap'); await A.login('rap@x.co', 'secreta123', 'up');
  A.click(A.d.querySelector('[data-a=applyNeeds]')); await sleep(30);
  const $ = s => A.d.querySelector(s), $$ = s => [...A.d.querySelectorAll(s)];
  const movs = () => BE.tables.items.filter(r => r.col === 'movs' && r.user_id === 'uid_rap').map(r => r.data);
  const pop = () => $('#savedPop');

  // 1. Gasto claro → se guarda sin preguntar y muestra el detalle
  await A.say('gasté 10K en almuerzo'); await sleep(80);
  out.sinPreguntar = !$('#shade').classList.contains('open') && movs().some(m => m.valor === 10000);
  out.detalle = !pop().hidden && /Gasto · −\$\s?10\.000/.test(pop().textContent) && /Comida · hoy/.test(pop().textContent);
  // Deshacer desde la ventana
  A.click($('#savedPop [data-a=savedUndo]')); await sleep(80);
  out.deshacer = !movs().some(m => m.valor === 10000) && pop().hidden;
  // La ventana no tiene una X que solo cierre: el botón con X es «Cancelar» y borra lo guardado
  await A.say('gasté 7 mil en tinto'); await sleep(80);
  const xs = [...pop().querySelectorAll('button')].filter(b => b.querySelector('svg') && !b.textContent.trim());
  const cancel = $('#savedPop [data-a=savedUndo]');
  out.sinXSolo = xs.length === 0 && /Cancelar/.test(cancel.textContent);
  A.click(cancel); await sleep(80);
  out.cancelarNoGuarda = !movs().some(m => m.valor === 7000) && pop().hidden;
  // Editar desde la ventana
  await A.say('me pagaron 2 palos'); await sleep(80);
  A.click($('#savedPop [data-a=edit]')); await sleep(30);
  out.editar = /Movimiento/.test(A.txt('#sheet')); A.click($('[data-a=closeSheet]')); await sleep(10);

  // 2. Lo dudoso sigue pidiendo confirmación
  await A.say('recuérdame que ahorita tengo que salir'); await sleep(40);
  out.dudosoConfirma = /Revisa y guarda/.test(A.txt('#sheet')); A.click($('[data-a=closeSheet]')); await sleep(10);
  await A.say('comprar leche'); await sleep(40);
  out.tareaConfirma = /Revisa y guarda/.test(A.txt('#sheet')); A.click($('[data-a=closeSheet]')); await sleep(10);

  // 3. Varias cosas a la vez
  await A.say('gasté 20 mil en gasolina y recuérdame a las 6 llamar a mamá'); await sleep(80);
  out.varias = /2 cosas guardadas/.test(pop().textContent) && /Llamar a mamá/.test(pop().textContent);
  A.click($('#savedPop [data-a=savedClose]')); await sleep(10);

  // 4. Preguntas
  await A.say('gasté 30 mil en mercado'); await sleep(60); A.click($('#savedPop [data-a=savedClose]'));
  await A.say('¿cuánto gasté este mes?'); await sleep(40);
  out.preguntaGasto = /Gastaste/.test(A.txt('#sheet')) && /\$\s?50\.000/.test(A.txt('#sheet')); A.click($('[data-a=closeSheet]')); await sleep(10);
  await A.say('cuánto gasté en transporte'); await sleep(40);
  out.preguntaCategoria = /en Transporte/.test(A.txt('#sheet')) && /\$\s?20\.000/.test(A.txt('#sheet')); A.click($('[data-a=closeSheet]')); await sleep(10);
  await A.say('le debo 200 mil a mi mamá'); await sleep(60); A.click($('#savedPop [data-a=savedClose]'));
  await A.say('¿cuánto debo?'); await sleep(40);
  out.preguntaDeuda = /\$\s?200\.000/.test(A.txt('#sheet')) && /Mamá/.test(A.txt('#sheet')); A.click($('[data-a=closeSheet]')); await sleep(10);
  await A.say('qué tengo hoy'); await sleep(40);
  out.preguntaAgenda = /Llamar a mamá/.test(A.txt('#sheet')); A.click($('[data-a=closeSheet]')); await sleep(10);
  await A.say('busca gasolina'); await sleep(40);
  out.buscar = /1 resultado/.test(A.txt('#sheet')) && /gasolina/i.test(A.txt('#sheet'));
  const hit = $('#sheet [data-a=edit]'); A.click(hit); await sleep(20); out.buscarAbre = /Movimiento/.test(A.txt('#sheet')); A.click($('[data-a=closeSheet]')); await sleep(10);
  out.preguntaNoGuarda = !movs().some(m => /cuanto|busca/i.test(m.concepto || ''));

  // 5. Personalizar inicio
  await A.go(''); A.click($('[data-a=homeSheet]')); await sleep(20);
  out.hojaPersonalizar = /Personalizar inicio/.test(A.txt('#sheet'));
  const chk = k => $('#sheet [data-f=homeOpt][data-k=' + k + ']');
  chk('hoy').checked = false; chk('hoy').dispatchEvent(new A.w.Event('change', { bubbles: true })); await sleep(20);
  chk('compacto').checked = true; chk('compacto').dispatchEvent(new A.w.Event('change', { bubbles: true })); await sleep(20);
  A.click($('#sheet [data-a=setAccent][data-v=lila]')); await sleep(20);
  out.color = A.d.documentElement.dataset.accent === 'lila' && A.d.documentElement.classList.contains('compact');
  A.click($('[data-a=closeSheet]')); await sleep(10); await A.go('');
  out.ocultaHoy = !$('#main [data-a=openSug]');

  // 6. Versículo fijado
  A.click($('[data-a=avisosSheet]')); await sleep(20); A.click($('#sheet [data-a=openMsg]')); await sleep(20); A.click($('[data-a=versoFijar]')); await sleep(20);
  A.click($('[data-a=avisosSheet]')); await sleep(20); out.versoFijado = /Tu versículo/.test(A.txt('#sheet'));
  A.click($('#sheet [data-a=openMsg]')); await sleep(20); out.versoSoltarVisible = !!$('[data-a=versoSoltar]'); A.click($('[data-a=closeSheet]')); await sleep(10);

  // 7. Avisos
  A.click($('[data-a=openSettings]')); await sleep(20); A.click($('#sheet [data-a=notifSheet]')); await sleep(20);
  out.hojaAvisos = /Buenos días con tu día/.test(A.txt('#sheet')) && /¿Gastaste algo hoy\?/.test(A.txt('#sheet')) && /Versículo cada mañana/.test(A.txt('#sheet')) && !!$('#sheet [data-f=notifHoraK][data-k=resumenHora]');
  out.siriBoton = !!$('#sheet [data-a=siriSheet]');
  const v = $('#sheet [data-f=notifOpt][data-k=verso]'); v.checked = true; v.dispatchEvent(new A.w.Event('change', { bubbles: true })); await sleep(700);
  out.versoHora = !!$('#sheet [data-f=notifHora]');
  const rs = $('#sheet [data-f=notifOpt][data-k=resumen]'); rs.checked = false; rs.dispatchEvent(new A.w.Event('change', { bubbles: true })); await sleep(700);
  out.sinResumenMuestraPagos = /Pagos y deudas que vencen/.test(A.txt('#sheet')) && !$('#sheet [data-k=resumenHora]');
  const ch = $('#sheet [data-f=notifHoraK][data-k=cierreHora]'); ch.value = '19:30'; ch.dispatchEvent(new A.w.Event('change', { bubbles: true })); await sleep(700);
  const doc = (BE.tables.items.find(r => r.col === 'doc' && r.id === 'app' && r.user_id === 'uid_rap') || {}).data || {};
  out.guardaPrefs = doc.notif && doc.notif.verso === true && doc.notif.resumen === false && doc.notif.cierreHora === '19:30' && doc.home && doc.home.color === 'lila' && doc.versoFijo && !!doc.versoFijo.ref;

  // 8. Siri, widgets y calendario
  A.click($('#sheet [data-a=siriSheet]')); await sleep(60);
  out.siriSinLlave = /Crear mi llave/.test(A.txt('#sheet'));
  A.click($('#sheet [data-a=siriKey]')); await sleep(120);
  const ll = JSON.parse(A.w.localStorage.getItem('da-llave') || 'null');
  const cal = $('#sheet a[href^="webcal:"]');
  out.siriWidgetBoton = !!$('#sheet [data-a=siriWidget]') && /Scriptable/.test(A.txt('#sheet'));
  out.siriConLlave = !!ll && ll.key.startsWith('da_') && /Apunta esto/.test(A.txt('#sheet')) && !!cal && cal.getAttribute('href').includes('/api/cal?k=' + ll.cal) && !cal.getAttribute('href').includes(ll.key);
  A.w.localStorage.removeItem('da-llave'); A.click($('#sheet [data-a=closeSheet]')); await sleep(20); A.click($('[data-a=openSettings]')); await sleep(30); A.click($('#sheet [data-a=siriSheet]')); await sleep(80);
  out.siriOtroCel = !!$('#sheet [data-a=siriCal]');
  A.click($('#sheet [data-a=siriCal]')); await sleep(120);
  const ll2 = JSON.parse(A.w.localStorage.getItem('da-llave') || 'null');
  out.siriSoloLectura = !!ll2 && !ll2.key && ll2.cal === 'dc_' + 'D'.repeat(24) && !!$('#sheet [data-a=siriWidget]') && /ya tiene su llave/.test(A.txt('#sheet')) && !$('#sheet [data-a=siriCopy][data-v=anotar]');
  A.click($('#sheet [data-a=siriDrop]')); await sleep(120);
  out.siriQuitar = !A.w.localStorage.getItem('da-llave') && /Crear mi llave/.test(A.txt('#sheet'));
  // 9. Gasto sin «en qué» → botones de categoría en «Guardado»
  A.click($('[data-a=closeSheet]')); await sleep(20);
  await A.say('gasté 7 mil'); await sleep(80);
  const m7 = movs().find(m => m.valor === 7000);
  out.preguntaCategoria = !!m7 && m7.cat === 'Otros' && !!$('#savedPop [data-catq] [data-a=catFix][data-v=Transporte]');
  A.click($('#savedPop [data-catq] [data-a=catFix][data-v=Transporte]')); await sleep(80);
  const m7b = movs().find(m => m.valor === 7000);
  out.categoriaGuardada = m7b.cat === 'Transporte' && m7b.concepto === 'Transporte' && m7b.bolsillo === 'Fijos' && /Quedó en/.test(pop().textContent);
  // Varios sin categoría → tarjeta en Plata y hoja para clasificar
  await A.say('gasté 9 mil'); await sleep(60); await A.say('gasté 11 mil'); await sleep(60);
  A.w.location.hash = 'plata'; await sleep(60);
  out.tarjetaPlata = /2 gastos sin categoría/.test(A.txt('main'));
  A.click($('main [data-a=clasifSheet]')); await sleep(40);
  A.click($('#sheet [data-a=catFix][data-v=Gustos]')); await sleep(80);
  out.clasificar = movs().filter(m => m.cat === 'Otros').length === 1 && /Gastos sin categoría/.test(A.txt('#sheet'));
  A.click($('[data-a=closeSheet]')); await sleep(20); A.w.location.hash = ''; await sleep(40);
  // 10. Ingreso: ¿te entra cada mes?
  const docRap = () => BE.tables.items.find(r => r.col === 'doc' && r.id === 'app' && r.user_id === 'uid_rap').data;
  out.ingresoAntes = !(+docRap().ingresoMensual);
  await A.say('me pagaron la quincena 900 mil'); await sleep(80);
  const qb = $('#savedPop .ingq [data-a=ingresoSi]');
  out.preguntaIngreso = !!qb && /1\.800\.000/.test(qb.textContent);
  A.click(qb); await sleep(80);
  await sleep(600); out.ingresoGuardado = docRap().ingresoMensual === 1800000;
  // 11. Pareja: fila en el inicio y hoja con WhatsApp
  A.click($('#savedPop [data-a=savedClose]')); await sleep(20);
  A.w.localStorage.setItem('da-inst-no', '1'); A.w.location.hash = 'ayuda'; await sleep(60); A.w.location.hash = ''; await sleep(60);
  A.click($('[data-a=avisosSheet]')); await sleep(20); const pr = $('#sheet [data-a=parejaSheet]');
  out.filaPareja = !!pr;
  if (pr) { A.click(pr); await sleep(40); const wa = $('#sheet a[href^="https://wa.me/"]'); out.whatsappPareja = !!wa && decodeURIComponent(wa.getAttribute('href')).includes('/?pareja='); A.click($('#sheet [data-a=parejaNo]')); await sleep(30); out.parejaAhoraNo = !$('main [data-a=parejaSheet]'); }
  out.errors = A.errors;
  console.log(JSON.stringify(out, null, 1)); process.exit(0);
})().catch(e => { console.error('FAIL', e); process.exit(1); });
