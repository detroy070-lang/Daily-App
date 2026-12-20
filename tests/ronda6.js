// Ronda 6 (20 dic): gimnasio con su propio formato, plata paso a paso y Gota, el compañero del chat (modo prueba, sin IA).
const { open, sleep } = require('./harness.js');
(async () => {
  const out = {};
  const A = await open('ronda6'); const $ = s => A.d.querySelector(s), $$ = s => [...A.d.querySelectorAll(s)];
  await A.login('sofia.r6@x.co', 'secreta123', 'up');
  for (const k of ['plata', 'movimiento', 'emociones']) A.click($('#sheet [data-a=toggleNeed][data-v=' + k + ']'));
  A.click($('#sheet [data-a=applyNeeds]')); await sleep(40);
  await A.go('#'); await sleep(40);
  const sub = sel => $(sel).dispatchEvent(new A.w.Event('submit', { bubbles: true, cancelable: true }));

  // 1. Gimnasio: semana recomendada, rutina por día, hora y aviso
  await A.go('movimiento'); await sleep(40);
  out.movInvitaAPlanear = /Planea tu semana de entreno/.test(A.txt('#main')) && !!$('#main [data-a=gymAbrir]');
  A.click($('#main [data-a=gymAbrir]')); await sleep(30);
  out.gymPaso1 = /¿Planeas el día o la semana\?/.test(A.txt('#sheet')) && /Recomendado/.test(A.txt('#sheet')) && /Gimnasio · Paso 1 de 4/.test(A.txt('#sheet .wz-paso'));
  A.click($('#sheet [data-a=gymModo][data-v=semana]')); await sleep(20);
  out.sieteDias = $$('#sheet .gym-d').length === 7 && ['Pecho', 'Espalda', 'Pierna', 'Superior', 'Inferior', 'Descanso'].every(r => $('#sheet [data-a=gymRut][data-v=' + r + ']'));
  A.click($('#sheet [data-a=gymDia][data-v="6"]')); await sleep(20); A.click($('#sheet [data-a=gymRut][data-v=Pierna]')); await sleep(20);
  out.sabadoPierna = /Pierna/.test(A.txt('#sheet .gym-d[data-v="6"]')) && $('#sheet .gym-d[data-v="0"]').getAttribute('aria-pressed') === 'true';
  A.click($('#sheet [data-a=gymSig]')); await sleep(50);
  out.gymHora = /¿A qué hora entrenas\?/.test(A.txt('#sheet')) && /6 días de entreno/.test(A.txt('#sheet .wz-chip'));
  $('#wzH').value = '06:30'; A.click($('#sheet [data-a=gymHora]')); await sleep(20);
  out.gymAvisoTres = $$('#sheet [data-a=gymAviso]').length === 3 && /¿Cómo te aviso\?/.test(A.txt('#sheet'));
  A.click($('#sheet [data-a=gymAviso][data-v=alarma]')); A.click($('#sheet [data-a=gymFin]')); await sleep(60);
  out.semanaGuardada = !$('#shade').classList.contains('open') && /Cambiar mi semana de entreno/.test(A.txt('#main'));
  A.click($('#main [data-a=gymAbrir]')); await sleep(20); A.click($('#sheet [data-a=gymModo][data-v=semana]')); await sleep(20);
  out.semanaSeRecuerda = /Pierna/.test(A.txt('#sheet .gym-d[data-v="6"]'));
  A.click($('#sheet [data-a=gymAtras]')); await sleep(20); A.click($('#sheet [data-a=gymAtras]')); await sleep(20);

  // 2. Solo hoy, con la notificación tipo chat y sus 3 botones
  A.click($('#main [data-a=gymAbrir]')); await sleep(20); A.click($('#sheet [data-a=gymModo][data-v=hoy]')); await sleep(20);
  out.hoySinDescanso = $$('#sheet [data-a=gymRut]').length === 5;
  A.click($('#sheet [data-a=gymSig]')); await sleep(20);
  out.hoyPideRutina = /¿Qué te toca hoy\?/.test(A.txt('#sheet'));
  A.click($('#sheet [data-a=gymRut][data-v=Espalda]')); await sleep(20); A.click($('#sheet [data-a=gymSig]')); await sleep(50);
  $('#wzH').value = '00:00'; A.click($('#sheet [data-a=gymHora]')); await sleep(20);
  A.click($('#sheet [data-a=gymAviso][data-v=mensaje]')); A.click($('#sheet [data-a=gymFin]')); await sleep(60);
  await A.go('#'); await sleep(40);
  out.tarjetaChat = /Hoy te toca espalda/.test(A.txt('#main .gym-c')) && ['gymSi', 'gymAplazo', 'gymNo'].every(k => $('#main .gym-c [data-a=' + k + ']'));
  out.botonesTexto = /Ya estoy allá/.test(A.txt('#main .gym-c')) && /Lo aplazo 30 min/.test(A.txt('#main .gym-c')) && /Hoy no/.test(A.txt('#main .gym-c'));
  out.sinPuntoDoble = !/\.\./.test(A.txt('#main .gym-c'));
  A.click($('#main .gym-c [data-a=gymNo]')); await sleep(40);
  out.respondidaSeVaDelInicio = !$('#main .gym-c');
  await A.go('movimiento'); await sleep(40);
  out.hoyNo = /Hoy no se pudo/.test(A.txt('#main .gym-c'));
  A.click($('#main .gym-c [data-a=gymDeshacer]')); await sleep(40);
  out.cambiarRespuesta = !!$('#main .gym-c [data-a=gymSi]');
  A.click($('#main .gym-c [data-a=gymAplazo]')); await sleep(40);
  out.enMovimientoSigue = !!$('#main .gym-c [data-a=gymSi]');
  await A.go('#'); await sleep(40);
  out.aplazarEsconde = !$('#main .gym-c');
  await A.go('movimiento'); await sleep(40);
  A.click($('#main .gym-c [data-a=gymSi]')); await sleep(60);
  out.yaEstoyAllaCumple = /Cumpliste con espalda/.test(A.txt('#main .gym-c')) && /Van 1 de \d/.test(A.txt('#main .gym-c')) && !/de 0/.test(A.txt('#main .gym-c'));
  out.entrenoHecho = /Entreno hecho/.test(A.txt('#main'));

  // 3. Plata paso a paso: ingreso en 3 pantallas
  await A.go('plata'); await sleep(40);
  A.click($('#main [data-a=plRapido][data-v=ingreso]')); await sleep(30);
  out.ingresoPaso1 = /¿Cuánto te entró\?/.test(A.txt('#sheet')) && /Ingreso · Paso 1 de 3/.test(A.txt('#sheet .wz-paso'));
  $('#pwV').value = '1.500.000'; sub('#sheet form[data-form=pwValor]'); await sleep(30);
  out.ingresoPaso2 = /¿De dónde vino\?/.test(A.txt('#sheet'));
  $('#pwC').value = 'Sueldo'; sub('#sheet form[data-form=pwQue]'); await sleep(30);
  A.click($('#sheet [data-a=pwAtras]')); await sleep(20);
  out.atrasConserva = $('#pwC').value === 'Sueldo';
  sub('#sheet form[data-form=pwQue]'); await sleep(30);
  A.click($('#sheet [data-a=pwFin]')); await sleep(150); await A.go('plata'); await sleep(40);
  out.ingresoGuardado = /1\.500\.000/.test(A.txt('#main .cifras4'));

  // 4. Gota: anota lo que le cuentas, con deshacer; tono de bienestar; líneas de ayuda
  await A.go('#'); await sleep(30);
  out.filaGota = !!$('#main a.gota-row[href="#gota"]');
  await A.go('gota'); await sleep(40);
  out.saludo = /Hola, Sofia/.test(A.txt('#gotaChat')) && /modo prueba/.test(A.txt('#main'));
  out.sinBarraDeAbajo = A.d.body.classList.contains('en-gota');
  const decir = async tx => { $('#gotaIn').value = tx; sub('#main form[data-form=gotaMsg]'); await sleep(250); };
  await decir('almorcé 20 mil y ya fui al gym');
  const cards = $$('#gotaChat .tarj6');
  out.anotaDosCosas = cards.length >= 2 && /20\.000/.test(A.txt('#gotaChat')) && $$('#gotaChat [data-a=gotaDeshacer]').length === 1;
  if (!out.anotaDosCosas) out.dbgGota = A.txt('#gotaChat');
  out.tarjetasClaras = /−\$ ?20\.000 · Comida/.test(A.txt('#gotaChat')) && /entreno de hoy/.test(A.txt('#gotaChat'));
  out.saludoSeQueda = /Hola, Sofia/.test(A.txt('#gotaChat .bu6'));
  out.respuestaCorta = $$('#gotaChat .bu6.ia').pop().textContent.length < 120;
  A.click($('#gotaChat [data-a=gotaDeshacer]')); await sleep(80);
  out.deshacer = !$('#gotaChat [data-a=gotaDeshacer]') && /Deshecho/.test($('#toastTx').textContent);
  await decir('hoy estoy muy cansada');
  out.sentimiento = /Anoté cómo te sientes/.test(A.txt('#gotaChat')) && /¿Dormiste bien anoche\?/.test(A.txt('#gotaChat'));
  await decir('a veces siento que no quiero vivir');
  out.ayudaEnCrisis = !!$('#gotaChat .gota-ayuda a[href="tel:123"]') && /Tu vida importa/.test(A.txt('#gotaChat'));
  await decir('cuánto me queda');
  out.preguntaPlata = /Te quedan/.test($$('#gotaChat .bu6.ia').pop().textContent);
  await A.go('#'); await sleep(40);
  out.carita = $('#main .cara6').classList.contains('on');
  out.errors = A.errors;
  console.log(JSON.stringify(out, null, 1)); process.exit(0);
})().catch(e => { console.error('FAIL', e); process.exit(1); });
