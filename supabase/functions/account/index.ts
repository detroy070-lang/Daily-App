// Daily use app SD · cuentas sin correos:
// - signup:  crea la cuenta ya confirmada y entrega un código de recuperación.
// - recover: con correo + código cambia la contraseña y entrega un código nuevo.
// - newcode: (con sesión) genera un código nuevo; el anterior deja de servir.
import { createClient } from "jsr:@supabase/supabase-js@2";

const SB = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false, autoRefreshToken: false } });
const CORS = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type", "Access-Control-Allow-Methods": "POST, OPTIONS" };
const json = (o: unknown, status = 200) => new Response(JSON.stringify(o), { status, headers: { ...CORS, "Content-Type": "application/json" } });
const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  let b: any = {}; try { b = await req.json(); } catch { return json({ ok: false, reason: "bad_request" }, 400); }
  try {
    if (b.action === "signup") {
      const email = String(b.email || "").trim().toLowerCase(), password = String(b.password || "");
      if (!EMAIL.test(email)) return json({ ok: false, reason: "email" });
      if (password.length < 8) return json({ ok: false, reason: "weak" });
      const { data: n } = await SB.rpc("signups_last_hour");
      if ((n || 0) > 40) return json({ ok: false, reason: "busy" });
      const { data, error } = await SB.auth.admin.createUser({ email, password, email_confirm: true });
      if (error) return json({ ok: false, reason: /already|registered|exists/i.test(error.message) ? "exists" : "error" });
      const { data: code, error: ce } = await SB.rpc("recovery_new", { p_user: data.user!.id });
      if (ce) throw ce;
      return json({ ok: true, code });
    }
    if (b.action === "recover") {
      const password = String(b.password || "");
      if (password.length < 8) return json({ ok: false, reason: "weak" });
      const { data: v, error } = await SB.rpc("recovery_verify", { p_email: String(b.email || ""), p_code: String(b.code || "") });
      if (error) throw error;
      if (!v || !v.ok) return json({ ok: false, reason: v?.reason || "invalid" });
      const { error: ue } = await SB.auth.admin.updateUserById(v.user_id, { password });
      if (ue) throw ue;
      const { data: code } = await SB.rpc("recovery_new", { p_user: v.user_id });
      return json({ ok: true, code });
    }
    if (b.action === "newcode") {
      const jwt = (req.headers.get("Authorization") || "").replace(/^Bearer\s+/i, "");
      const { data: u, error } = await SB.auth.getUser(jwt);
      if (error || !u?.user) return json({ ok: false, reason: "auth" }, 401);
      const { data: code, error: ce } = await SB.rpc("recovery_new", { p_user: u.user.id });
      if (ce) throw ce;
      return json({ ok: true, code });
    }
    return json({ ok: false, reason: "bad_request" }, 400);
  } catch (e) {
    console.error(e);
    return json({ ok: false, reason: "error" }, 500);
  }
});
