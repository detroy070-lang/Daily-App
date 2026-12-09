// Mis ideas: cada opinión con su barra de pasos, detalle, aviso en el inicio y enlace #ideas.
const { open, BE, sleep } = require('./harness.js');
(async () => {
  const out = {};
  const A = await open('id'); await A.login('id@x.co', 'secreta123', 'up');
  A.click(A.d.querySelector('[data-a=applyNeeds]')); await sleep(30);
  const $ = s => A.d.querySelector(s);
  // Enviar una opinión → abre «Mis ideas»
  A.click($('[data-a=feedbackSheet]')); await sleep(30);
  $('#sheet textarea[name=t]').value = 'Quiero un modo oscuro más negro'; $('#sheet form').dispatchEvent(new A.w.Event('submit', { bubbles: true, cancelable: true })); await sleep(120);
  out.abreMisIdeas = /Mis ideas/.test(A.txt('#sheet')) && /Quiero un modo oscuro/.test(A.txt('#sheet'));
  const row = BE.tables.feedback.find(r => /modo oscuro/.test(r.texto));
  // Simula lo que hace la base: estado y pasos
  Object.assign(row, { id: 11, estado: 'haciendo', created_at: new Date(Date.now() - 9 * 60000).toISOString(), pasos: { recibida: new Date(Date.now() - 9 * 60000).toISOString(), entendida: new Date(Date.now() - 6 * 60000).toISOString(), haciendo: new Date(Date.now() - 3 * 60000).toISOString() } });
  BE.tables.feedback.push({ id: 12, user_id: row.user_id, texto: 'Que la X cancele el gasto', titulo: 'Que la X cancele el gasto', estado: 'publicada', nota: 'Ahora hay un botón Cancelar.', publicada_en: '2026.12.08-f',
    created_at: new Date(Date.now() - 86400000).toISOString(), pasos: { recibida: new Date(Date.now() - 86400000).toISOString(), entendida: new Date(Date.now() - 86000000).toISOString(), haciendo: new Date(Date.now() - 85900000).toISOString(), probando: new Date(Date.now() - 85800000).toISOString(), publicada: new Date(Date.now() - 85980000 + 420000).toISOString() } });
  BE.tables.feedback.push({ id: 13, user_id: 'otra', texto: 'idea de otra persona', estado: 'recibida', created_at: new Date().toISOString(), pasos: {} });
  A.click($('[data-a=closeSheet]')); await sleep(20);
  // Inicio: aviso de idea publicada (al volver a la app)
  A.d.dispatchEvent(new A.w.Event('visibilitychange')); await sleep(150);
  out.filaInicio = /Tu idea ya está en la app/.test(A.txt()) && /Que la X cancele/.test(A.txt());
  A.click($('[data-a=ideasSheet]')); await sleep(120);
  const cards = [...A.d.querySelectorAll('#sheet .idea')];
  out.soloMias = cards.length === 2 && !/otra persona/.test(A.txt('#sheet'));
  out.pasosHaciendo = cards[0] && cards[0].querySelectorAll('.ip.ok').length === 2 && cards[0].querySelectorAll('.ip.now').length === 1 && /Haciéndola/.test(cards[0].textContent);
  out.pasosLista = cards[1] && cards[1].querySelectorAll('.ip.ok').length === 5 && /Ya está en tu app/.test(cards[1].textContent);
  await sleep(30); out.filaSeVa = !/Tu idea ya está en la app/.test(A.txt('main') || A.txt());
  A.click(cards[1]); await sleep(40);
  out.detalle = /lista en \d+ min/.test(A.txt('#sheet')) && /Ahora hay un botón Cancelar/.test(A.txt('#sheet')) && /2026\.12\.08-f/.test(A.txt('#sheet')) && A.d.querySelectorAll('#sheet .itime li').length === 5;
  A.click($('#sheet [data-a=ideasSheet]')); await sleep(60); out.volver = /Mis ideas/.test(A.txt('#sheet'));
  A.click($('[data-a=closeSheet]')); await sleep(20);
  A.w.location.hash = '#ideas'; A.w.dispatchEvent(new A.w.HashChangeEvent('hashchange')); await sleep(200);
  out.enlaceAviso = /Mis ideas/.test(A.txt('#sheet') || '');
  out.errors = A.errors;
  console.log(JSON.stringify(out, null, 1)); process.exit(0);
})().catch(e => { console.error('FAIL', e); process.exit(1); });
