// Daily use app SD · Avisos de recordatorios (Web Push).
// - La base de datos la llama cada 30 s con los recordatorios que ya tocan (cabecera x-cron).
// - La app la llama con la sesión de la persona para «Probar aviso».
// Las llaves VAPID viven en app_private.config y solo se leen con service_role.
import webpush from "npm:web-push@3.6.7";
import { createClient } from "jsr:@supabase/supabase-js@2";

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

type Msg = { endpoint: string; p256dh: string; auth: string; title?: string; body?: string; tag?: string };

async function send(msgs: Msg[]) {
  let sent = 0, gone = 0, failed = 0; const errs: string[] = [];
  await Promise.all(msgs.map(async (m) => {
    try {
      await webpush.sendNotification(
        { endpoint: m.endpoint, keys: { p256dh: m.p256dh, auth: m.auth } },
        JSON.stringify({ title: m.title || "⏰ Recordatorio", body: m.body || "", tag: m.tag || "", url: "/#recordatorios" }),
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

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return json({ error: "method" }, 405);
  try {
    const c = await config();
    const cron = req.headers.get("x-cron");
    if (cron) {
      if (cron !== c.cron_secret) return json({ error: "forbidden" }, 403);
      const body = await req.json().catch(() => ({}));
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
