// Daily App · Resumen del día.
// Lo usan api/_lib/core.mjs (Siri, Atajos, calendario) y, vía /api/interno, la función «push» (aviso de buenos días).
import { L } from "./logic.mjs";

export const DEF_TZ = "America/Bogota";
export const safeTz = (tz) => { try { new Intl.DateTimeFormat("en", { timeZone: tz }); return tz; } catch { return DEF_TZ; } };

// Diferencia (ms) entre la hora de pared en tz y UTC en el instante «at».
export function offsetMs(tz, at = Date.now()) {
  const f = new Intl.DateTimeFormat("en-US", { timeZone: tz, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit" }).formatToParts(new Date(at));
  const g = (t) => +f.find((x) => x.type === t).value;
  return Date.UTC(g("year"), g("month") - 1, g("day"), g("hour") % 24, g("minute"), g("second")) - Math.floor(at / 1000) * 1000;
}
// Un Date cuyos getters locales (getHours, getDate…) muestran la hora de pared de tz. Así el parser de la app funciona igual en el servidor.
export function wall(tz, at = Date.now()) { const d = new Date(at + offsetMs(tz, at)); return new Date(d.getTime() + d.getTimezoneOffset() * 60000); }
// Inverso: un instante calculado con getters locales «de pared» → instante real (epoch ms).
export function realMs(wallMs, tz) { const naive = wallMs - new Date(wallMs).getTimezoneOffset() * 60000; let u = naive - offsetMs(tz, naive); u = naive - offsetMs(tz, u); return u; }
// Fecha + hora de pared («2026-12-04», «15:30») → instante real.
export function realOf(fecha, hora, tz) { const [y, m, d] = fecha.split("-").map(Number); const [hh, mi] = (hora || "00:00").split(":").map(Number); const naive = Date.UTC(y, m - 1, d, hh || 0, mi || 0); let u = naive - offsetMs(tz, naive); u = naive - offsetMs(tz, u); return u; }

export const money = (n) => L.money(n);
export const hhmm = (h, m) => { const ap = h < 12 ? "a. m." : "p. m."; const h12 = h % 12 || 12; return h12 + ":" + String(m).padStart(2, "0") + " " + ap; };
export const hora12 = (s) => { if (!s) return ""; const [h, m] = s.split(":").map(Number); return isNaN(h) ? s : hhmm(h, m || 0); };
const saldo = (d) => (+d.total || 0) - (d.abonos || []).reduce((s, z) => s + (+z.valor || 0), 0);

// Pagos y deudas que tocan el día «dia» o el siguiente (y, si es hoy, los pagos vencidos).
export function duesOf(a, dia, sig, vencidos) {
  const out = [];
  const when = (f) => (f === dia ? "hoy" : f === sig ? "mañana" : "");
  for (const p of a.pagos || []) { if (p.hecho || !p.fecha) continue; const w = when(p.fecha); if (w) out.push({ n: p.nombre || "Pago", v: +p.valor || 0, when: w }); else if (vencidos && p.fecha < dia) out.push({ n: p.nombre || "Pago", v: +p.valor || 0, when: "vencido" }); }
  for (const f of a.fijos || []) {
    for (const f0 of [dia, sig]) { const [yy, mm, dd] = f0.split("-").map(Number); const dim = new Date(Date.UTC(yy, mm, 0)).getUTCDate();
      const day = Math.min(+f.dia || 1, dim); const mk = f0.slice(0, 7);
      if (day === dd && !(f.pagado || {})[mk]) out.push({ n: f.nombre || "Pago", v: +f.valor || 0, when: when(f0) }); }
  }
  for (const d of a.deudas || []) { if (d.dir !== "debo" || !d.fecha) continue; const s = saldo(d); if (s <= 0) continue; const w = when(d.fecha);
    if (w) out.push({ n: "Deuda con " + (d.quien || "alguien"), v: s, when: w }); else if (vencidos && d.fecha < dia) out.push({ n: "Deuda con " + (d.quien || "alguien"), v: s, when: "vencida" }); }
  const ord = { vencido: 0, vencida: 0, hoy: 1, "mañana": 2 };
  return out.sort((x, z) => ord[x.when] - ord[z.when]);
}

// Todo lo de un día: dayOff 0 = hoy, 1 = mañana.
export function summary({ app, rems, movs, plans }, tz, dayOff = 0, now = Date.now()) {
  const a = Object.assign({}, app || {}); if (!a.plan) a.plan = { fijos: 50, libre: 30, ahorro: 20 }; const W = wall(tz, now); const D = L.addDays(W, dayOff);
  const dia = L.ymd(D), sig = L.ymd(L.addDays(D, 1));
  const dues = duesOf(a, dia, sig, dayOff === 0).filter((x) => x.when !== "mañana" || dayOff === 0);
  const rs = (rems || []).filter((r) => !r.hecho && +r.at && L.ymd(wall(tz, +r.at)) === dia && (dayOff > 0 || +r.at >= now - 60000))
    .sort((x, z) => x.at - z.at).map((r) => { const w = wall(tz, +r.at); return { t: r.texto || "Recordatorio", h: hhmm(w.getHours(), w.getMinutes()) }; });
  const tasks = (a.tasks || []).filter((k) => !k.hecho && k.fecha && (dayOff === 0 ? k.fecha <= dia : k.fecha === dia))
    .sort((x, z) => (x.fecha + (x.hora || "99")).localeCompare(z.fecha + (z.hora || "99"))).map((k) => ({ t: k.texto || "Tarea", h: hora12(k.hora), tarde: k.fecha < dia }));
  const sinFecha = (a.tasks || []).filter((k) => !k.hecho && !k.fecha).length;
  const pl = (plans || []).filter((p) => !p.hecho && p.fecha === dia).map((p) => ({ t: (p.texto || "Plan").replace(/^Plan\s+/i, ""), h: hora12(p.hora) }));
  const b = L.budget(a, movs || [], W);
  const hoyMovs = (movs || []).filter((m) => m.fecha === L.ymd(W));
  const racha = L.racha.sync(a.racha, [], L.ymd(W)).v; // solo para mostrar (no guarda)
  const tuPlata = L.plata(a, movs || []);
  return { dia, label: (dayOff === 0 ? "Hoy, " : "Mañana, ") + L.longDate(D), dues, rems: rs, tasks, sinFecha, plans: pl, b, anotadoHoy: hoyMovs.length, racha, plata: tuPlata ? tuPlata.total : null };
}

export const dot = (s) => (/[.!?]$/.test(s) ? s : s + ".");
const list = (xs, n, f) => xs.slice(0, n).map(f).join("; ") + (xs.length > n ? "; y " + (xs.length - n) + " más" : "");
export const rachaLinea = (v) => !v ? "" : v.estado === "encendida" ? "🔥 Racha de " + v.count + (v.count === 1 ? " día" : " días") + ". Hoy ya cumpliste."
  : v.estado === "pendiente" ? "🔥 Racha de " + v.count + (v.count === 1 ? " día" : " días") + ": anota algo hoy para seguir."
  : v.estado === "congelada" ? "❄️ Un protector salvó tu racha de " + v.count + (v.count === 1 ? " día" : " días") + ". Anota algo hoy."
  : v.estado === "rota" ? "💔 Se rompió tu racha de " + (v.rota ? v.rota.len : 0) + " días. Hoy empiezas otra." : "";
const plata = (b, tp) => (tp !== null && tp !== undefined ? "Tienes " + money(tp) + ". " : "") + (b.semanal ? (b.dispSemana >= 0 ? "Llevas " + money(b.hoy) + " gastados hoy y te quedan " + money(b.dispSemana) + " libres esta semana." : "Llevas " + money(b.hoy) + " gastados hoy. Esta semana te pasaste " + money(-b.dispSemana) + " del gasto libre.") : "Llevas " + money(b.hoy) + " gastados hoy.");

// Texto para leer (Siri, Atajos, widget).
export function textLong(s, withMoney = true) {
  const out = [dot(s.label)];
  if (s.dues.length) out.push(dot("Pagos: " + list(s.dues, 4, (x) => x.n + (x.v ? " " + money(x.v) : "") + " " + x.when)));
  if (s.rems.length) out.push(dot("Recordatorios: " + list(s.rems, 4, (x) => x.h + " " + x.t)));
  if (s.tasks.length) out.push(dot("Tareas: " + list(s.tasks, 5, (x) => x.t + (x.h ? " a las " + x.h : "") + (x.tarde ? " (atrasada)" : ""))));
  if (s.plans.length) out.push(dot("Planes: " + list(s.plans, 3, (x) => x.t + (x.h ? " a las " + x.h : ""))));
  if (out.length === 1) out.push(s.sinFecha ? "Nada con fecha para " + (s.label.startsWith("Hoy") ? "hoy" : "mañana") + ". Tienes " + s.sinFecha + (s.sinFecha === 1 ? " tarea" : " tareas") + " sin fecha." : "Nada pendiente. Día libre.");
  if (withMoney) out.push(plata(s.b, s.plata));
  if (withMoney && s.racha && rachaLinea(s.racha)) out.push(rachaLinea(s.racha));
  return out.join("\n");
}

// Aviso corto de la mañana. null si no hay nada útil que decir.
export function pushMorning(s) {
  const lines = [];
  const hoyDues = s.dues.filter((x) => x.when !== "mañana");
  if (hoyDues.length) lines.push("💸 " + (hoyDues.some((x) => /^venc/.test(x.when)) ? "Pendiente: " : "Hoy pagas ") + list(hoyDues, 2, (x) => x.n + (x.v ? " " + money(x.v) : "")));
  const bits = [];
  if (s.rems.length) bits.push("⏰ " + s.rems.length + (s.rems.length === 1 ? " recordatorio" : " recordatorios"));
  if (s.tasks.length) bits.push("✅ " + s.tasks.length + (s.tasks.length === 1 ? " tarea" : " tareas"));
  if (s.plans.length) bits.push("💞 " + s.plans[0].t);
  if (bits.length) lines.push(bits.join(" · "));
  const rl = s.racha && s.racha.estado !== "nueva" && s.racha.estado !== "encendida" ? rachaLinea(s.racha) : ""; if (rl) lines.unshift(rl);
  if (s.plata !== null && s.plata !== undefined) lines.push("💰 Tienes " + money(s.plata));
  if (s.b.semanal) lines.push(s.b.dispSemana >= 0 ? "Te quedan " + money(s.b.dispSemana) + " libres esta semana" : "Esta semana vas pasado " + money(-s.b.dispSemana));
  if (!lines.length) return null;
  return { title: "☀️ " + s.label, body: lines.join("\n") };
}
