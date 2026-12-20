// Ronda 3: paneles para gente sin ganas de anotar. Configurar una vez y luego solo marcar.
// Elegir paneles (recomendados con estrella), Emociones con emojis, Salud con pastillas y rutina de deporte, y la voz.
const { open, sleep } = require('./harness.js');
(async () => {
  const out = {};
  const A = await open('paneles'); const $ = s => A.d.querySelector(s), $$ = s => [...A.d.querySelectorAll(s)];
  await A.login('paneles@x.co', 'secreta123', 'up');
  // 1. Elegir paneles: Economía, Salud y Emociones con estrella, sin venir marcados
  const ops = $$('#sheet .panel-op');
  out.hojaPaneles = /Elige tus paneles/.test(A.txt('#sheet')) && ops.length >= 6;
  out.estrellasEnRecomendados = ['plata', 'salud', 'emociones'].every(k => { const b = $('#sheet .panel-op[data-v=' + k + ']'); return b && b.querySelector('.rec-star'); }) && $$('#sheet .rec-star').length === 3;
  out.recomendadosPrimero = ops.slice(0, 3).map(b => b.dataset.v).sort().join() === 'emociones,plata,salud';
  out.nadaMarcadoAlEmpezar = ops.every(b => b.getAttribute('aria-pressed') === 'false') && $('#sheet [data-a=applyNeeds]').disabled;
  for (const k of ['plata', 'salud', 'emociones']) A.click($('#sheet [data-a=toggleNeed][data-v=' + k + ']'));
  out.botonCuenta = /Crear mis 3 paneles/.test(A.txt('#sheet'));
  A.click($('#sheet [data-a=applyNeeds]')); await sleep(5600); await A.go('#'); await sleep(40);
  const href = name => { const t = $$('#main a.tile').find(x => new RegExp(name).test(x.textContent)); return t ? t.getAttribute('href') : null; };
  const hEmo = href('Emociones'), hSal = href('Salud');
  out.panelesCreados = !!hEmo && !!hSal && !!href('Plata');

  // 2. Emociones: un toque guarda el ánimo de hoy
  out.avisoAnimo = /¿Cómo empiezas el día\?/.test(A.txt('#main .animo-l'));
  await A.go(hEmo); await sleep(30);
  out.sieteEmojis = $$('#main .emo').length === 7;
  A.click($('#main .emo[data-v=feliz]')); await sleep(40);
  out.emojiGuarda = $('#main .emo[data-v=feliz]').getAttribute('aria-pressed') === 'true' && /Feliz/.test(A.txt('#toast') || A.txt('body'));
  await A.say('me siento cansada'); await A.go(hEmo); await sleep(30);
  out.vozCambiaAnimo = $('#main .emo[data-v=cansado]').getAttribute('aria-pressed') === 'true' && $('#main .emo[data-v=feliz]').getAttribute('aria-pressed') === 'false';
  await A.go('#'); await sleep(30);
  out.tileMuestraAnimo = /Cansad/.test($$('#main a.tile').find(x => /Emociones/.test(x.textContent)).textContent);

  // 3. Salud: pestañas Salud y Deporte; pastilla una vez, marcar cada día
  await A.go(hSal); await sleep(30);
  out.pestanas = $$('#main .tabs.grandes [data-a=spTab]').map(b => b.textContent.trim()).join() === 'Salud,Deporte';
  const f = $('#main form[data-form=recMed]');
  f.querySelector('[name=t]').value = 'Vitamina D'; f.querySelector('[name=h1]').value = '00:01';
  f.dispatchEvent(new A.w.Event('submit', { bubbles: true, cancelable: true })); await sleep(60);
  out.pastillaAgregada = $$('#main .toma').length === 1 && /Vitamina D/.test(A.txt('#main'));
  await A.go('#'); await sleep(30);
  out.avisoPastilla = /¿Ya te tomaste Vitamina D/.test(await (async () => { A.click(A.d.querySelector('[data-a=avisosSheet]')); await sleep(20); const t = A.txt('#sheet'); A.click(A.d.querySelector('[data-a=closeSheet]')); await sleep(10); return t; })());
  await A.go(hSal); await sleep(30);
  A.click($('#main .toma')); await sleep(40);
  out.pastillaMarcada = $('#main .toma').getAttribute('aria-pressed') === 'true' && /1 de 1/.test(A.txt('#main'));
  await A.go('#'); await sleep(30);
  out.avisoPastillaSeVa = !/¿Ya te tomaste Vitamina D/.test(A.txt('#main'));

  // 4. Deporte: configurar una vez (deporte, días, rutina, copiar) y luego solo «sí, cumplí»
  await A.go(hSal); await sleep(30);
  A.click($('#main [data-a=spTab][data-v=deporte]')); await sleep(30);
  out.tarjetaConfigurar = !!$('#main [data-a=rutinaSheet]');
  A.click($('#main [data-a=rutinaSheet]')); await sleep(30);
  out.hojaRutina = /¿Qué haces\?/.test(A.txt('#sheet')) && $('#sheet [data-a=rutGuardar]').disabled;
  A.click($('#sheet [data-a=rutDep][data-v=Gimnasio]')); await sleep(20);
  const hoy = new Date().getDay(), otro = (hoy + 2) % 7;
  A.click($('#sheet [data-a=rutDiaTog][data-v="' + hoy + '"]')); await sleep(20);
  A.click($('#sheet [data-a=rutDiaTog][data-v="' + otro + '"]')); await sleep(20);
  out.cuentaDias = /2 días a la semana/.test(A.txt('#sheet'));
  const sel = $('#sheet select[data-f=rutDia][data-v="' + hoy + '"]');
  sel.value = 'Espalda'; sel.dispatchEvent(new A.w.Event('change', { bubbles: true })); await sleep(20);
  A.click($('#sheet [data-a=rutCopiar][data-v="' + hoy + '"]')); await sleep(20);
  out.copiarALosVacios = $('#sheet select[data-f=rutDia][data-v="' + otro + '"]').value === 'Espalda';
  out.guardarListo = !$('#sheet [data-a=rutGuardar]').disabled;
  A.click($('#sheet [data-a=rutGuardar]')); await sleep(60);
  out.preguntaDeHoy = /¿Cumpliste con entrenar espalda hoy\?/.test(A.txt('#main'));
  out.semanaVisible = $$('#main .semana > *').length === 7;
  await A.go('#'); await sleep(30);
  out.avisoRutinaEnInicio = /¿Cumpliste con entrenar espalda hoy\?/.test(await (async () => { A.click(A.d.querySelector('[data-a=avisosSheet]')); await sleep(20); const t = A.txt('#sheet'); A.click(A.d.querySelector('[data-a=closeSheet]')); await sleep(10); return t; })());
  await A.say('entrené'); await A.go('#'); await sleep(40);
  out.vozMarcaEntreno = !/¿Cumpliste con entrenar espalda hoy\?/.test(await (async () => { A.click(A.d.querySelector('[data-a=avisosSheet]')); await sleep(20); const t = A.txt('#sheet'); A.click(A.d.querySelector('[data-a=closeSheet]')); await sleep(10); return t; })());
  const t = $$('#main a.tile').find(x => /Salud/.test(x.textContent));
  out.liquidoSube = !!t && parseFloat((t.querySelector('.lq') || { style: {} }).style.height || '0') > 0;
  await A.go(hSal); await sleep(30); A.click($('#main [data-a=spTab][data-v=deporte]')); await sleep(30);
  out.deshacer = !!$('#main [data-a=rutDeshacer]');
  A.click($('#main [data-a=rutDeshacer]')); await sleep(30);
  A.click($('#main [data-a=rutSi]')); await sleep(40);
  out.siConUnToque = !!$('#main [data-a=rutDeshacer]') && $$('#main .semana .ok').length === 1;

  out.errors = A.errors;
  console.log(JSON.stringify(out));
  process.exit(0);
})().catch(e => { console.log(JSON.stringify({ crash: String(e.stack || e), errors: [] })); process.exit(0); });
