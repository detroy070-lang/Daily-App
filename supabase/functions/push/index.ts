// Daily App · Avisos (Web Push): recordatorios, resumen de buenos días, cierre del día, pagos que vencen y versículo.
// - La base de datos la llama cada 30 s con los recordatorios que ya tocan (cabecera x-cron).
// - Cada 15 min la base de datos la llama con mode=daily: resumen de buenos días (hora elegida, trae los pagos y la racha),
//   cierre del día (solo si no usaste la app hoy: «tu racha está en peligro»), pagos/deudas (8 a. m., si el resumen está apagado) y versículo.
//   Los avisos del día llevan el número de la racha para ponerlo en el ícono de la app.
// - La app la llama con la sesión de la persona para «Probar aviso».
// Las llaves VAPID viven en app_private.config y solo se leen con service_role.
import webpush from "npm:web-push@3.6.7";
import { createClient } from "jsr:@supabase/supabase-js@2";
import { VERSOS } from "./verses.js";

const SB = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
const CORS = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type", "Access-Control-Allow-Methods": "POST, OPTIONS" };
const json = (b: unknown, status = 200) => new Response(JSON.stringify(b), { status, headers: { ...CORS, "Content-Type": "application/json" } });

let cfg: Record<string, string> | null = null;
async function config() {
  if (cfg) return cfg;
  const { data, error } = await SB.rpc("push_config");
  if (error || !data) throw new Error("config");
  cfg = data as Record<string, string>;
  webpush.setVapidDetails("mailto:avisos@dailyapp-murex.vercel.app", cfg.vapid_public, cfg.vapid_private);
  return cfg;
}

type Msg = { endpoint: string; p256dh: string; auth: string; title?: string; body?: string; tag?: string; url?: string; badge?: number };

async function send(msgs: Msg[]) {
  let sent = 0, gone = 0, failed = 0; const errs: string[] = [];
  await Promise.all(msgs.map(async (m) => {
    try {
      await webpush.sendNotification(
        { endpoint: m.endpoint, keys: { p256dh: m.p256dh, auth: m.auth } },
        JSON.stringify({ title: m.title || "⏰ Recordatorio", body: m.body || "", tag: m.tag || "", url: m.url || "/#recordatorios", ...(typeof m.badge === "number" ? { badge: m.badge } : {}) }),
        { TTL: 3600, urgency: "high" },
      );
      sent++;
    } catch (e: any) {
      const code = e && e.statusCode;
      if (code === 404 || code === 410) { gone++; await SB.from("push_subs").delete().eq("endpoint", m.endpoint); }
      else { failed++; errs.push(String(code || (e && e.message) || e).slice(0, 120)); }
    }
  }));
  if (errs.length) console.error("push errors", errs);
  return { sent, gone, failed, errs: errs.slice(0, 3) };
}

// ---------- Avisos del día (no invasivos: máximo uno de pagos y uno de versículo al día, entre 7 a. m. y 9 p. m.) ----------
const money = (n: number) => "$\u00a0" + Math.round(n || 0).toLocaleString("es-CO");
function localParts(tz: string) {
  let f;
  try { f = new Intl.DateTimeFormat("en-CA", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(new Date()); }
  catch { f = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Bogota", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(new Date()); }
  const g = (t: string) => f.find((x) => x.type === t)!.value;
  const y = +g("year"), m = +g("month"), d = +g("day"), hh = +g("hour") % 24, mi = +g("minute");
  const ymd = (yy: number, mm: number, dd: number) => { const x = new Date(Date.UTC(yy, mm - 1, dd)); return x.toISOString().slice(0, 10); };
  const today = ymd(y, m, d), tomorrow = ymd(y, m, d + 1);
  const doy = Math.floor((Date.UTC(y, m - 1, d) - Date.UTC(y, 0, 0)) / 864e5);
  return { y, m, d, hh, mi, hm: String(hh).padStart(2, "0") + ":" + String(mi).padStart(2, "0"), today, tomorrow, doy };
}
function duesOf(a: any, L: ReturnType<typeof localParts>) {
  const out: { n: string; v: number; when: string }[] = [];
  const when = (f: string) => f === L.today ? "hoy" : f === L.tomorrow ? "mañana" : "";
  for (const p of a.pagos || []) { const w = when(p.fecha); if (!p.hecho && w) out.push({ n: p.nombre || "Pago", v: +p.valor || 0, when: w }); }
  for (const f of a.fijos || []) {
    for (const f0 of [L.today, L.tomorrow]) { const [yy, mm, dd] = f0.split("-").map(Number); const dim = new Date(Date.UTC(yy, mm, 0)).getUTCDate();
      const day = Math.min(+f.dia || 1, dim); const mk = f0.slice(0, 7);
      if (day === dd && !(f.pagado || {})[mk]) out.push({ n: f.nombre || "Pago", v: +f.valor || 0, when: when(f0) }); }
  }
  for (const d of a.deudas || []) { if (d.dir !== "debo") continue; const w = when(d.fecha || ""); const saldo = (+d.total || 0) - (d.abonos || []).reduce((s: number, z: any) => s + (+z.valor || 0), 0);
    if (w && saldo > 0) out.push({ n: "Deuda con " + (d.quien || "alguien"), v: saldo, when: w }); }
  return out.sort((x, z) => (x.when === "hoy" ? 0 : 1) - (z.when === "hoy" ? 0 : 1));
}
async function once(user: string, key: string) {
  const { error } = await SB.from("push_log").insert({ user_id: user, item_id: key, at: 0 });
  return !error;
}
// El resumen lo arma la API de la app en Vercel (tiene el cerebro de la app); aquí solo se pide con la clave interna.
async function resumenDe(user: string, tz: string, c: Record<string, string>) {
  const r = await fetch("https://dailyapp-murex.vercel.app/api/interno", { method: "POST", headers: { "Content-Type": "application/json", "x-cron": c.cron_secret }, body: JSON.stringify({ user, tz }) });
  if (!r.ok) throw new Error("api interno " + r.status);
  return await r.json() as { manana: { title: string; body: string } | null; anotadoHoy: number; racha?: { count: number; estado: string; prot: number; hoy: boolean } };
}
async function daily(c: Record<string, string>) {
  const { data: subs } = await SB.from("push_subs").select("endpoint,p256dh,auth,user_id,tz");
  const byUser = new Map<string, any[]>(); for (const s of subs || []) { if (!byUser.has(s.user_id)) byUser.set(s.user_id, []); byUser.get(s.user_id)!.push(s); }
  const msgs: Msg[] = []; let users = 0;
  for (const [user, list] of byUser) {
    const tz = list[0].tz || "America/Bogota";
    const L0 = localParts(tz);
    if (L0.hh < 7 || L0.hh >= 21) continue;
    const { data: doc } = await SB.from("items").select("data").eq("user_id", user).eq("col", "doc").eq("id", "app").maybeSingle();
    const a = (doc && doc.data) || {}; const nf = a.notif || {}; users++;
    let d: any = null; const data = async () => (d || (d = await resumenDe(user, tz, c)));
    try {
    // Buenos días: un solo aviso con lo de hoy (pagos incluidos). Encendido por defecto.
    const resumenOn = nf.resumen !== false;
    if (resumenOn && L0.hm >= (nf.resumenHora || "07:00") && L0.hh < 12 && await once(user, "aviso:resumen:" + L0.today)) {
      await once(user, "aviso:pagos:" + L0.today);
      const dd = await data(); const m = dd.manana; const rc = dd.racha;
      const badge = rc && rc.count > 0 && rc.estado !== "rota" ? rc.count : 0;
      if (m) for (const s of list) msgs.push({ ...s, title: m.title, body: m.body, tag: "resumen-" + L0.today, url: "/", badge });
    }
    // Pagos (8 a. m.) solo si el resumen está apagado.
    if (!resumenOn && nf.pagos !== false && L0.hh >= 8) {
      const dues = duesOf(a, L0);
      if (dues.length && await once(user, "aviso:pagos:" + L0.today)) {
        const hoy = dues.some((x) => x.when === "hoy");
        const body = dues.slice(0, 3).map((x) => x.n + (x.v ? " " + money(x.v) : "") + " · " + x.when).join("\n") + (dues.length > 3 ? "\ny " + (dues.length - 3) + " más" : "");
        for (const s of list) msgs.push({ ...s, title: hoy ? "💸 Hoy toca pagar" : "💸 Mañana toca pagar", body, tag: "pagos-" + L0.today, url: "/#plata" });
      }
    }
    // Cierre del día: solo si hoy no anotaste ningún movimiento. Encendido por defecto.
    if (nf.cierre !== false && L0.hm >= (nf.cierreHora || "20:00") && await once(user, "aviso:cierre:" + L0.today)) {
      const dd = await data(); const rc = dd.racha;
      if (!dd.anotadoHoy) {
        if (rc && rc.count > 0) for (const s of list) msgs.push({ ...s, title: "🔥 Tu racha de " + rc.count + (rc.count === 1 ? " día" : " días") + " está en peligro", body: "Anota algo antes de medianoche y la salvas." + (rc.prot > 0 ? " Si no, se congela con un protector ❄️." : " Si no, se rompe 💔."), tag: "cierre-" + L0.today, url: "/#anotar", badge: rc.count });
        else for (const s of list) msgs.push({ ...s, title: "🌙 ¿Gastaste algo hoy?", body: "Dímelo en un toque y queda anotado. Si no, ignora este aviso.", tag: "cierre-" + L0.today, url: "/#anotar" });
      }
    }
    if (nf.verso && L0.hm >= (nf.versoHora || "07:00") && await once(user, "aviso:verso:" + L0.today)) {
      const v = a.versoFijo && a.versoFijo.t ? [a.versoFijo.t, a.versoFijo.ref] : VERSOS[L0.doy % VERSOS.length];
      for (const s of list) msgs.push({ ...s, title: "📖 " + v[1], body: "«" + v[0] + "»", tag: "verso-" + L0.today, url: "/" });
    }
    } catch (e) { console.error("daily", user, e); }
  }
  return { users, ...(await send(msgs)) };
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return json({ error: "method" }, 405);
  try {
    const c = await config();
    const cron = req.headers.get("x-cron");
    if (cron) {
      if (cron !== c.cron_secret) return json({ error: "forbidden" }, 403);
      const body = await req.json().catch(() => ({}));
      if (body.mode === "daily") return json(await daily(c));
      const msgs: Msg[] = Array.isArray(body.msgs) ? body.msgs.slice(0, 500) : [];
      return json(await send(msgs));
    }
    // Prueba desde la app: solo a los teléfonos de quien la pide
    const jwt = (req.headers.get("Authorization") || "").replace(/^Bearer\s+/i, "");
    const { data: u } = await SB.auth.getUser(jwt);
    if (!u || !u.user) return json({ error: "auth" }, 401);
    const { data: subs } = await SB.from("push_subs").select("endpoint,p256dh,auth").eq("user_id", u.user.id);
    if (!subs || !subs.length) return json({ sent: 0, reason: "nosub" });
    return json(await send(subs.map((s: any) => ({ ...s, title: "Avisos activados ✅", body: "Así te van a llegar tus recordatorios.", tag: "prueba" }))));
  } catch (e) {
    console.error(e);
    return json({ error: "server" }, 500);
  }
});
