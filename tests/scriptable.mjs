// Corre el widget de Scriptable (widget/scriptable.js) con un Scriptable de mentiras, para los distintos estados de la racha.
import { readFileSync } from 'node:fs';
const root = new URL('..', import.meta.url).pathname;
const src = readFileSync(root + 'widget/scriptable.js', 'utf8').split('__LLAVE__').join('dc_TEST').split('__ORIGEN__').join('https://x.app');
const out = { errors: [] };
function runtime(json, family, fail) {
  const texts = [], files = {}; let widget = null, url = null;
  class Stack { constructor() { this.kids = []; } layoutHorizontally() {} layoutVertically() {} centerAlignContent() {} addSpacer() {} addStack() { const s = new Stack(); this.kids.push(s); return s; } addText(t) { const o = { text: String(t) }; texts.push(o.text); return o; } addImage(i) { return { image: i }; } setPadding() {} }
  class ListWidget extends Stack { presentMedium() { widget = this; } }
  class Request { constructor(u) { url = u; } async loadJSON() { if (fail) throw new Error('offline'); return json; } }
  const FileManager = { local: () => ({ documentsDirectory: () => '/d', joinPath: (a, b) => a + '/' + b, writeString: (p, s) => { files[p] = s; }, readString: p => files[p], fileExists: p => p in files }) };
  function Color(h, a) { this.h = h; this.a = a; } Color.white = () => new Color('#fff');
  const g = { ListWidget, Request, FileManager, Color, LinearGradient: function () {}, Point: function (x, y) { this.x = x; this.y = y; }, Size: function (w, h) { this.w = w; this.h = h; },
    Font: new Proxy({}, { get: () => (n) => ({ n }) }), SFSymbol: { named: n => ({ image: { sym: n } }) }, config: { runsInWidget: true, widgetFamily: family },
    Script: { setWidget: w => { widget = w; }, complete: () => {} } };
  return { g, get: () => ({ widget, texts, url, files }) };
}
async function run(json, family = 'medium', fail = false, pre) {
  const rt = runtime(json, family, fail); if (pre) pre(rt);
  const fn = new (Object.getPrototypeOf(async function () {}).constructor)(...Object.keys(rt.g), src);
  await fn(...Object.values(rt.g)); return rt.get();
}
const base = (r, h = {}) => ({ ok: true, racha: Object.assign({ count: 5, estado: 'encendida', prot: 1, hoy: true, record: 9, rota: 0 }, r), hoy: Object.assign({ pagos: 1, pago: 'Arriendo', rems: 1, tareas: 2, proximo: '3:00 p. m. · Llamar a mamá', libre: 120000, gastado: 15000 }, h), at: 1 });
try {
  let r = await run(base({}));
  out.encendida = r.texts.includes('5') && r.texts.includes('días seguidos') && r.texts.some(t => /Arriendo/.test(t)) && r.texts.some(t => /Libre semana: \$120/.test(t)) && /api\/widget\?k=dc_TEST/.test(r.url) && /run-shortcut\?name=Abrir%20Daily%20App/.test(r.widget.url);
  r = await run(base({ estado: 'pendiente', hoy: false }), 'small');
  out.pendientePequeno = r.texts.includes('5') && r.texts.includes('¡Anota algo hoy!') && !r.texts.some(t => /Arriendo/.test(t));
  r = await run(base({ estado: 'congelada', hoy: false })); out.congelada = r.texts.includes('Congelada ❄️');
  r = await run(base({ estado: 'rota', count: 0, rota: 8 })); out.rota = r.texts.includes('Empieza otra hoy');
  r = await run(base({ count: 1 })); out.dia1 = r.texts.includes('¡Racha encendida!');
  r = await run(base({}, { libre: -5000 })); out.pasado = r.texts.some(t => /Te pasaste: \$5/.test(t));
  r = await run({ ok: false, texto: 'Esta llave no sirve.' }); out.llaveMala = r.texts.includes('Esta llave no sirve.');
  // sin conexión: usa lo último guardado
  const first = await run(base({ count: 7 }));
  r = await run(null, 'medium', true, rt => { const f = rt.get().files; Object.assign(f, first.files); });
  out.sinConexion = r.texts.includes('7') && r.texts.includes('sin conexión');
} catch (e) { out.errors.push(String(e && e.stack || e).slice(0, 300)); }
console.log(JSON.stringify(out));
