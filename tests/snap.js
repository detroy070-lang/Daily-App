// Foto del diseño (no es prueba): arma datos de ejemplo y guarda el HTML de Inicio y Plata
// para mirarlo en un navegador real. Uso: node snap.js /ruta/salida.json
const { open, sleep } = require('./harness.js');
(async () => {
  const A = await open('foto'); const $ = s => A.d.querySelector(s);
  await A.login('daniel@x.co', 'secreta123', 'up');
  for (const k of ['plata', 'movimiento', 'emociones', 'aprender']) { const b = $('#sheet [data-a=toggleNeed][data-v=' + k + ']'); if (b) A.click(b); }
  A.click($('#sheet [data-a=applyNeeds]')); await sleep(40);
  const save = async () => { const b = $('[data-a=savePend]'); if (b) A.click(b); await sleep(80); };
  for (const t of ['tengo 1.200.000 en Nequi', 'almuerzo 18 mil', 'gasolina de la moto 25 mil', 'me pagaron 450 mil del diseño', 'mercado 86 mil']) { await A.say(t); await save(); }
  await A.go('#'); await sleep(40);
  A.click($('#main [data-a=planSheet]')); await sleep(20);
  const f = $('#sheet form[data-form=planDia]');
  f.querySelector('[name=tx0]').value = 'Enviar la cotización'; f.querySelector('[name=cu0]').value = 'En la mañana';
  f.querySelector('[name=tx1]').value = 'Gimnasio: pierna'; f.querySelector('[name=ho1]').value = '18:00';
  f.querySelector('[name=tx2]').value = 'Leer 10 páginas'; f.querySelector('[name=cu2]').value = 'En la noche';
  f.dispatchEvent(new A.w.Event('submit', { bubbles: true, cancelable: true })); await sleep(60);
  const cb = $('#main .plan input[type=checkbox]'); cb.checked = true; cb.dispatchEvent(new A.w.Event('change', { bubbles: true })); await sleep(60);
  A.click($('#main .gota-b[data-a=addAgua]')); A.click($('#main .gota-b[data-a=addAgua]')); A.click($('#main .gota-b[data-a=addAgua]')); A.click($('#main .gota-b[data-v=medita]')); await sleep(60);
  A.click($('#main [data-a=closeSheet]') || A.d.body); await sleep(1200);
  const pick = () => ({ main: $('#main').innerHTML, html: A.d.documentElement.getAttribute('class') || '', data: Object.assign({}, A.d.documentElement.dataset), orbs: $('#orbs').innerHTML, cap: $('.cap').outerHTML });
  const inicio = pick();
  A.click($('#main [data-a=animoHoy][data-v=bien]')); await sleep(60); const inicio2 = pick();
  await A.go('plata'); await sleep(80); const plata = pick();
  require('fs').writeFileSync(process.argv[2], JSON.stringify({ inicio, inicio2, plata }));
  console.log('ok', A.errors.length); process.exit(0);
})().catch(e => { console.error('FAIL', e); process.exit(1); });
