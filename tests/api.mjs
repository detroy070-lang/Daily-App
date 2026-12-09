// Prueba la API de Siri/Atajos/calendario (api/_lib/core.mjs) con una base de datos de mentiras en memoria
// que imita las funciones api_load / api_write / api_internal de Supabase. Imprime JSON con los chequeos.
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
const root = new URL('..', import.meta.url).pathname;
// logic.mjs generado debe estar al día con logic.js
const gen = readFileSync(root + 'api/_lib/logic.mjs', 'utf8');
const fresh = gen.includes(readFileSync(root + 'logic.js', 'utf8'));
const { handle, setRpc } = await import(root + 'api/_lib/core.mjs');

const sha = (s) => createHash('sha256').update(s).digest('hex');
const U = '11111111-1111-1111-1111-111111111111', KEY = 'da_' + 'A'.repeat(32), CAL = 'dc_' + 'B'.repeat(24), SECRET = 'cron-secreto';
const keys = { [sha(KEY)]: { user_id: U, tz: 'America/Bogota', scope: 'all' }, [sha(CAL)]: { user_id: U, tz: 'America/Bogota', scope: 'read' } };
const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Bogota' }).format(new Date());
const items = new Map(); const shared = new Map(); let couple = true;
const it = (col, id) => items.get(col + '/' + id);
items.set('doc/app', { ingresoMensual: 3000000, plan: { fijos: 50, libre: 30, ahorro: 20 }, tasks: [{ id: 't0', texto: 'Llevar el carro', fecha: today, hora: '16:00', hecho: false }], pagos: [{ id: 'p0', nombre: 'Arriendo', valor: 1200000, fecha: today, hecho: false }], fijos: [], deudas: [] });
const data = (since, rems, plans) => ({ app: it('doc', 'app') || {}, movs: since ? [...items].filter(([k, v]) => k.startsWith('movs/') && v.fecha >= since).map(([, v]) => v) : [],
  rems: rems ? [...items].filter(([k]) => k.startsWith('rem/')).map(([k, v]) => ({ ...v, id: k.slice(4) })) : [], plans: plans && couple ? [...shared.values()].filter((x) => x.kind === 'plan') : [], couple });
const who = (k) => keys[sha(k || '')] || null;
setRpc(async (fn, a) => {
  if (fn === 'api_load') { const w = who(a.p_key); if (!w) return { error: 'key' }; return { ...w, ...data(a.p_since, a.p_rems, a.p_plans) }; }
  if (fn === 'api_internal') { if (a.p_secret !== SECRET) return { error: 'forbidden' }; return data(a.p_since, true, true); }
  if (fn === 'api_write') { const w = who(a.p_key); if (!w) return { error: 'key' }; if (w.scope !== 'all') return { error: 'scope' };
    for (const r of a.p_rows) { if (!['movs', 'rem'].includes(r.col)) return { error: 'row' }; items.set(r.col + '/' + r.id, r.data); }
    if (couple) for (const s of a.p_shared) shared.set(s.id, { ...s.data, by: w.user_id });
    const doc = it('doc', 'app'); for (const op of a.p_ops) { if (op.push) doc[op.push] = (doc[op.push] || []).concat([op.item]); else if (op.abono) { const d = (doc.deudas || []).find(z => z.id === op.abono); if (d) d.abonos = (d.abonos || []).concat([op.item]); } else if (op.racha) doc.racha = op.racha; else if (op.saldo) doc.saldo = op.saldo; else doc.habits = { ...(doc.habits || {}), [op.habit]: { ...((doc.habits || {})[op.habit] || {}), ...op.val } }; }
    const lg = it('doc', 'log') || { items: [] }; lg.items = a.p_log.concat(lg.items); items.set('doc/log', lg); return { ok: true }; }
  throw new Error('rpc ' + fn);
});
const call = (route, { method = 'GET', query = {}, headers = {}, body } = {}) => new Promise((ok) => {
  const res = { h: {}, code: 200, setHeader(k, v) { this.h[k.toLowerCase()] = v; }, status(c) { this.code = c; return this; }, send(t) { ok({ status: this.code, type: this.h['content-type'] || '', text: String(t) }); }, end() { ok({ status: this.code, text: '' }); } };
  handle(route, { method, query, headers, body }, res);
});
const say = (t, k = KEY) => call('anotar', { method: 'POST', headers: { authorization: 'Bearer ' + k }, body: { texto: t } });
const out = { errors: [] }; const chk = (k, v) => { out[k] = !!v; };
try {
  chk('logicAlDia', fresh);
  const g = await say('gasté 20 mil en almuerzo');
  chk('rachaEncendida', /🔥 ¡Racha encendida!/.test(g.text) && it('doc', 'app').racha && it('doc', 'app').racha.dias[today] === 1);
  chk('gasto', g.status === 200 && /Gasto \$\s20\.000 · Almuerzo · Comida/.test(g.text) && [...items.keys()].some((k) => k.startsWith('movs/')));
  const r = await say('recuérdame en 10 minutos sacar la ropa');
  const rem = [...items].find(([k]) => k.startsWith('rem/'));
  chk('recordatorio', /Te recuerdo «Sacar la ropa» hoy/.test(r.text) && rem && Math.abs(rem[1].at - (Date.now() + 600000)) < 5000);
  const r2 = await say('recuérdame mañana a las 3 pm llamar a mamá');
  const rem2 = [...items].filter(([k]) => k.startsWith('rem/')).map(([, v]) => v).find((v) => v.texto === 'Llamar a mamá');
  chk('recordatorioHoraColombia', rem2 && new Date(rem2.at).getUTCHours() === 20 && /mañana a las 3:00 p\. m\./.test(r2.text));
  chk('pago', /Por pagar: Internet \$\s90\.000/.test((await say('pagar internet el 10 por 90 mil')).text) && it('doc', 'app').pagos.length === 2);
  chk('deuda', /Le debes a Juan/.test((await say('le debo 50 mil a juan')).text) && it('doc', 'app').deudas.length === 1);
  await say('tomé 3 vasos de agua'); const h2 = await say('tomé 2 vasos de agua');
  chk('aguaSuma', /5 vasos/.test(h2.text) && it('doc', 'app').habits[today].agua === 5);
  const ab = await say('le aboné 20 mil a juan');
  const dj = it('doc', 'app').deudas[0];
  chk('abonoDeuda', /Abono a Juan/.test(ab.text) && /quedan \$\s30\.000/.test(ab.text) && dj.abonos.length === 1 && dj.abonos[0].valor === 20000);
  chk('palo200', /Ingreso \$\s1\.200\.000/.test((await say('me pagaron la quincena 1 palo 200')).text));
  chk('sinCategoria', /Quedó sin categoría/.test((await say('gasté 7 mil')).text) && !/sin categoría/.test((await say('gasté 4 mil en un tinto')).text));
  chk('tarea', /Tarea: Comprar leche/.test((await say('comprar leche')).text));
  chk('planPareja', /Plan de los dos: cine/.test((await say('plan con mi amor el sábado cine')).text) && [...shared.values()].some((x) => x.kind === 'plan' && x.by === U));
  chk('dosCosas', /Movimiento: 8000 pasos\. Gasto \$\s5\.000 · Tinto/.test((await say('caminé 8000 pasos y gasté 5 mil en tinto')).text));
  chk('sinDoblePunto', !/\.\./.test(r2.text));
  chk('preguntaMes', /^Este mes gastaste \$\s56\.000 \(5 movimientos\)/.test((await say('¿cuánto gasté este mes?')).text));
  chk('preguntaManana', /^Mañana, /.test((await say('qué tengo mañana')).text));
  chk('preguntaDeudas', /Debes \$\s30\.000/.test((await say('a quién le debo')).text));
  chk('comoVoy', /libres esta semana/.test((await say('cómo voy')).text));
  const hoy = await call('hoy', { query: { k: KEY } });
  chk('hoy', hoy.status === 200 && /^Hoy, /.test(hoy.text) && /Arriendo/.test(hoy.text) && /Llevar el carro a las 4:00 p\. m\./.test(hoy.text) && /Sacar la ropa/.test(hoy.text));
  const hj = await call('hoy', { query: { k: CAL, f: 'json' } });
  chk('hoyJsonConLlaveCalendario', hj.status === 200 && JSON.parse(hj.text).resumen.dues.length >= 1);
  chk('calendarioNoEscribe', (await say('gasté 1 mil', CAL)).status === 403);
  chk('sinLlave', (await call('anotar', { query: {} })).status === 401);
  chk('llaveFalsa', (await call('anotar', { query: { k: 'da_' + 'C'.repeat(32) } })).status === 401);
  const ics = await call('cal', { query: { k: CAL } });
  chk('calendario', ics.status === 200 && /text\/calendar/.test(ics.type) && /BEGIN:VEVENT/.test(ics.text) && /SUMMARY:💸 Arriendo/.test(ics.text) && /DTSTART:\d{8}T200000Z/.test(ics.text) && ics.text.split('\r\n').every((l) => Buffer.byteLength(l) <= 75));
  const vacio = await say('');
  chk('vacio', /No me llegó nada/.test(vacio.text));
  const txtBody = await call('anotar', { method: 'POST', query: { k: KEY }, body: 'gasté 3 mil en pan' });
  chk('cuerpoTexto', /Gasto \$\s3\.000 · Pan/.test(txtBody.text));
  const int = await call('interno', { method: 'POST', headers: { 'x-cron': SECRET }, body: { user: U, tz: 'America/Bogota' } });
  const ij = JSON.parse(int.text);
  chk('interno', int.status === 200 && ij.manana && /Hoy pagas Arriendo/.test(ij.manana.body) && ij.anotadoHoy >= 1);
  chk('internoProtegido', (await call('interno', { method: 'POST', headers: { 'x-cron': 'malo' }, body: { user: U } })).status === 403);
  chk('rachaSigue', /🔥 Racha: 1 día\./.test((await say('gasté 2 mil en pan')).text));
  { const d = it('doc', 'app'); const ay = new Date(Date.now() - 864e5), ay2 = new Date(Date.now() - 2 * 864e5); const f = x => new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Bogota' }).format(x);
    d.racha = { dias: { [f(ay2)]: 1, [f(ay)]: 1 }, prot: 0, record: 2, rotas: [], med: {}, visto: {} };
    const t3 = await say('gasté 3 mil en pan'); chk('rachaDia3', /🔥 ¡Día 3 de racha!/.test(t3.text));
    const hoyTxt = await call('hoy', { query: { k: KEY } }); chk('rachaEnResumen', /🔥 Racha de 3 días/.test(hoyTxt.text));
    d.racha = { dias: { [f(ay2)]: 1 }, prot: 0, record: 1, rotas: [], med: {}, visto: {} };
    const intr = JSON.parse((await call('interno', { method: 'POST', headers: { 'x-cron': SECRET }, body: { user: U, tz: 'America/Bogota' } })).text);
    chk('rachaRotaInterno', intr.racha && intr.racha.estado === 'rota' && /Se rompió tu racha de 1 días|💔/.test(intr.manana.body)); }
  { const wj = JSON.parse((await call('widget', { query: { k: CAL } })).text); chk('widget', wj.ok && wj.racha && typeof wj.racha.count === 'number' && wj.hoy && 'libre' in wj.hoy); }
  // Tu plata: ingresos suman, «tengo…» fija lo que tienes, los gastos restan
  { const i1 = await say('ingresé 100 mil'); chk('ingreseEsIngreso', /Ingreso/.test(i1.text) && [...items].some(([k, v]) => k.startsWith('movs/') && v.tipo === 'Ingreso' && v.valor === 100000));
    const s1 = await say('tengo 500 mil'); chk('saldoSeGuarda', /Tu plata: \$\s?500\.000/.test(s1.text) && it('doc', 'app').saldo && it('doc', 'app').saldo.base === 500000);
    const s2 = await say('gasté 20 mil en almuerzo'); chk('saldoBajaConGasto', /Te quedan \$\s?480\.000/.test(s2.text));
    const s3 = await say('me pagaron 50 mil'); chk('saldoSubeConIngreso', /Te quedan \$\s?530\.000/.test(s3.text));
    const s4 = await say('tengo 200 mil en nequi'); chk('saldoCuenta', /en total \$\s?730\.000/.test(s4.text));
    const s5 = await say('tengo 300 mil en nequi'); chk('saldoCuentaCambia', it('doc', 'app').saldo.base === 830000);
    const q = await call('preguntar', { query: { k: KEY, q: '¿cuánta plata tengo?' } }); chk('preguntaPlata', /Tienes \$\s?830\.000/.test(q.text));
    const h = await call('hoy', { query: { k: KEY } }); chk('plataEnResumen', /Tienes \$\s?830\.000/.test(h.text)); }
  chk('actividad', (it('doc', 'log').items || []).some((x) => /\(Siri\)/.test(x.tx)));
} catch (e) { out.errors.push(String(e && e.stack || e).slice(0, 300)); }
console.log(JSON.stringify(out));
