// Mis ideas: estados (revisión, consulta, aceptada, construcción, lista, no por ahora), barra continua con sensor, conversación y respuesta.
const { open, BE, sleep } = require('./harness.js');
(async () => {
  const out = {};
  const A = await open('id'); await A.login('id@x.co', 'secreta123', 'up');
  A.click(A.d.querySelector('[data-a=applyNeeds]')); await sleep(30);
  const $ = s => A.d.querySelector(s); const t = m => new Date(Date.now() - m * 60000).toISOString();
  A.click($('[data-a=openSettings]')); await sleep(10); A.click($('#sheet [data-a=feedbackSheet]')); await sleep(30);
  $('#sheet textarea[name=t]').value = 'Quiero un modo oscuro más negro'; $('#sheet form').dispatchEvent(new A.w.Event('submit', { bubbles: true, cancelable: true })); await sleep(120);
  out.abreMisIdeas = /Mis ideas/.test(A.txt('#sheet')) && /Quiero un modo oscuro/.test(A.txt('#sheet'));
  const row = BE.tables.feedback.find(r => /modo oscuro/.test(r.texto)); const uid = row.user_id;
  Object.assign(row, { id: 11, estado: 'haciendo', avance: 60, created_at: t(30), estado_at: t(5), act_at: t(1), pasos: { recibida: t(30), revision: t(25), aceptada: t(20), haciendo: t(5) }, hilo: [] });
  BE.tables.feedback.push({ id: 12, user_id: uid, texto: 'Que la X cancele el gasto', titulo: 'Que la X cancele el gasto', estado: 'publicada', nota: 'Ahora hay un botón Cancelar.', publicada_en: '2026.12.08-f', avance: 100, hilo: [],
    created_at: t(1440), estado_at: t(1433), act_at: t(1433), pasos: { recibida: t(1440), revision: t(1439), aceptada: t(1438), haciendo: t(1437), probando: t(1435), publicada: t(1433) } });
  BE.tables.feedback.push({ id: 14, user_id: uid, texto: 'Conectar con mi banco', titulo: 'Conectar con el banco', estado: 'consulta', avance: 0, created_at: t(60), estado_at: t(10), act_at: t(10), pasos: { recibida: t(60), revision: t(40), consulta: t(10) },
    hilo: [{ de: 'equipo', t: '¿Con qué banco te gustaría conectarla?', at: t(10) }] });
  BE.tables.feedback.push({ id: 15, user_id: uid, texto: 'Que juegue fútbol por mí', estado: 'negada', nota: 'Eso no lo puede hacer una app 😅', avance: 0, hilo: [], created_at: t(2000), estado_at: t(1990), act_at: t(1990), pasos: { recibida: t(2000), revision: t(1995), negada: t(1990) } });
  BE.tables.feedback.push({ id: 13, user_id: 'otra', texto: 'idea de otra persona', estado: 'recibida', created_at: new Date().toISOString(), pasos: {} });
  A.click($('[data-a=closeSheet]')); await sleep(20);
  A.d.dispatchEvent(new A.w.Event('visibilitychange')); await sleep(150);
  A.click($('[data-a=avisosSheet]')); await sleep(30);
  out.filaInicio = /Tenemos una pregunta sobre tu idea|Tu idea ya está en la app/.test(A.txt('#sheet'));
  A.click($('#sheet [data-a=ideasSheet]')); await sleep(150);
  const card = id => [...A.d.querySelectorAll('#sheet .idea')].find(c => c.dataset.v === String(id));
  out.soloMias = A.d.querySelectorAll('#sheet .idea').length === 4 && !/otra persona/.test(A.txt('#sheet'));
  const w = id => parseFloat(card(id).querySelector('.ifill').style.width);
  out.construccionViva = card(11).querySelector('.ibar.viva') && /En proceso ahora/.test(card(11).textContent) && w(11) > 75 && w(11) < 100 && card(11).querySelectorAll('.ip.ok').length === 3;
  out.listaLlena = w(12) === 100 && card(12).querySelectorAll('.ip.ok').length === 5;
  out.consultaEspera = card(14).querySelector('.ibar.wait') && /Esperando tu respuesta/.test(card(14).textContent);
  out.negadaGris = card(15).querySelector('.ibar.neg') && /No por ahora/.test(card(15).textContent);
  // La barra avanza sola dentro del tramo (nunca salta al siguiente punto)
  const antes = w(11); row.avance = 90; row.act_at = new Date().toISOString(); await sleep(9400); out.avanzaSuave = w(11) > antes && w(11) < 100;
  // Responder una consulta desde la app
  A.click(card(14)); await sleep(60);
  out.verPregunta = /¿Con qué banco te gustaría conectarla\?/.test(A.txt('#sheet'));
  const f = $('#sheet form[data-form=ideaResp]'); f.querySelector('textarea').value = 'Con Bancolombia'; f.dispatchEvent(new A.w.Event('submit', { bubbles: true, cancelable: true })); await sleep(150);
  const r14 = BE.tables.feedback.find(r => r.id === 14);
  out.respuestaGuardada = r14.estado === 'revision' && r14.hilo.length === 2 && /Con Bancolombia/.test(A.txt('#sheet')) && !$('#sheet form[data-form=ideaResp]');
  A.click($('#sheet [data-a=ideasSheet]')); await sleep(80);
  A.click(card(12)); await sleep(40);
  out.detalleLista = /lista en 7 min/.test(A.txt('#sheet')) && /Ahora hay un botón Cancelar/.test(A.txt('#sheet')) && /2026\.12\.08-f/.test(A.txt('#sheet')) && A.d.querySelectorAll('#sheet .itime li').length === 6;
  A.click($('[data-a=closeSheet]')); await sleep(20);
  A.w.location.hash = '#ideas'; A.w.dispatchEvent(new A.w.HashChangeEvent('hashchange')); await sleep(200);
  out.enlaceAviso = /Mis ideas/.test(A.txt('#sheet') || '');
  out.errors = A.errors;
  console.log(JSON.stringify(out, null, 1)); process.exit(0);
})().catch(e => { console.error('FAIL', e); process.exit(1); });
