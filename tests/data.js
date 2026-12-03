const { open, BE, sleep } = require('./harness.js');
(async () => {
  const out = {};
  const A = await open('daniel'); await A.login('daniel@x.co', 'secreta123', 'up');
  A.click(A.d.querySelector('[data-a=applyNeeds]')); await sleep(30); await A.slow();
  const sess = { user: { id: 'uid_daniel', email: 'daniel@x.co' } };
  const P1 = await open('daniel', sess), P2 = await open('daniel', sess); await sleep(300);
  await P1.say('gasté 12 mil en empanadas'); P1.click(P1.d.querySelector('[data-a=savePend]')); await sleep(100);
  await P2.go('plata'); out.otroTelefonoVe = /Empanadas/.test(P2.txt());
  // sin señal
  BE.offline = true;
  await P1.say('gasté 7 mil en tinto'); P1.click(P1.d.querySelector('[data-a=savePend]')); await sleep(100);
  await P1.go('plata'); out.sinSenalSeVeLocal = /Tinto/.test(P1.txt());
  out.sinSenalEnServidor = BE.tables.items.some(r => r.col === 'movs' && /Tinto/.test(r.data.concepto));
  await P1.go('datos'); out.pendientesVisibles = P1.txt().match(/\d+ cambios esperando conexión/)?.[0];
  BE.offline = false; P1.w.dispatchEvent(new P1.w.Event('online')); await sleep(300);
  out.alVolverSube = BE.tables.items.some(r => r.col === 'movs' && /Tinto/.test(r.data.concepto));
  // recargar (cerrar y abrir) conserva todo
  const P3 = await open('daniel', sess); await sleep(300); await P3.go('plata');
  out.recargaConserva = /Tinto/.test(P3.txt()) && /Empanadas/.test(P3.txt());
  // editar en un teléfono, borrar en otro
  const b = [...P3.d.querySelectorAll('[data-a=edit][data-v=mov]')].find(x => /Tinto/.test(x.textContent)); P3.click(b); await sleep(10);
  const v = P3.d.querySelector('[data-f=ed][data-k=valor]'); v.value = '8000'; v.dispatchEvent(new P3.w.Event('input', { bubbles: true })); P3.click(P3.d.querySelector('[data-a=saveEdit]')); await sleep(100);
  out.editaEnServidor = BE.tables.items.find(r => r.col === 'movs' && /Tinto/.test(r.data.concepto))?.data.valor;
  await P2.go('agenda'); await P2.go('plata'); out.otroVeEdicion = /8\.000/.test(P2.txt());
  const b2 = [...P2.d.querySelectorAll('[data-a=edit][data-v=mov]')].find(x => /Tinto/.test(x.textContent)); P2.click(b2); await sleep(10); P2.click(P2.d.querySelector('[data-a=delEdit]')); await sleep(100);
  out.borraEnServidor = !BE.tables.items.some(r => r.col === 'movs' && /Tinto/.test(r.data.concepto));
  P2.click(P2.d.querySelector('#toastBtn')); await sleep(100); out.deshacerRestaura = BE.tables.items.some(r => r.col === 'movs' && /Tinto/.test(r.data.concepto));
  // historial
  await P2.go('datos'); out.historial = P2.txt().match(/Historial.{0,160}/)?.[0];
  // respaldo e importar
  out.errors = [A, P1, P2, P3].map(x => x.errors);
  console.log(JSON.stringify(out, null, 1)); process.exit(0);
})().catch(e => { console.error('FAIL', e); process.exit(1); });
