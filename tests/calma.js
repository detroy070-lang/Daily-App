// Diseño calmado: al entrar sale la gota con una frase y pasa sola al inicio;
// el inicio tiene Inspiración, Hábitos de un toque y espacios llenos de líquido.
const { open, sleep } = require('./harness.js');
(async () => {
  const out = {};
  const A = await open('calma'); const $ = s => A.d.querySelector(s);
  out.sinEntradaAntesDeEntrar = !$('#entrada');
  await A.login('calma@x.co', 'secreta123', 'up');
  out.entradaAlEntrar = !!$('#entrada');
  for (const k of ['plata', 'movimiento', 'aprender', 'vehiculo']) A.click($('[data-a=toggleNeed][data-v=' + k + ']'));
  A.click($('[data-a=applyNeeds]')); await sleep(30);
  out.fraseDelBanco = !!$('#entrada .e-frase') && A.w.DA_FRASES.includes($('#entrada .e-frase').textContent);
  await sleep(2700); out.fraseVisibleDespues = $('#entrada') && $('#entrada').classList.contains('con-frase');
  await sleep(3500); out.pasaSolaAlInicio = !$('#entrada');
  await A.go('#'); await sleep(30);
  out.inspiracion = !!$('.wids button.wid[data-a=openMsg]');
  out.cuatroHabitos = A.d.querySelectorAll('.wids .tg').length === 4;
  A.click($('.tg[data-v=leer]')); await sleep(40);
  out.leerConUnToque = $('.tg[data-v=leer]').getAttribute('aria-pressed') === 'true' && /1 de 4/.test(A.txt('.wids'));
  A.click($('.tg[data-a=addAgua]')); await sleep(40);
  out.aguaSumaUnVaso = /Agua 1\//.test(A.txt('.wids'));
  out.espaciosConLiquido = A.d.querySelectorAll('.tile.liq .lq').length > 0;
  const prev = A.w.document.getElementById('entrada'); out.noRepiteAlMismoAbrir = !prev;
  // Bolsa sin repetir: dos frases seguidas no son la misma
  const bolsa = JSON.parse(A.w.localStorage.getItem('da-frases-bolsa')); out.bolsaGuardada = bolsa && bolsa.n === A.w.DA_FRASES.length && bolsa.o.length === bolsa.n - 1;
  out.errors = A.errors;
  console.log(JSON.stringify(out, null, 1)); process.exit(0);
})();
