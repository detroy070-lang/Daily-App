// Daily use app SD · sincronizador de hojas de Google
// Toma la cola (app_private.sheet_outbox), agrupa por hoja y le pide al Apps Script
// que cree, comparta o actualice. Si algo falla, reintenta con espera creciente
// (1, 3, 9, 27, 81 min, 4 h, 12 h) y tras 8 intentos lo deja en "error" y avisa.
import { createClient } from "jsr:@supabase/supabase-js@2";

const SB = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
const json = (o: unknown, status = 200) => new Response(JSON.stringify(o), { status, headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, content-type, apikey, x-client-info" } });

type Job = { id: number; target_type: "user" | "couple"; target_id: string; op: "setup" | "sync" | "rebuild" | "share"; mov_id: string | null; mov_user: string | null; attempts: number };
type Member = { user_id: string; name: string; email: string };

let CFG: { apps_url?: string; apps_token?: string } = {};

async function apps(action: string, body: Record<string, unknown>) {
  if (!CFG.apps_url || !CFG.apps_token) throw new Error("not_configured: falta la dirección del Apps Script");
  const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), 55000);
  let r: Response;
  try { r = await fetch(CFG.apps_url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...body, action, token: CFG.apps_token }), redirect: "follow", signal: ctl.signal }); }
  catch (e) { throw new Error("network: " + String(e).slice(0, 200)); }
  finally { clearTimeout(t); }
  const txt = await r.text(); let j: any;
  try { j = JSON.parse(txt); } catch { throw new Error("bad_response " + r.status + ": " + txt.slice(0, 150)); }
  if (!j.ok) { const e = new Error((j.code || "error") + ": " + (j.message || "")); (e as any).code = j.code; throw e; }
  return j;
}

const rowOf = (id: string, d: any, quien: string) => ({
  id, fecha: d.fecha, concepto: d.concepto, tipo: d.tipo, cat: d.cat, bolsillo: d.bolsillo || "", medio: d.medio || "",
  quien, valor: Number(d.valor) || 0, compartido: !!d.compartido,
});

async function allMovs(members: Member[], onlyShared: boolean) {
  const out: any[] = [];
  for (const m of members) {
    for (let from = 0; ; from += 1000) {
      let q = SB.from("items").select("id,data").eq("user_id", m.user_id).eq("col", "movs").range(from, from + 999);
      if (onlyShared) q = q.eq("data->>compartido", "true");
      const { data, error } = await q; if (error) throw new Error("db: " + error.message);
      for (const r of data || []) if (r.data && r.data.fecha && r.data.tipo) out.push(rowOf(r.id, r.data, m.name));
      if (!data || data.length < 1000) break;
    }
  }
  return out;
}

async function processTarget(type: "user" | "couple", tid: string, jobs: Job[]) {
  const ids = jobs.map(j => j.id);
  try {
    const { data: tgt, error: te } = await SB.rpc("sheets_target", { p_type: type, p_id: tid });
    if (te) throw new Error("db: " + te.message);
    const members: Member[] = (tgt && tgt.members) || [];
    const link = !(tgt && tgt.private);
    if (!members.length) { await SB.rpc("sheets_finish", { p_ids: ids, p_ok: true }); return { type, tid, skipped: "sin miembros" }; }
    if (type === "couple" && members.length < 2) {
      // La pareja se deshizo: solo actualizar quién puede ver la hoja que ya existe.
      const { data: row } = await SB.from("sheets").select("*").eq("target_type", type).eq("target_id", tid).maybeSingle();
      if (row && row.spreadsheet_id) await apps("share", { id: row.spreadsheet_id, emails: members.map(m => m.email), kind: type, link });
      await SB.rpc("sheets_finish", { p_ids: ids, p_ok: true }); return { type, tid, shared: members.length };
    }
    const emails = members.map(m => m.email);
    const title = type === "user" ? "Mi economía · " + members[0].name + " · Daily use app SD" : "Economía de pareja · " + members.map(m => m.name).join(" y ") + " · Daily use app SD";
    let { data: row } = await SB.from("sheets").select("*").eq("target_type", type).eq("target_id", tid).maybeSingle();

    const ensure = async (force = false) => {
      await SB.from("sheets").upsert({ target_type: type, target_id: tid, status: "creating", updated_at: new Date().toISOString() });
      const r = await apps("setup", { key: type + ":" + tid, kind: type, title, emails, names: members.map(m => m.name), force, link });
      const up = { target_type: type, target_id: tid, spreadsheet_id: r.id, url: r.url, status: "ok", shared_with: r.shared || emails, last_error: null, updated_at: new Date().toISOString() };
      await SB.from("sheets").upsert(up); row = up as any; return !r.existed;
    };

    let rebuild = jobs.some(j => j.op === "rebuild");
    if (!row || !row.spreadsheet_id || row.status === "missing") { await ensure(row && row.status === "missing"); rebuild = true; }
    else if (jobs.some(j => j.op === "setup" || j.op === "share")) {
      const r = await apps("share", { id: row.spreadsheet_id, emails, kind: type, link });
      await SB.from("sheets").update({ shared_with: r.shared, updated_at: new Date().toISOString() }).eq("target_type", type).eq("target_id", tid);
    }

    const run = async () => {
      if (rebuild) { const rows = await allMovs(members, type === "couple"); return apps("replaceAll", { id: row!.spreadsheet_id, rows }); }
      const syncs = jobs.filter(j => j.op === "sync" && j.mov_id && j.mov_user);
      if (!syncs.length) return { ok: true };
      const uniq = new Map<string, Job>(); for (const j of syncs) uniq.set(j.mov_user + "/" + j.mov_id, j);
      const upserts: any[] = [], deletes: string[] = [];
      for (const j of uniq.values()) {
        const mem = members.find(m => m.user_id === j.mov_user);
        const { data: it } = await SB.from("items").select("id,data").eq("user_id", j.mov_user!).eq("col", "movs").eq("id", j.mov_id!).maybeSingle();
        const ok = it && it.data && it.data.fecha && it.data.tipo && mem && (type === "user" || it.data.compartido === true);
        if (ok) upserts.push(rowOf(it!.id, it!.data, mem!.name)); else deletes.push(j.mov_id!);
      }
      return apps("apply", { id: row!.spreadsheet_id, upserts, deletes });
    };

    let res;
    try { res = await run(); }
    catch (e) {
      if ((e as any).code !== "not_found") throw e;
      // La hoja fue borrada o se perdió: se crea otra igual y se vuelve a llenar.
      await SB.from("sheets").update({ status: "missing" }).eq("target_type", type).eq("target_id", tid);
      await ensure(true); rebuild = true; res = await run();
    }
    await SB.from("sheets").update({ status: "ok", last_sync_at: new Date().toISOString(), last_error: null }).eq("target_type", type).eq("target_id", tid);
    await SB.rpc("sheets_finish", { p_ids: ids, p_ok: true });
    return { type, tid, jobs: ids.length, res };
  } catch (e) {
    const msg = String((e as any)?.message || e);
    await SB.rpc("sheets_finish", { p_ids: ids, p_ok: false, p_err: msg });
    await SB.from("sheets").update({ last_error: msg.slice(0, 300), updated_at: new Date().toISOString() }).eq("target_type", type).eq("target_id", tid);
    return { type, tid, error: msg };
  }
}

async function maybeAlert() {
  const { data: due } = await SB.rpc("sheets_alert_due");
  if (!due || !due.send) return;
  try { await apps("alert", { errors: due.errors, detail: due.detail }); } catch { /* el aviso no debe frenar la cola */ }
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return json({ ok: true });
  const { data: cfg } = await SB.rpc("sheets_config"); CFG = cfg || {};
  let body: any = {}; try { body = await req.json(); } catch { /* sin cuerpo */ }
  if (body && body.ping) { try { const r = await apps("ping", {}); return json({ ok: true, apps: r }); } catch (e) { return json({ ok: false, error: String(e) }, 200); } }
  const results: unknown[] = []; const started = Date.now();
  for (let round = 0; round < 5 && Date.now() - started < 90000; round++) {
    const { data: jobs, error } = await SB.rpc("sheets_claim", { n: 60 });
    if (error) return json({ ok: false, error: error.message }, 500);
    if (!jobs || !jobs.length) break;
    const groups = new Map<string, Job[]>();
    for (const j of jobs as Job[]) { const k = j.target_type + ":" + j.target_id; if (!groups.has(k)) groups.set(k, []); groups.get(k)!.push(j); }
    // Primero las hojas personales, luego las de pareja.
    const order = [...groups.entries()].sort((a, b) => (a[0] < b[0] ? 1 : -1));
    for (const [k, js] of order) { const [t, id] = k.split(":"); results.push(await processTarget(t as any, id, js)); }
  }
  await maybeAlert();
  return json({ ok: true, results });
});
