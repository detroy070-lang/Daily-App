// El teclado no se cierra solo: mientras la persona escribe en un campo de la pantalla,
// lo que llega por detrás (guardados, tiempo real, revisiones) no puede borrar ni cambiar ese campo.
const { open, sleep } = require('./harness.js');
const { JSDOM } = require('jsdom');
(async () => {
  const out = {};
  const A = await open('tec'); await A.login('tec@x.co', 'secreta123', 'up');
  A.click(A.d.querySelector('[data-a=applyNeeds]')); await sleep(30);
  // El simulador apaga focus(); aquí se usa el de verdad para saber dónde está el cursor.
  const realFocus = new JSDOM('').window.HTMLElement.prototype.focus;
  const realBlur = new JSDOM('').window.HTMLElement.prototype.blur;
  const focus = el => realFocus.call(el), blur = el => realBlur.call(el);
  const $ = s => A.d.querySelector(s);
  const typeIn = (el, v) => { el.value = v; el.dispatchEvent(new A.w.Event('input', { bubbles: true })); };

  // 1. Escribiendo una tarea en Agenda mientras se guarda un gasto por la barra (eso dispara tiempo real y redibujos)
  await A.go('#agenda');
  const task = $('#taskIn'); focus(task); typeIn(task, 'llamar al ban');
  out.enfocado = A.d.activeElement === task;
  await A.say('gasté 5 mil en tinto'); await sleep(400);
  out.campoSigue = task.isConnected && A.d.activeElement === task && task.value === 'llamar al ban';
  // Al soltar el campo, la pantalla se pone al día
  blur(task); await sleep(450);
  out.alSoltarSeActualiza = !task.isConnected && !!$('#taskIn');

  // 2. Enviar el formulario con Enter sí actualiza la lista al momento
  const t2 = $('#taskIn'); focus(t2); t2.value = 'pagar el agua';
  t2.closest('form').dispatchEvent(new A.w.Event('submit', { bubbles: true, cancelable: true })); await sleep(60);
  out.enviarActualiza = /pagar el agua/i.test(A.txt('#main')) && $('#taskIn').value === '';

  // 3. Buscar en Mis datos: los resultados cambian y la caja de búsqueda no se toca
  await A.go('#datos');
  const q = $('#qIn'); focus(q); typeIn(q, 'tinto'); await sleep(300);
  out.busquedaMismaCaja = q.isConnected && A.d.activeElement === q && q.value === 'tinto';
  out.busquedaResultados = /tinto/i.test(($('#qRes') || { textContent: '' }).textContent);
  typeIn(q, 'zzzz-nada'); await sleep(300);
  out.busquedaVacia = /No hay registros/.test(($('#qRes') || { textContent: '' }).textContent) && q.isConnected;
  blur(q); await sleep(450);

  // 4. Un recordatorio que suena mientras escribe en la barra: aviso arriba, sin abrir una hoja encima (eso cerraba el teclado)
  await A.go('');
  await A.say('recuérdame en 1 minuto llamar a Pedro'); await sleep(60);
  const pop = $('#savedPop [data-a=savedClose]'); if (pop) A.click(pop);
  const cap = $('#capIn'); focus(cap); cap.value = 'escribiendo algo';
  const now0 = A.w.Date.now(); A.w.Date.now = () => now0 + 90000;
  A.d.dispatchEvent(new A.w.Event('visibilitychange')); await sleep(500);
  out.recordatorioSinHoja = !$('#shade').classList.contains('open') && A.d.activeElement === cap && /Pedro/.test($('#toast').textContent);
  blur(cap);

  out.errors = A.errors;
  console.log(JSON.stringify(out)); process.exit(0);
})().catch(e => { console.log(JSON.stringify({ errors: [String(e && e.stack || e)] })); process.exit(0); });
