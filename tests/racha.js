// Racha 🔥: fueguito en el inicio, celebración diaria, protectores, racha rota/congelada, medallas y hoja.
const { open, BE, sleep } = require('./harness.js');
const ymd = d => { const z = new Date(d); return z.getFullYear() + '-' + String(z.getMonth() + 1).padStart(2, '0') + '-' + String(z.getDate()).padStart(2, '0'); };
const ago = n => ymd(Date.now() - n * 864e5);
const doc = uid => BE.tables.items.find(r => r.user_id === uid && r.col === 'doc' && r.id === 'app');
const logDoc = uid => BE.tables.items.find(r => r.user_id === uid && r.col === 'doc' && r.id === 'log');
async function nuevo(name) { const A = await open(name); await A.login(name + '@x.co', 'secreta123', 'up'); A.click(A.d.querySelector('[data-a=toggleNeed][data-v=plata]')); A.click(A.d.querySelector('[data-a=applyNeeds]')); await sleep(40); return A; }
const reabrir = (name) => open(name, { user: { id: 'uid_' + name, email: name + '@x.co' } });
(async () => {
  const out = {};
  // 1. Persona nueva: al usar la app se enciende la racha y sale la bienvenida
  const A = await nuevo('rac'); await sleep(1500);
  const cel = () => A.d.querySelector('#celebra');
  if (cel() && /on/.test(cel().className)) A.click(A.d.querySelector('#celebra [data-a=celebraOk]')); await sleep(300);
  await A.say('gasté 10 mil en almuerzo'); await sleep(900);
  out.chip = !!A.d.querySelector('#rachaChip.r-encendida');
  out.chipSinNumeroDia1 = !A.d.querySelector('#rachaChip b');
  const ra = doc('uid_rac').data.racha;
  out.guardada = !!ra && ra.dias[ymd(Date.now())] === 1 && !!ra.med.primer;
  // 2. Seis días antes + hoy = día 7: celebración, protector y medallas
  const d = doc('uid_rac').data; d.racha = { dias: { [ago(6)]: 1, [ago(5)]: 1, [ago(4)]: 1, [ago(3)]: 1, [ago(2)]: 1, [ago(1)]: 1 }, prot: 0, record: 6, rotas: [], med: { primer: ago(6) }, visto: { dia: ago(1) } };
  const B = await reabrir('rac'); await sleep(1600);
  const cb = B.d.querySelector('#celebra');
  out.celebraDia7 = !!cb && /k-dia/.test(cb.className) && /¡Día 7!/.test(cb.textContent) && /protector/.test(cb.textContent);
  const kinds = []; for (let i = 0; i < 6; i++) { const c = B.d.querySelector('#celebra'); if (!c || !/on/.test(c.className)) break; kinds.push((c.className.match(/k-(\w+)/) || [])[1] + ':' + (c.querySelector('h2') || {}).textContent); B.click(c.querySelector('[data-a=celebraOk]')); await sleep(350); }
  out.secuencia = kinds;
  out.protGanado = kinds.some(k => /^prot/.test(k)) && doc('uid_rac').data.racha.prot === 1;
  out.medallaSemana = kinds.some(k => /Semana en llamas/.test(k));
  out.chipNumero = (B.d.querySelector('#rachaChip b') || {}).textContent === '7';
  // Hoja de racha
  B.click(B.d.querySelector('#rachaChip')); await sleep(60);
  const sh = B.txt('#sheet');
  out.hoja = /¡7 días seguidos!/.test(sh) && /Récord/.test(sh) && /Medallas/.test(sh) && B.d.querySelectorAll('#sheet .rd').length === 7 && B.d.querySelectorAll('#sheet .medal.on').length >= 3;
  out.proximaMedalla = /Próxima medalla: Imparable/.test(sh);
  // 3. Racha rota (sin protector, ayer y antier sin usar)
  const C = await nuevo('rot'); await sleep(1500);
  const dc = doc('uid_rot').data; dc.racha = { dias: { [ago(5)]: 1, [ago(4)]: 1, [ago(3)]: 1 }, prot: 0, record: 3, rotas: [], med: {}, visto: {} };
  logDoc('uid_rot') && (logDoc('uid_rot').data.items = []);
  const C2 = await reabrir('rot'); await sleep(1600);
  const cr = C2.d.querySelector('#celebra');
  out.rota = !!cr && /k-rota/.test(cr.className) && /Se rompió tu racha de 3 días/.test(cr.textContent);
  out.chipRota = !!C2.d.querySelector('#rachaChip.r-rota');
  // 4. Congelada (protector usado ayer)
  const D = await nuevo('hie'); await sleep(1500);
  const dh = doc('uid_hie').data; dh.racha = { dias: { [ago(3)]: 1, [ago(2)]: 1 }, prot: 1, record: 2, rotas: [], med: {}, visto: {} };
  logDoc('uid_hie') && (logDoc('uid_hie').data.items = []);
  const D2 = await reabrir('hie'); await sleep(1600);
  const ch = D2.d.querySelector('#celebra');
  out.hielo = !!ch && /k-hielo/.test(ch.className) && /protector salvó/.test(ch.textContent);
  out.chipCongelada = !!D2.d.querySelector('#rachaChip.r-congelada');
  out.protUsado = doc('uid_hie').data.racha.prot === 0 && doc('uid_hie').data.racha.dias[ago(1)] === 'f';
  out.errors = [].concat(A.errors, B.errors, C2.errors, D2.errors);
  console.log(JSON.stringify(out, null, 1)); process.exit(0);
})().catch(e => { console.log('FAIL', e.stack); process.exit(1); });
