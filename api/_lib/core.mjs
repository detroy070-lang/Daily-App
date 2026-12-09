// Daily App · API personal (Siri, Atajos de iPhone, widget de Android, calendario). Corre en Vercel junto a la app.
// Entra con la llave personal de cada persona (?k=… o «Authorization: Bearer …»). La base de datos valida la llave
// (funciones api_load / api_write) y solo deja tocar los datos de su dueño.
//   /api/anotar     texto → lo entiende igual que la app y lo guarda. (llave completa «da_…»)
//   /api/hoy        resumen del día para leer. ?dia=manana para mañana.
//   /api/preguntar  «¿cuánto gasté este mes?», «¿qué tengo mañana?»…
//   /api/cal        calendario suscrito (.ics). Vale la llave de calendario «dc_…» (solo lectura).
//   /api/interno    para la función de avisos (clave del cron): resumen de buenos días.
// Respuestas en texto plano (para que Siri las lea); ?f=json para JSON.
import { L } from "./logic.mjs";
import { safeTz, wall, realMs, realOf, summary, textLong, pushMorning, money, hhmm, dot, DEF_TZ } from "./hoy.mjs";

// Clave pública («anon») de Supabase: la misma de config.js. La seguridad la dan las funciones de la base de datos.
const SB_URL = "https://ozxjcgqubbszfnehduik.supabase.co";
const SB_ANON = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im96eGpjZ3F1YmJzemZuZWhkdWlrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYxNDU3NjgsImV4cCI6MjExMTcyMTc2OH0.rkMqAPi0kJ0AISL_ugwmvAr2bPGpbojXdCcJYQBP4ZQ";
export let rpc = async (fn, args) => {
  const r = await fetch(SB_URL + "/rest/v1/rpc/" + fn, { method: "POST", headers: { apikey: SB_ANON, Authorization: "Bearer " + SB_ANON, "Content-Type": "application/json" }, body: JSON.stringify(args) });
  if (!r.ok) throw new Error("rpc " + fn + " " + r.status + " " + (await r.text()).slice(0, 200));
  return r.json();
};
export const setRpc = (f) => { rpc = f; }; // para pruebas

class Fail extends Error { constructor(status, txt, code) { super(txt); this.status = status; this.code = code; } }
const KEY_MSG = "Esta llave no sirve. Crea una en la app: Ajustes › Siri y widgets.";
async function load(key, need = {}) {
  const tz0 = need.tz || DEF_TZ;
  const since = need.movs ? L.ymd(L.addDays(wall(tz0), -need.movs)) : "";
  const d = await rpc("api_load", { p_key: key, p_since: since, p_rems: !!need.rems, p_plans: !!need.plans });
  if (d.error === "limit") throw new Fail(429, "Demasiados pedidos seguidos. Espera un rato.", "limit");
  if (d.error) throw new Fail(401, KEY_MSG, "key");
  d.tz = safeTz(need.tzParam || d.tz || DEF_TZ);
  return d;
}

// Movimientos desde que la persona dijo cuánta plata tiene (para «Tu plata»).
async function movsDesde(key, app, tz, tzParam) {
  const at = +(app && app.saldo && app.saldo.at); if (!at) return [];
  const dias = Math.min(400, Math.max(2, Math.ceil((Date.now() - at) / 864e5) + 35));
  return (await load(key, { movs: dias, tz, tzParam })).movs || [];
}
const uidGen = (p) => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const num = (v) => { const n = typeof v === "number" ? v : parseFloat(String(v ?? "").replace(/[^\d.,-]/g, "").replace(/\./g, "").replace(",", ".")); return isFinite(n) && n > 0 ? Math.round(n) : 0; };

// ---------- Preguntas ----------
export const isQuestion = (n) => /^\s*(?:¿|cuanto|cuantos|cuantas|que tengo|que hay|como voy|como vamos|mi dia|mis pendientes|que debo|a quien le debo|quien me debe|tengo algo)/.test(n) || /\?\s*$/.test(n);
async function answer(raw, key, tzParam) {
  const n = L.norm(raw).replace(/[¿?]/g, " ").replace(/\s+/g, " ").trim();
  if (/\b(debo|deuda|deudas|me deben|me debe)\b/.test(n)) {
    const { app } = await load(key, { tzParam });
    const ds = (app.deudas || []).map((d) => ({ d, s: (+d.total || 0) - (d.abonos || []).reduce((a, z) => a + (+z.valor || 0), 0) })).filter((x) => x.s > 0);
    const debo = ds.filter((x) => x.d.dir === "debo"), meDeben = ds.filter((x) => x.d.dir !== "debo");
    const lines = [];
    if (debo.length) lines.push("Debes " + money(debo.reduce((a, x) => a + x.s, 0)) + ": " + debo.slice(0, 5).map((x) => x.d.quien + " " + money(x.s)).join("; ") + ".");
    if (meDeben.length) lines.push("Te deben " + money(meDeben.reduce((a, x) => a + x.s, 0)) + ": " + meDeben.slice(0, 5).map((x) => x.d.quien + " " + money(x.s)).join("; ") + ".");
    return lines.join("\n") || "No tienes deudas anotadas.";
  }
  if (/\b(cuanta plata tengo|cuanto tengo|cuanto dinero tengo|mi saldo|cual es mi saldo|cuanta plata hay|cuanta plata me queda en total)\b/.test(n)) {
    const { app, tz } = await load(key, { tzParam }); const pl = L.plata(app, await movsDesde(key, app, tz, tzParam));
    return pl ? "Tienes " + money(pl.total) + ". Desde el " + L.shortDate(L.ymd(wall(tz, pl.at))) + " entraron " + money(pl.ing) + " y gastaste " + money(pl.gas) + "." : "Aún no sé cuánta plata tienes. Dime, por ejemplo, «tengo 500 mil» o «tengo 200 mil en Nequi».";
  }
  const tipo = /\b(gast|gaste|gastado|gastos|gastamos)/.test(n) ? "Gasto" : /\b(ingres|gane|ganado|me pagaron|recibi)/.test(n) ? "Ingreso" : /\b(ahorr)/.test(n) ? "Ahorro" : "";
  if (tipo) {
    const d = await load(key, { movs: 70, tzParam }); const W = wall(d.tz);
    let desde = L.ymd(new Date(W.getFullYear(), W.getMonth(), 1)), hasta = L.ymd(W), lab = "Este mes";
    if (/\bhoy\b/.test(n)) { desde = hasta; lab = "Hoy"; }
    else if (/\bayer\b/.test(n)) { desde = hasta = L.ymd(L.addDays(W, -1)); lab = "Ayer"; }
    else if (/\bsemana\b/.test(n)) { desde = L.ymd(L.weekStart(W)); lab = "Esta semana"; }
    else if (/\bmes pasado\b/.test(n)) { desde = L.ymd(new Date(W.getFullYear(), W.getMonth() - 1, 1)); hasta = L.ymd(new Date(W.getFullYear(), W.getMonth(), 0)); lab = "El mes pasado"; }
    let ms = d.movs.filter((m) => m.tipo === tipo && m.fecha >= desde && m.fecha <= hasta);
    const cat = L.catGuess(n); let catLab = "";
    if (tipo === "Gasto" && cat !== "Otros" && /\ben\s+\w/.test(n)) { ms = ms.filter((m) => m.cat === cat); catLab = " en " + cat.toLowerCase(); }
    const tot = ms.reduce((a, m) => a + (+m.valor || 0), 0);
    const verbo = tipo === "Gasto" ? "gastaste" : tipo === "Ingreso" ? "te entraron" : "ahorraste";
    let txt = lab + " " + verbo + catLab + " " + money(tot) + (ms.length ? " (" + ms.length + (ms.length === 1 ? " movimiento" : " movimientos") + ")." : ".");
    if (tipo === "Gasto" && !catLab && ms.length > 1) { const by = {}; for (const m of ms) by[m.cat] = (by[m.cat] || 0) + (+m.valor || 0); const top = Object.entries(by).sort((a, b) => b[1] - a[1])[0]; txt += " Lo que más: " + top[0] + " " + money(top[1]) + "."; }
    return txt;
  }
  if (/\b(me queda|disponible|puedo gastar|como voy|como vamos)\b/.test(n)) {
    const d = await load(key, { movs: 70, tzParam }); const s = summary(d, d.tz, 0);
    return s.b.semanal ? (s.b.dispSemana >= 0 ? "Te quedan " + money(s.b.dispSemana) + " libres esta semana. Hoy llevas " + money(s.b.hoy) + "." : "Esta semana te pasaste " + money(-s.b.dispSemana) + " del gasto libre. Hoy llevas " + money(s.b.hoy) + ".") : "Hoy llevas " + money(s.b.hoy) + " gastados. Pon tu ingreso mensual en la app para saber cuánto te queda.";
  }
  const manana = /\bmanana\b/.test(n);
  const d = await load(key, { movs: 70, rems: true, plans: true, tzParam });
  return textLong(summary(d, d.tz, manana ? 1 : 0), !manana);
}

// ---------- Anotar ----------
async function anotar(raw, key, tzParam) {
  const text = String(raw || "").replace(/\s+/g, " ").trim().slice(0, 400);
  const base = await load(key, { tzParam });
  if (base.scope !== "all") throw new Fail(403, "Esa es la llave del calendario: solo sirve para ver. Usa tu llave completa.", "scope");
  if (!text) return { txt: "No me llegó nada. Dime, por ejemplo: «gasté 20 mil en almuerzo».", made: 0 };
  if (isQuestion(L.norm(text))) return { txt: await answer(text, key, tzParam), made: 0 };
  const tz = base.tz; const now = Date.now(); const W = wall(tz, now); const hoy = L.ymd(W);
  const parsed = L.parse(text, W);
  const rows = [], ops = [], shared = [], said = [], logs = [], notes = [];
  const fd = (f) => !f || f === hoy ? "" : f === L.ymd(L.addDays(W, 1)) ? " · mañana" : f === L.ymd(L.addDays(W, -1)) ? " · ayer" : " · " + L.shortDate(f);
  const habits = Object.assign({}, base.app.habits || {});
  // Abonos: «le aboné 50 mil a mi mamá» descuenta de la deuda con esa persona (igual que en la app).
  const deudas = (base.app.deudas || []).map((d) => Object.assign({}, d, { abonos: (d.abonos || []).slice() }));
  const saldoD = (d) => (+d.total || 0) - (d.abonos || []).reduce((a, z) => a + (+z.valor || 0), 0);
  const matchDeuda = (x) => { if (x.tipo !== "Gasto" && x.tipo !== "Ingreso") return null; const dir = x.tipo === "Gasto" ? "debo" : "meDeben"; const c = " " + L.norm(x.concepto || "") + " ";
    return deudas.find((d) => d.dir === dir && saldoD(d) > 0 && L.norm(d.quien || "").split(/\s+/).filter((w) => w.length >= 3).some((w) => c.includes(" " + w + " "))) || null; };
  const textN = L.norm(text); let sinCat = false;
  // Tu plata: hace falta saber los movimientos desde el último «tengo…».
  const quiere = parsed.some((x) => x.kind === "saldo") || !!(base.app.saldo && +base.app.saldo.at);
  const movsAll = quiere ? await movsDesde(key, base.app, tz, tzParam) : [];
  let saldoObj = base.app.saldo || null, saldoAt = 0, tick = 0;
  for (const x of parsed) {
    if (x.kind === "saldo") {
      const v = Math.max(0, Math.round(+x.valor || 0)); saldoAt = now + tick++;
      saldoObj = L.setSaldo({ saldo: saldoObj }, movsAll.concat(rows.filter((r) => r.col === "movs").map((r) => r.data)), v, x.cuenta || "", saldoAt);
      ops.push({ saldo: saldoObj }); said.push("Tu plata: " + money(v) + (x.cuenta ? " en " + x.cuenta : "") + (x.cuenta && saldoObj.base !== v ? " (en total " + money(saldoObj.base) + ")" : ""));
      logs.push({ at: now, tx: "Tu plata: " + money(v) + (x.cuenta ? " en " + x.cuenta : "") + " (Siri)" });
    } else if (x.kind === "mov") {
      const v = num(x.valor); if (!v) { notes.push("faltó el valor"); continue; }
      const m = { id: uidGen("m"), at: saldoAt ? saldoAt + tick++ : now, fecha: x.fecha || hoy, concepto: String(x.concepto || x.cat || "Movimiento").trim().slice(0, 60), tipo: x.tipo || "Gasto", cat: x.cat || "Otros",
        bolsillo: x.tipo === "Ahorro" ? "Ahorro" : x.tipo === "Ingreso" ? "" : L.BOLSILLO[x.cat] || "Libre", medio: x.medio || "", valor: v, compartido: !!x.compartido && !!base.couple, sheet: "", via: "atajo" };
      const md = matchDeuda(x); let abonoTxt = "";
      if (md && (x.abono || L.norm(m.concepto) === L.norm(md.quien || "") || /\b(abon\w*|debia|debo|deuda|le debia|me debia|presto|prestamo)\b/.test(textN))) {
        if (L.norm(m.concepto || "") === L.norm(md.quien || "") || /^(otros|movimiento)$/i.test(m.concepto)) m.concepto = (md.dir === "debo" ? "Abono a " : "Abono de ") + md.quien;
        if (m.tipo === "Gasto") { m.cat = "Deudas"; m.bolsillo = "Fijos"; }
        const a = { id: uidGen("a"), fecha: m.fecha, valor: v, mov: m.id }; md.abonos.push(a); ops.push({ abono: md.id, item: a });
        const quedan = saldoD(md); abonoTxt = quedan > 0 ? " · abono a la deuda " + (md.dir === "debo" ? "con " : "de ") + md.quien + ", quedan " + money(quedan) : " · deuda " + (md.dir === "debo" ? "con " : "de ") + md.quien + " saldada";
      }
      if (m.tipo === "Gasto" && m.cat === "Otros" && !abonoTxt) sinCat = true;
      rows.push({ col: "movs", id: m.id, data: m });
      if (m.compartido && m.tipo === "Gasto") shared.push({ id: "gm_" + m.id, data: { id: "gm_" + m.id, kind: "gasto", concepto: m.concepto, valor: m.valor, fecha: m.fecha, at: now, saldado: false, mov: m.id } });
      said.push(m.tipo + " " + money(v) + " · " + m.concepto + (m.cat && m.cat !== m.concepto ? " · " + m.cat : "") + fd(m.fecha) + (m.compartido ? " · de los dos" : "") + abonoTxt);
      logs.push({ at: now, tx: (m.tipo === "Gasto" ? "Gasto " : m.tipo === "Ingreso" ? "Ingreso " : "Ahorro ") + m.concepto + " " + money(v) + " (Siri)" });
    } else if (x.kind === "rem") {
      const at = realMs(+x.at, tz); const r = { id: uidGen("r"), texto: String(x.texto || "Recordatorio").trim().slice(0, 160), at, hecho: false, creado: now, via: "atajo" };
      rows.push({ col: "rem", id: r.id, data: r }); const w = wall(tz, at); const dd = L.ymd(w);
      said.push("Te recuerdo «" + r.texto + "» " + (dd === hoy ? "hoy" : dd === L.ymd(L.addDays(W, 1)) ? "mañana" : "el " + L.shortDate(dd)) + " a las " + hhmm(w.getHours(), w.getMinutes()));
      logs.push({ at: now, tx: "Recordatorio: " + r.texto + " (Siri)" });
    } else if (x.kind === "pago") {
      if (!x.fecha) { notes.push("faltó la fecha del pago"); continue; }
      const nombre = String(x.nombre || "Pago").trim().slice(0, 50);
      if (x.repetir) { const f = { id: uidGen("f"), nombre, valor: num(x.valor), dia: +x.fecha.slice(8), pagado: {}, cat: x.cat || "Otros" }; ops.push({ push: "fijos", item: f }); said.push("Pago mensual: " + nombre + (f.valor ? " " + money(f.valor) : "") + " el " + f.dia); logs.push({ at: now, tx: "Pago mensual: " + nombre + " el " + f.dia + " (Siri)" }); }
      else { const pp = { id: uidGen("pp"), nombre, valor: num(x.valor), fecha: x.fecha, hora: x.hora || "", cat: x.cat || "Otros", hecho: false }; ops.push({ push: "pagos", item: pp }); said.push("Por pagar: " + nombre + (pp.valor ? " " + money(pp.valor) : "") + " · " + L.shortDate(pp.fecha)); logs.push({ at: now, tx: "Por pagar: " + nombre + " " + L.shortDate(pp.fecha) + " (Siri)" }); }
    } else if (x.kind === "deuda") {
      const v = num(x.valor); if (!v) { notes.push("faltó el valor de la deuda"); continue; }
      const d = { id: uidGen("d"), dir: x.dir || "debo", quien: String(x.quien || "").trim().slice(0, 40) || "Sin nombre", total: v, fecha: x.fecha || "", cuota: num(x.cuota || 0), abonos: [], at: now };
      ops.push({ push: "deudas", item: d }); said.push(d.dir === "debo" ? "Le debes a " + d.quien + " " + money(v) : d.quien + " te debe " + money(v));
      logs.push({ at: now, tx: (d.dir === "debo" ? "Deuda con " : "Te debe ") + d.quien + " " + money(v) + " (Siri)" });
    } else if (x.kind === "habit") {
      const dia = x.fecha || hoy; const h = Object.assign({}, habits[dia] || {}); const bits = [];
      if (x.agua) { h.agua = (h.agua || 0) + num(x.agua); bits.push(h.agua + " vasos de agua"); }
      if (x.pasos) { h.pasos = num(x.pasos); bits.push(h.pasos + " pasos"); }
      if (x.min) { h.min = (h.min || 0) + num(x.min); bits.push(h.min + " min de ejercicio"); }
      if (x.km) { h.km = (h.km || 0) + (parseFloat(String(x.km).replace(",", ".")) || 0); bits.push(h.km + " km"); }
      if (x.entreno) { h.entreno = true; bits.push("entreno"); }
      habits[dia] = h; ops.push({ habit: dia, val: h }); said.push("Movimiento" + fd(dia) + ": " + (bits.join(", ") || "anotado")); logs.push({ at: now, tx: "Movimiento del día actualizado (Siri)" });
    } else if (x.kind === "plan" && base.couple) {
      const p = { id: uidGen("p"), kind: "plan", texto: String(x.texto || "Plan").trim().slice(0, 200), fecha: x.fecha || "", hora: x.hora || "", hecho: false, at: now };
      shared.push({ id: p.id, data: p }); said.push("Plan de los dos: " + p.texto.replace(/^Plan\s+/i, "") + fd(p.fecha)); logs.push({ at: now, tx: "Plan: " + p.texto + " (Siri)" });
    } else {
      const k = { id: uidGen("t"), texto: String(x.texto || text).trim().slice(0, 200) || "Tarea", fecha: x.fecha || "", hora: x.hora || "", hecho: false };
      ops.push({ push: "tasks", item: k }); said.push("Tarea: " + k.texto + fd(k.fecha)); logs.push({ at: now, tx: "Tarea: " + k.texto + " (Siri)" });
    }
  }
  if (!said.length) return { txt: "No entendí" + (notes.length ? " (" + notes[0] + ")" : "") + ". Prueba: «gasté 20 mil en almuerzo» o «recuérdame a las 5 llamar a mamá».", made: 0 };
  // Racha: anotar por Siri también cuenta el día.
  const rr = L.racha.sync(base.app.racha, [hoy], hoy); ops.push({ racha: rr.r }); const rv = rr.v;
  const rachaTxt = rr.ev.hoyNuevo ? (rv.count === 1 ? " 🔥 ¡Racha encendida! Vuelve mañana." : " 🔥 ¡Día " + rv.count + " de racha!") + (rr.ev.prot ? " Ganaste un protector ❄️." : "") : " 🔥 Racha: " + rv.count + (rv.count === 1 ? " día." : " días.");
  const r = await rpc("api_write", { p_key: key, p_rows: rows, p_shared: shared, p_ops: ops, p_log: logs.reverse() });
  if (r.error === "limit") throw new Fail(429, "Demasiados pedidos seguidos. Espera un rato.", "limit");
  if (r.error === "key") throw new Fail(401, KEY_MSG, "key");
  if (r.error) throw new Error("api_write " + r.error);
  const plF = saldoObj && quiere ? L.plata({ saldo: saldoObj }, movsAll.concat(rows.filter((r) => r.col === "movs").map((r) => r.data))) : null;
  const plataTxt = plF && rows.some((r) => r.col === "movs") ? " 💰 Te quedan " + money(plF.total) + "." : "";
  return { txt: "Listo. " + said.map(dot).join(" ") + plataTxt + (notes.length ? " Ojo: " + notes[0] + "." : "") + (sinCat ? " Quedó sin categoría: la próxima vez di en qué fue, por ejemplo «20 mil en almuerzo». También lo puedes clasificar en la app." : "") + rachaTxt, made: said.length, racha: rv };
}

// ---------- Calendario (.ics) ----------
const icsEsc = (s) => String(s || "").replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");
const fold = (line) => { const enc = new TextEncoder(); if (enc.encode(line).length <= 74) return line; const parts = []; let cur = ""; for (const ch of line) { if (enc.encode(cur + ch).length > 73) { parts.push(cur); cur = " " + ch; } else cur += ch; } parts.push(cur); return parts.join("\r\n"); };
const utcStamp = (ms) => new Date(ms).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
const dval = (f) => f.replace(/-/g, "");
async function calendar(key, tzParam) {
  const d = await load(key, { rems: true, plans: true, tzParam }); const tz = d.tz;
  const a = d.app || {}; const W = wall(tz); const desde = L.ymd(L.addDays(W, -45)); const now = Date.now(); const stamp = utcStamp(now);
  const ev = [];
  const allDay = (uid, fecha, sum, desc = "", extra = []) => { const e = L.ymd(L.addDays(L.fromYmd(fecha), 1)); ev.push(["UID:" + uid + "@dailyapp", "DTSTAMP:" + stamp, "DTSTART;VALUE=DATE:" + dval(fecha), "DTEND;VALUE=DATE:" + dval(e), "SUMMARY:" + icsEsc(sum), ...(desc ? ["DESCRIPTION:" + icsEsc(desc)] : []), "TRANSP:TRANSPARENT", ...extra]); };
  const timed = (uid, start, mins, sum, desc = "") => ev.push(["UID:" + uid + "@dailyapp", "DTSTAMP:" + stamp, "DTSTART:" + utcStamp(start), "DTEND:" + utcStamp(start + mins * 60000), "SUMMARY:" + icsEsc(sum), ...(desc ? ["DESCRIPTION:" + icsEsc(desc)] : [])]);
  for (const p of a.pagos || []) if (!p.hecho && p.fecha && p.fecha >= desde) { const s = "💸 " + (p.nombre || "Pago") + (p.valor ? " " + money(p.valor) : ""); p.hora ? timed("pp-" + p.id, realOf(p.fecha, p.hora, tz), 30, s, "Por pagar · Daily App") : allDay("pp-" + p.id, p.fecha, s, "Por pagar · Daily App"); }
  for (const f of a.fijos || []) { const dia = Math.min(Math.max(+f.dia || 1, 1), 31); const start = L.ymd(new Date(W.getFullYear(), W.getMonth(), Math.min(dia, 28)));
    allDay("fijo-" + f.id, start, "💸 " + (f.nombre || "Pago") + (f.valor ? " " + money(f.valor) : ""), "Pago mensual · Daily App", ["RRULE:FREQ=MONTHLY;BYMONTHDAY=" + (dia > 28 ? "-1" : String(dia))]); }
  for (const x of a.deudas || []) { if (x.dir !== "debo" || !x.fecha || x.fecha < desde) continue; const s = (+x.total || 0) - (x.abonos || []).reduce((q, z) => q + (+z.valor || 0), 0); if (s > 0) allDay("deu-" + x.id, x.fecha, "💳 Pagar a " + (x.quien || "alguien") + " " + money(s), "Deuda · Daily App"); }
  for (const r of d.rems) if (!r.hecho && +r.at > now - 45 * 864e5) timed("rem-" + r.id, +r.at, 15, "⏰ " + (r.texto || "Recordatorio"), "Recordatorio · Daily App");
  for (const k of a.tasks || []) if (!k.hecho && k.fecha && k.fecha >= desde) { const s = "✅ " + (k.texto || "Tarea"); k.hora ? timed("t-" + k.id, realOf(k.fecha, k.hora, tz), 30, s, "Tarea · Daily App") : allDay("t-" + k.id, k.fecha, s, "Tarea · Daily App"); }
  for (const p of d.plans) if (!p.hecho && p.fecha && p.fecha >= desde) { const s = "💞 " + String(p.texto || "Plan").replace(/^Plan\s+/i, ""); p.hora ? timed("pl-" + p.id, realOf(p.fecha, p.hora, tz), 120, s, "Plan de los dos · Daily App") : allDay("pl-" + p.id, p.fecha, s, "Plan de los dos · Daily App"); }
  const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Daily App//ES", "CALSCALE:GREGORIAN", "METHOD:PUBLISH", "X-WR-CALNAME:Daily App", "X-WR-TIMEZONE:" + tz, "REFRESH-INTERVAL;VALUE=DURATION:PT1H", "X-PUBLISHED-TTL:PT1H"];
  for (const e of ev) lines.push("BEGIN:VEVENT", ...e, "END:VEVENT");
  lines.push("END:VCALENDAR");
  return lines.map(fold).join("\r\n") + "\r\n";
}

// ---------- Entrada (Vercel, Node) ----------
const CORS = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, content-type", "Access-Control-Allow-Methods": "GET, POST, OPTIONS", "Cache-Control": "no-store" };
function send(res, status, txt, data, asJson) {
  for (const [k, v] of Object.entries(CORS)) res.setHeader(k, v);
  if (asJson) { res.setHeader("Content-Type", "application/json; charset=utf-8"); res.status(status).send(JSON.stringify(Object.assign({ ok: status < 400, texto: txt }, data || {}))); }
  else { res.setHeader("Content-Type", "text/plain; charset=utf-8"); res.status(status).send(txt); }
}
function bodyOf(req) {
  let b = req.body;
  if (b && typeof b === "object" && !Buffer.isBuffer(b)) return b;
  if (Buffer.isBuffer(b)) b = b.toString("utf8");
  if (typeof b === "string") { const s = b.trim(); if (s.startsWith("{")) { try { return JSON.parse(s); } catch {} } return { texto: s }; }
  return {};
}
export async function handle(route, req, res) {
  if (req.method === "OPTIONS") { for (const [k, v] of Object.entries(CORS)) res.setHeader(k, v); res.status(204).end(); return; }
  const q = req.query || {}; const one = (v) => (Array.isArray(v) ? v[0] : v);
  const asJson = one(q.f) === "json";
  const body = req.method === "POST" ? bodyOf(req) : {};
  try {
    if (route === "interno") {
      const b = body; const tz = safeTz(b.tz || DEF_TZ);
      const d = await rpc("api_internal", { p_secret: String(req.headers["x-cron"] || ""), p_user: String(b.user || ""), p_since: L.ymd(L.addDays(wall(tz), -70)) });
      if (d.error) return send(res, 403, "no", { error: "forbidden" }, true);
      const s = summary(d, tz, 0);
      return send(res, 200, "", { manana: pushMorning(s), anotadoHoy: s.anotadoHoy || (s.racha.hoy ? 1 : 0), racha: { count: s.racha.count, estado: s.racha.estado, prot: s.racha.prot, hoy: s.racha.hoy } }, true);
    }
    const key = String(one(q.k) || String(req.headers.authorization || "").replace(/^Bearer\s+/i, "") || body.k || "").trim();
    if (!/^d[ac]_[A-Za-z0-9]{20,64}$/.test(key)) return send(res, 401, "Falta tu llave de Daily App. Créala en la app: Ajustes › Siri y widgets.", { error: "key" }, asJson);
    const tzParam = one(q.tz) ? safeTz(one(q.tz)) : "";
    if (route === "cal") {
      const ics = await calendar(key, tzParam);
      res.setHeader("Content-Type", "text/calendar; charset=utf-8"); res.setHeader("Cache-Control", "no-store"); res.setHeader("Content-Disposition", "inline; filename=daily-app.ics");
      return res.status(200).send(ics);
    }
    if (route === "widget") {
      // Para el widget de la pantalla de inicio (Scriptable en iPhone, widget de Android): racha y lo de hoy, en poco.
      const d = await load(key, { movs: 70, rems: true, plans: true, tzParam }); const s = summary(d, d.tz, 0); const v = s.racha;
      const prox = s.rems[0] ? s.rems[0].h + " · " + s.rems[0].t : s.tasks[0] ? s.tasks[0].t : s.plans[0] ? s.plans[0].t : "";
      const hoyDues = s.dues.filter((x) => x.when !== "mañana");
      return send(res, 200, "", { racha: { count: v.count, estado: v.estado, prot: v.prot, hoy: v.hoy, record: v.record, rota: v.rota ? v.rota.len : 0 },
        hoy: { pagos: hoyDues.length, pago: hoyDues[0] ? hoyDues[0].n : "", rems: s.rems.length, tareas: s.tasks.length, proximo: prox.slice(0, 60), libre: s.b.semanal ? s.b.dispSemana : null, gastado: s.b.hoy },
        nombre: String((d.app && d.app.name) || "").split(/\s+/)[0] || "", at: Date.now() }, true);
    }
    if (route === "hoy") {
      const d = await load(key, { movs: 70, rems: true, plans: true, tzParam });
      const manana = /^ma/.test(one(q.dia) || "");
      const s = summary(d, d.tz, manana ? 1 : 0);
      return send(res, 200, textLong(s, !manana), { resumen: s }, asJson);
    }
    const texto = String(body.texto ?? body.text ?? body.t ?? one(q.t) ?? one(q.texto) ?? "");
    if (route === "anotar") { const r = await anotar(texto, key, tzParam); return send(res, 200, r.txt, { guardados: r.made, racha: r.racha || null }, asJson); }
    if (route === "preguntar") { await load(key, { tzParam }); return send(res, 200, await answer(texto, key, tzParam), {}, asJson); }
    return send(res, 404, "Rutas: /api/anotar, /api/hoy, /api/preguntar, /api/cal, /api/widget", { error: "route" }, asJson);
  } catch (e) {
    if (e instanceof Fail) return send(res, e.status, e.message, { error: e.code }, asJson);
    console.error(e);
    return send(res, 500, "Algo falló en el servidor. Intenta de nuevo en un momento.", { error: "server" }, asJson);
  }
}
