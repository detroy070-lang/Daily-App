// Daily App · /api/voz — transcribe una nota de voz (audio → texto) sin exponer ninguna clave en el navegador.
//   GET  /api/voz  → { enabled } (si el servidor tiene un proveedor configurado)
//   POST /api/voz  → cuerpo = audio (audio/mp4, audio/webm, audio/ogg, audio/wav, audio/mpeg); cabecera «Authorization: Bearer <sesión de Supabase>»
// Variables de entorno (Vercel): GROQ_API_KEY (plan gratis, sin tarjeta) u OPENAI_API_KEY (de pago) para activar; VOZ_PROVIDER («groq» u «openai»; si no se pone, se usa el que tenga clave, groq primero); VOZ_MODEL (opcional); VOZ_MAX_DIA (por defecto 60).
// Privacidad: el audio solo pasa por memoria; no se guarda ni se escribe en los registros (ni audio ni texto).
const SB_URL = "https://ozxjcgqubbszfnehduik.supabase.co";
const SB_ANON = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im96eGpjZ3F1YmJzemZuZWhkdWlrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYxNDU3NjgsImV4cCI6MjExMTcyMTc2OH0.rkMqAPi0kJ0AISL_ugwmvAr2bPGpbojXdCcJYQ";
const MAX_BYTES = 4 * 1024 * 1024; // el límite de una función de Vercel es 4,5 MB
const TIPOS = { "audio/mp4": "m4a", "audio/x-m4a": "m4a", "audio/aac": "m4a", "audio/webm": "webm", "audio/ogg": "ogg", "audio/wav": "wav", "audio/x-wav": "wav", "audio/mpeg": "mp3" };
// Pista de vocabulario para que reconozca plata colombiana, categorías y nombres de medios de pago.
const PISTA = "Notas de voz de una app de organización personal en Colombia: gasté cincuenta mil pesos, diez lucas, un palo, mil quinientos, Nequi, Daviplata, Bancolombia, arriendo, mercado, gasolina, almuerzo, recuérdame mañana a las ocho de la mañana.";

export const estado = { usos: new Map(), fetch: (...a) => fetch(...a) }; // para pruebas
const diaKey = () => new Date().toISOString().slice(0, 10);
function limite(uid) { const max = +process.env.VOZ_MAX_DIA || 60, k = uid + "|" + diaKey(); const n = (estado.usos.get(k) || 0) + 1;
  if (estado.usos.size > 5000) estado.usos.clear(); estado.usos.set(k, n); return n > max; }
const out = (res, status, data) => { res.setHeader("Cache-Control", "no-store"); res.setHeader("Content-Type", "application/json; charset=utf-8"); res.status(status).send(JSON.stringify(data)); };
async function leer(req) {
  if (Buffer.isBuffer(req.body)) return req.body;
  const parts = []; let total = 0;
  for await (const c of req) { total += c.length; if (total > MAX_BYTES + 1024) return null; parts.push(c); }
  return Buffer.concat(parts);
}
async function usuario(token) {
  const r = await estado.fetch(SB_URL + "/auth/v1/user", { headers: { apikey: SB_ANON, Authorization: "Bearer " + token } });
  if (!r.ok) return null; const u = await r.json(); return u && u.id ? u.id : null;
}
const PROV = {
  groq: { url: "https://api.groq.com/openai/v1/audio/transcriptions", model: "whisper-large-v3-turbo", env: "GROQ_API_KEY" },
  openai: { url: "https://api.openai.com/v1/audio/transcriptions", model: "gpt-4o-mini-transcribe", env: "OPENAI_API_KEY" }
};
function elegir() {
  const forz = (process.env.VOZ_PROVIDER || "").toLowerCase();
  const orden = forz && PROV[forz] ? [forz] : ["groq", "openai"];
  for (const n of orden) { const k = process.env[PROV[n].env] || ""; if (k) return { n, key: k, ...PROV[n] }; }
  return null;
}
async function transcribir(buf, tipo, p) {
  const fd = new FormData();
  fd.append("file", new Blob([buf], { type: tipo }), "voz." + (TIPOS[tipo] || "m4a"));
  fd.append("model", process.env.VOZ_MODEL || p.model); fd.append("language", "es"); fd.append("prompt", PISTA); fd.append("temperature", "0");
  const r = await estado.fetch(p.url, { method: "POST", headers: { Authorization: "Bearer " + p.key }, body: fd });
  if (!r.ok) throw new Error("proveedor " + r.status); // sin cuerpo: puede traer datos del usuario
  const j = await r.json(); return String(j.text || "").trim();
}
export default async function handler(req, res) {
  try {
    const prov = elegir(), activo = !!prov;
    if (req.method === "GET") return out(res, 200, { enabled: activo });
    if (req.method !== "POST") return out(res, 405, { error: "metodo" });
    if (!activo) return out(res, 501, { error: "sin_proveedor" });
    const token = String(req.headers.authorization || "").replace(/^Bearer\s+/i, "").trim();
    if (!token) return out(res, 401, { error: "sesion" });
    const tipo = String(req.headers["content-type"] || "").split(";")[0].trim().toLowerCase();
    if (!TIPOS[tipo]) return out(res, 415, { error: "formato" });
    const largo = +req.headers["content-length"] || 0;
    if (largo > MAX_BYTES) return out(res, 413, { error: "grande" });
    const uid = await usuario(token); if (!uid) return out(res, 401, { error: "sesion" });
    const buf = await leer(req);
    if (!buf || buf.length > MAX_BYTES) return out(res, 413, { error: "grande" });
    if (buf.length < 1500) return out(res, 422, { error: "vacio" }); // casi sin audio: no se paga la transcripción
    if (limite(uid)) return out(res, 429, { error: "limite" });
    const text = await transcribir(buf, tipo, prov);
    return out(res, 200, { text });
  } catch (e) { console.error("voz", e && e.message ? String(e.message).slice(0, 80) : "error"); return out(res, 502, { error: "proveedor" }); }
}
