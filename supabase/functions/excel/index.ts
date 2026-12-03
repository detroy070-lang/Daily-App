// Daily use app SD · "Mi hoja": genera el Excel al momento con los datos de la persona.
// El enlace lleva una firma que vence en 1 hora (la app lo renueva sola).
// ?s=<firma>            → Mi economía (todo lo de la persona)
// ?t=pareja&s=<firma>   → Economía de pareja (gastos «de los dos» de ambos)
import ExcelJS from "npm:exceljs@4.4.0";
import { createClient } from "jsr:@supabase/supabase-js@2";
import { buildBook } from "./book.js";

const SB = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
const msg = (t: string, status = 404) => new Response(t, { status, headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" } });
const safe = (s: string) => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) || "hoja";

async function movsOf(userId: string, onlyShared: boolean) {
  const out: any[] = [];
  for (let from = 0; ; from += 1000) {
    let q = SB.from("items").select("id,data").eq("user_id", userId).eq("col", "movs").range(from, from + 999);
    if (onlyShared) q = q.eq("data->>compartido", "true");
    const { data, error } = await q; if (error) throw error;
    for (const r of data || []) if (r.data && r.data.fecha && r.data.tipo) out.push(r.data);
    if (!data || data.length < 1000) break;
  }
  return out;
}

Deno.serve(async (req) => {
  try {
    const u = new URL(req.url);
    const s = u.searchParams.get("s") || "";
    const pareja = u.searchParams.get("t") === "pareja";
    if (!s) return msg("Este enlace ya no funciona. Abre tu hoja desde el botón «Mi hoja» de la app (los enlaces ahora vencen en 1 hora para proteger tus datos).");
    const { data: own, error } = await SB.rpc("sheet_owner_signed", { p_token: s, p_kind: pareja ? "pareja" : "user" });
    if (error) throw error;
    if (own && own.error === "expired") return msg("Este enlace venció (duran 1 hora para proteger tus datos). Vuelve a tocar «Mi hoja» en la app y se abre al día.", 410);
    if (!own || own.error || !own.me) return msg("Este enlace no es válido. Abre tu hoja desde el botón «Mi hoja» de la app.");
    if (pareja && !own.couple) return msg("Todavía no hay pareja unida. Cuando tu pareja use tu código en Nosotros, aquí verán sus gastos «de los dos».");
    const members = pareja ? own.couple : [own.me];
    const rows: any[] = [];
    for (const m of members) for (const d of await movsOf(m.user_id, pareja)) rows.push({ ...d, quien: m.name });
    let plan = null;
    if (!pareja) { const { data: doc } = await SB.from("items").select("data").eq("user_id", own.me.user_id).eq("col", "doc").eq("id", "app").maybeSingle();
      const a = (doc && doc.data) || {}; plan = { pagos: a.pagos || [], fijos: a.fijos || [], deudas: a.deudas || [] }; }
    const wb = buildBook(ExcelJS, { kind: pareja ? "couple" : "user", names: members.map((m: any) => m.name), rows, plan });
    const buf = await wb.xlsx.writeBuffer();
    const name = pareja ? "Economia-de-pareja" : "Mi-economia-" + safe(own.me.name);
    return new Response(buf, { status: 200, headers: {
      "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "Content-Disposition": `inline; filename="${name}.xlsx"`,
      "Cache-Control": "no-store, private", "X-Robots-Tag": "noindex", "Referrer-Policy": "no-referrer", "X-Content-Type-Options": "nosniff",
    } });
  } catch (e) {
    console.error(e);
    return msg("No se pudo armar tu hoja en este momento. Intenta de nuevo en un minuto.", 500);
  }
});
