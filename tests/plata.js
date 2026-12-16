// Flujo de plata: gasto del momento, pago agendado y deuda (con abonos).
const { open, BE, sleep } = require('./harness.js');
(async () => {
  const out = {};
  const A = await open('plata'); await A.login('plata@x.co', 'secreta123', 'up');
  A.click(A.d.querySelector('[data-a=applyNeeds]')); await sleep(30); await A.slow();
  const $ = s => A.d.querySelector(s), $$ = s => [...A.d.querySelectorAll(s)];
  const save = async () => { A.click($('[data-a=savePend]')); await sleep(80); };
  const doc = () => (BE.tables.items.find(r => r.col === 'doc' && r.id === 'app' && r.user_id === 'uid_plata') || {}).data || {};
  const movs = () => BE.tables.items.filter(r => r.col === 'movs' && r.user_id === 'uid_plata').map(r => r.data);
  const submit = async (form) => { form.dispatchEvent(new A.w.Event('submit', { bubbles: true, cancelable: true })); await sleep(80); };

  // 1. Gasto del momento con jerga
  await A.say('10K en almuerzo'); out.confirmaGasto = /Gasto/.test(A.txt('#sheet') || ''); await save();
  out.gastoGuardado = movs().some(m => m.valor === 10000 && m.tipo === 'Gasto');

  // 2. Pago agendado cada mes
  await A.say('tengo que pagar el arriendo 900 mil el 5 cada mes'); out.tarjetaPago = /Cada mes/.test(A.txt('#sheet') || ''); await save();
  await sleep(700); out.fijoGuardado = (doc().fijos || []).some(f => f.nombre === 'Arriendo' && f.valor === 900000 && f.dia === 5);
  await A.go('porpagar'); out.porPagarMuestra = /Por pagar.*Arriendo/.test(A.txt());

  // 3. Pagar desde «Por pagar» crea el gasto y lo quita de la lista
  const b = $$('[data-a=payNow]').find(x => /Pagué/.test(x.textContent)); A.click(b); await sleep(80);
  out.pagoCreaGasto = movs().some(m => m.concepto === 'Arriendo' && m.valor === 900000);
  out.pagoSaleDeLista = !$$('#main [data-a=payNow]').some(x => /Arriendo/.test(x.closest('.row').textContent));
  A.click($('#toastBtn')); await sleep(80); out.deshacerPago = !movs().some(m => m.concepto === 'Arriendo');

  // 4. Deuda: le debo a mamá
  await A.say('le debo 200 mil a mi mamá, se lo pago el 30'); out.tarjetaDeuda = /Yo debo/.test(A.txt('#sheet') || ''); await save();
  await sleep(700); const d0 = (doc().deudas || [])[0] || {}; out.deudaGuardada = d0.dir === 'debo' && d0.total === 200000 && d0.quien === 'Mamá';
  await A.go('deudas'); out.deudaVisible = /Deudas.*Mamá.*Faltan \$\s?200\.000/.test(A.txt());

  // 5. Abonar con el botón
  A.click($('[data-a=abonoAsk]')); await sleep(20); const f = $('form[data-form=abono]'); f.querySelector('[name=valor]').value = '50000'; await submit(f);
  out.abonoBaja = /Faltan \$\s?150\.000/.test(A.txt()); if (!out.abonoBaja) out.dbg1 = A.txt().slice(A.txt().indexOf('Deudas'), A.txt().indexOf('Deudas') + 200) + ' | toast: ' + A.d.querySelector('#toastTx').textContent;
  out.abonoEsGasto = movs().some(m => /Abono a Mamá/.test(m.concepto) && m.cat === 'Deudas' && m.valor === 50000);

  // 6. Abonar dictando
  await A.say('le aboné 50 mil a mi mamá'); out.ofreceAbono = !!$('[data-k=abonoOn]'); await save();
  out.abonoDictado = /Faltan \$\s?100\.000/.test(A.txt());

  // 7. Borrar el gasto del abono devuelve el saldo
  await A.go('datos'); const e = $$('[data-a=edit][data-v=mov]').find(x => /Abono a Mamá/.test(x.textContent)); A.click(e); await sleep(10); A.click($('[data-a=delEdit]')); await sleep(80);
  await A.go('plata'); out.borrarAbonoDevuelve = /Faltan \$\s?150\.000/.test(A.txt());

  // 8. Cambiar el tipo en la confirmación (gasto → pago → deuda)
  await A.say('pagué 85 mil de internet');
  A.click($('[data-a=cfKind][data-v=pago]')); await sleep(10); out.cambiaAPago = /Cada mes/.test(A.txt('#sheet'));
  A.click($('[data-a=cfKind][data-v=deuda]')); await sleep(10); out.cambiaADeuda = /Yo debo/.test(A.txt('#sheet'));
  A.click($('[data-a=closeSheet]')); await sleep(10);

  // 9. Me deben
  await A.say('Juan me debe 30 lucas'); await save(); await A.go('plata'); out.meDeben = /Me deben\s?\$\s?30\.000/.test(A.txt()); if (!out.meDeben) out.plataTxt = A.txt().slice(A.txt().indexOf('Deudas'), A.txt().indexOf('Deudas') + 300);

  // 10. Formularios manuales
  await A.go('porpagar'); const fp = $('form[data-form=pagoNew]'); fp.querySelector('[name=nombre]').value = 'Celular'; fp.querySelector('[name=valor]').value = '60000'; fp.querySelector('[name=fecha]').value = '2026-12-20'; await submit(fp);
  await sleep(700); out.formPago = (doc().pagos || []).some(p => p.nombre === 'Celular' && p.valor === 60000);
  await A.go('deudas'); const fd = $('form[data-form=deudaNew]'); fd.querySelector('[name=quien]').value = 'Banco'; fd.querySelector('[name=valor]').value = '1000000'; await submit(fd);
  await sleep(700); out.formDeuda = (doc().deudas || []).some(d => d.quien === 'Banco' && d.total === 1000000);

  out.errors = A.errors;
  console.log(JSON.stringify(out, null, 1)); process.exit(0);
})().catch(e => { console.error('FAIL', e); process.exit(1); });
