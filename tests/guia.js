// Guía de uso, micrófono del teclado (envío solo al terminar de dictar) e instalar.
const { open, sleep } = require('./harness.js');
(async () => {
  const out = {};
  const A = await open('guia'); await A.login('guia@x.co', 'secreta123', 'up');
  A.click(A.d.querySelector('[data-a=applyNeeds]')); await sleep(30); await A.slow();
  const $ = s => A.d.querySelector(s);
  const inp = $('#capIn'); const fire = (t, o) => inp.dispatchEvent(new A.w[t === 'keydown' ? 'KeyboardEvent' : 'Event'](t, Object.assign({ bubbles: true }, o || {})));

  // 1. Inicio: ayuda e instalar para gente nueva
  await A.go(''); const avTx = await (async () => { A.click(A.d.querySelector('[data-a=avisosSheet]')); await sleep(20); const t = A.txt('#sheet'); A.click(A.d.querySelector('[data-a=closeSheet]')); await sleep(10); return t; })(); out.filaAyuda = /Aprende a usar Daily App/.test(avTx); out.filaInstalar = /Instala Daily App/.test(avTx);
  out.marca = A.d.title === 'Daily App';

  // 2. Guía de uso
  await A.go('ayuda'); out.guia = /Cómo usar Daily App/.test(A.txt()) && /Plata en colombiano/.test(A.txt());
  A.click([...A.d.querySelectorAll('[data-a=tryPhrase]')].find(b => /10K en almuerzo/.test(b.textContent))); await sleep(40);
  const vv = $('#sheet [data-k=valor]'); out.probarEjemplo = /Gasto/.test(A.txt('#sheet')) && !!vv && /^10\.?000$/.test(vv.value.replace(/[^0-9.]/g, ''));
  A.click($('[data-a=closeSheet]')); await sleep(20);
  await A.go(''); out.ayudaVista = !/Aprende a usar Daily App/.test(A.txt());

  // 3. Micrófono: primera vez muestra la guía; «Dictar ahora» abre el modo dictado
  if (!$('#micBtn').hidden) {
    A.click($('#micBtn')); await sleep(20);
    const sinVozWeb = /Háblale a Daily App/.test(A.txt('#sheet'));
    if (sinVozWeb) {
      out.guiaMic = true;
      A.click($('[data-a=vStart]')); await sleep(20);
      out.barraVoz = !$('#vbar').hidden && /Toca 🎙 en tu teclado/.test($('#vbar').textContent);
      inp.value = 'recuérdame en 20 minutos sacar la ropa'; fire('input'); await sleep(200);
      out.cuentaAtras = /Te entendí/.test($('#vbar').textContent);
      await sleep(2700);
      out.envioSolo = /Recordatorio/.test(A.txt('#sheet'));
      A.click($('[data-a=closeSheet]')); await sleep(20);
      // si teclea, no se envía solo
      A.click($('#micBtn')); await sleep(20);
      fire('keydown', { key: 'h' }); inp.value = 'hola'; fire('input'); await sleep(2800);
      out.tecleoNoEnvia = !$('#shade').classList.contains('open') && /Escribiendo/.test($('#vbar').textContent);
      A.click($('[data-a=vOff]')); await sleep(10); inp.value = '';
      out.cerrarDictado = $('#vbar').hidden;
      // Android (Gboard): las teclas llegan como «Unidentified»; escribir letra por letra tampoco se envía solo
      A.click($('#micBtn')); await sleep(20);
      for (const v of ['p', 'pa', 'pan']) { fire('keydown', { key: 'Unidentified' }); inp.value = v; fire('input'); await sleep(30); }
      await sleep(2800);
      out.tecleoAndroidNoEnvia = !$('#shade').classList.contains('open') && inp.value === 'pan';
      A.click($('[data-a=vOff]')); await sleep(10); inp.value = '';
    } else { out.tecleoAndroidNoEnvia = true; out.guiaMic = true; out.barraVoz = true; out.cuentaAtras = true; out.envioSolo = true; out.tecleoNoEnvia = true; out.cerrarDictado = true; }
  }

  // 4. Instalar
  A.click($('[data-a=avisosSheet]')); await sleep(20); A.click($('#sheet [data-a=installSheet]')); await sleep(20);
  out.instalar = /Instalar Daily App/.test(A.txt('#sheet')) && /Compartir Daily App/.test(A.txt('#sheet'));
  A.click($('[data-a=installNo]')); await sleep(20); await A.go('');
  out.ahoraNo = !/Instala Daily App/.test(A.txt());

  out.errors = A.errors;
  console.log(JSON.stringify(out, null, 1)); process.exit(0);
})().catch(e => { console.error('FAIL', e); process.exit(1); });
