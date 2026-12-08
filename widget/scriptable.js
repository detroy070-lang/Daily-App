// Daily App · Widget de racha 🔥 para iPhone (app Scriptable)
// Muestra tu racha y lo de hoy en la pantalla de inicio. Al tocarlo abre Daily App (con el atajo «Abrir Daily App»).
// Cópialo desde Daily App › Ajustes › Siri, widgets y calendario (ya viene con tu llave de solo lectura).

const LLAVE = "__LLAVE__";            // llave de calendario (dc_…): solo sirve para ver, no para anotar
const API = "__ORIGEN__/api/widget?k=" + LLAVE;
// Al tocar: corre tu atajo «Abrir Daily App» (abre la app del ícono). Si prefieres dictar, cambia el nombre por "Apunta esto".
const AL_TOCAR = "shortcuts://run-shortcut?name=" + encodeURIComponent("Abrir Daily App");

const fm = FileManager.local();
const CACHE = fm.joinPath(fm.documentsDirectory(), "daily-app-widget.json");

async function datos() {
  try {
    const r = new Request(API); r.timeoutInterval = 12;
    const j = await r.loadJSON();
    if (j && j.racha) { fm.writeString(CACHE, JSON.stringify(j)); return j; }
    return { error: (j && j.texto) || "Revisa tu llave" };
  } catch (e) {
    if (fm.fileExists(CACHE)) { try { const j = JSON.parse(fm.readString(CACHE)); j.viejo = true; return j; } catch (x) {} }
    return { error: "Sin conexión" };
  }
}

const COLORES = {
  encendida: ["#ff4d1a", "#ffb627"], pendiente: ["#2b2f38", "#4a4f5a"], congelada: ["#1f6fb8", "#6cc8ff"],
  rota: ["#24262c", "#3a3d45"], nueva: ["#24262c", "#3a3d45"]
};
const dinero = (n) => "$" + Math.round(n || 0).toLocaleString("es-CO");

function frase(r) {
  if (r.estado === "encendida") return r.count === 1 ? "¡Racha encendida!" : "días seguidos";
  if (r.estado === "pendiente") return "¡Anota algo hoy!";
  if (r.estado === "congelada") return "Congelada ❄️";
  if (r.estado === "rota") return "Empieza otra hoy";
  return "Empieza tu racha";
}

function fuego(stack, r, tam) {
  const sym = SFSymbol.named(r.estado === "congelada" ? "snowflake" : "flame.fill");
  const img = stack.addImage(sym.image);
  img.imageSize = new Size(tam, tam);
  img.tintColor = r.estado === "encendida" ? new Color("#fff4c2") : r.estado === "congelada" ? Color.white() : new Color("#9aa0ab");
}

async function crear() {
  const d = await datos();
  const w = new ListWidget();
  w.url = AL_TOCAR;
  w.refreshAfterDate = new Date(Date.now() + 30 * 60 * 1000);
  w.setPadding(14, 14, 12, 14);
  if (d.error) {
    w.backgroundColor = new Color("#24262c");
    const t = w.addText("Daily App"); t.font = Font.boldSystemFont(15); t.textColor = Color.white();
    w.addSpacer(6);
    const e = w.addText(d.error); e.font = Font.systemFont(12); e.textColor = new Color("#c9ccd3");
    return w;
  }
  const r = d.racha, h = d.hoy || {};
  const g = new LinearGradient(); const c = COLORES[r.estado] || COLORES.nueva;
  g.colors = [new Color(c[0]), new Color(c[1])]; g.locations = [0, 1]; g.startPoint = new Point(0, 1); g.endPoint = new Point(1, 0);
  w.backgroundGradient = g;
  const blanco = Color.white(), suave = new Color("#ffffff", 0.82);
  const familia = config.widgetFamily || "small";

  const fila = w.addStack(); fila.layoutHorizontally(); fila.centerAlignContent();
  const izq = fila.addStack(); izq.layoutVertically();
  const top = izq.addStack(); top.layoutHorizontally(); top.centerAlignContent();
  fuego(top, r, familia === "small" ? 30 : 34);
  top.addSpacer(6);
  const n = top.addText(r.count > 0 ? String(r.count) : r.estado === "rota" ? "0" : "–");
  n.font = Font.heavyRoundedSystemFont(familia === "small" ? 38 : 42); n.textColor = blanco; n.minimumScaleFactor = 0.6;
  izq.addSpacer(2);
  const f = izq.addText(frase(r)); f.font = Font.semiboldRoundedSystemFont(13); f.textColor = suave; f.lineLimit = 1; f.minimumScaleFactor = 0.7;

  if (familia !== "small") {
    fila.addSpacer(14);
    const der = fila.addStack(); der.layoutVertically();
    const linea = (txt) => { const t = der.addText(txt); t.font = Font.mediumSystemFont(12.5); t.textColor = blanco; t.lineLimit = 1; t.minimumScaleFactor = 0.75; der.addSpacer(3); };
    if (h.pagos) linea("💸 Hoy pagas " + h.pago + (h.pagos > 1 ? " y " + (h.pagos - 1) + " más" : ""));
    if (h.proximo) linea("⏰ " + h.proximo);
    if (h.tareas) linea("✅ " + h.tareas + (h.tareas === 1 ? " tarea" : " tareas"));
    if (h.libre !== null && h.libre !== undefined) linea((h.libre >= 0 ? "💚 Libre semana: " : "⚠️ Te pasaste: ") + dinero(Math.abs(h.libre)));
    else linea("🧾 Hoy: " + dinero(h.gastado));
    fila.addSpacer();
  } else fila.addSpacer();

  w.addSpacer();
  const pie = w.addStack(); pie.layoutHorizontally(); pie.centerAlignContent();
  const p = pie.addText((r.prot ? "❄️".repeat(r.prot) + "  " : "") + (r.record > r.count ? "Récord " + r.record : ""));
  p.font = Font.mediumSystemFont(11); p.textColor = suave;
  pie.addSpacer();
  const mic = pie.addText("🎙"); mic.font = Font.systemFont(14);
  if (d.viejo) { w.addSpacer(2); const v = w.addText("sin conexión"); v.font = Font.systemFont(9); v.textColor = suave; }
  return w;
}

const widget = await crear();
if (config.runsInWidget) Script.setWidget(widget);
else await widget.presentMedium();
Script.complete();
