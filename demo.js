// Demo de Daily App solo para ver el diseño: guarda datos de ejemplo en este navegador, sin cuenta ni nube.
// /demo muestra un día ya planeado; /demo?vacio=1 muestra la primera vez del día (sin plan).
(function () {
  try {
    const p = new URLSearchParams(location.search), vacio = p.has('vacio'), d = new Date();
    const ymd = x => x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0');
    const t = ymd(d), mk = t.slice(0, 7), dia = n => ymd(new Date(d.getFullYear(), d.getMonth(), d.getDate() - n));
    const key = 'dua-v1', marca = 'demo3-' + t + (vacio ? '-v' : '') + (p.has('claro') ? '-c' : '');
    if (localStorage.getItem('da-demo') === marca) return;
    const id = s => s + Math.random().toString(36).slice(2, 8);
    const tareas = vacio ? [] : [
      { id: id('t'), texto: 'Gimnasio', fecha: t, hora: '06:00', hasta: '07:00', dura: 60, tipo: 'si', hecho: true, top: t, cuando: '' },
      { id: id('t'), texto: 'Propuesta Luxor', fecha: t, hora: '10:00', hasta: '12:00', dura: 120, tipo: 'si', hecho: false, top: t, cuando: '' },
      { id: id('t'), texto: 'Llamada con Lucas', fecha: t, hora: '15:00', hasta: '15:30', dura: 30, tipo: 'quiero', hecho: false, top: t, cuando: '' },
      { id: id('t'), texto: 'Pagar internet', fecha: t, hora: '', hasta: '', dura: 0, tipo: 'si', hecho: false, top: t, cuando: 'En la noche' }];
    const movs = [
      { id: id('m'), fecha: dia(0), concepto: 'Almuerzo', tipo: 'Gasto', cat: 'Comida', valor: 18000, at: Date.now() - 36e5 },
      { id: id('m'), fecha: dia(1), concepto: 'Gasolina', tipo: 'Gasto', cat: 'Transporte', valor: 25000, at: Date.now() - 864e5 },
      { id: id('m'), fecha: dia(2), concepto: 'Mercado', tipo: 'Gasto', cat: 'Hogar', valor: 180000, at: Date.now() - 2 * 864e5 },
      { id: id('m'), fecha: mk + '-01', concepto: 'Sueldo', tipo: 'Ingreso', cat: 'Otros', valor: 3200000, at: Date.now() - 5 * 864e5 }];
    const habits = {}; habits[t] = { agua: 3, ini: 4, ahora: 4, caraAt: Date.now() - 4 * 36e5 }; habits[dia(1)] = { agua: 8, entreno: true, ini: 3, fin: 4 }; habits[dia(2)] = { agua: 6, ini: 5, fin: 2 };
    const app = { v: 2, theme: p.has('claro') ? 'niebla' : 'noche', name: 'Daniel', onboarded: true, helpSeen: true, ingresoMensual: 3200000, tasks: tareas, habits,
      spaces: [{ id: 'plata', tpl: 'plata', on: true }, { id: 'movimiento', tpl: 'movimiento', on: true }, { id: 'agenda', tpl: 'agenda', on: true }, { id: 'xemo', tpl: 'emociones', on: true }],
      fijos: [{ id: 'f1', nombre: 'Arriendo', valor: 900000, dia: 1, pagado: { [mk]: true }, cat: 'Hogar' }, { id: 'f2', nombre: 'Internet', valor: 89900, dia: 22, pagado: {}, cat: 'Servicios' }, { id: 'f3', nombre: 'Comida del perro', valor: 150000, dia: 28, pagado: {}, cat: 'Hogar' }],
      gym: { dias: { 1: 'Pecho', 2: 'Espalda', 3: 'Pierna', 4: 'Superior', 5: 'Inferior', 6: 'Descanso', 0: 'Descanso' }, hx: '06:00', aviso: 'mensaje', res: {},
        hoy: { fecha: t, r: 'Pecho', hx: String(d.getHours()).padStart(2, '0') + (d.getMinutes() >= 30 ? ':30' : ':00') } },
      gota: vacio ? [] : [{ de: 'g', tx: 'Hola, Daniel. ¿Cómo va el día?' }, { de: 'yo', tx: 'almorcé 20 mil y ya fui al gym' },
        { de: 'g', tx: '¡Bien ahí! Ya lo anoté.', cards: [{ tx: 'Anoté −$20.000 · Comida', u: 'demo' }, { tx: 'Anoté Entreno hecho' }] },
        { de: 'yo', tx: 'hoy estoy un poco cansado' }, { de: 'g', tx: 'Normal después de un día así. ¿Dormiste bien anoche?', cards: [{ tx: 'Anoté cómo te sientes: 🙂' }] }],
      planAt: vacio ? {} : { [t]: new Date(d.getFullYear(), d.getMonth(), d.getDate(), 7).getTime() } };
    localStorage.setItem(key, JSON.stringify({ app, movs, recs: [], shared: [], log: [], rems: [] }));
    localStorage.setItem('da-demo', marca); localStorage.removeItem('da-plan-pop');
  } catch (e) {}
})();
// Solo para revisar pantallas: ?w=390 simula el ancho de un iPhone; ?a=nombre abre esa hoja al cargar.
(function () {
  const p = new URLSearchParams(location.search), w = +p.get('w'), a = p.get('a'), v = p.get('v');
  if (w) { const s = document.createElement('style'); s.textContent = 'html{background:#000}body{width:' + w + 'px;height:844px;margin:0 auto;transform:translateZ(0);overflow-y:auto;overflow-x:hidden;position:relative}'; document.head.appendChild(s); }
  if (!a) return;
  window.DA_SIN_POP = true; window.DA_SIN_BURBUJA = true;
  const ir = () => { const e = document.getElementById('entrada'); if (e) e.click(); setTimeout(() => { const b = document.createElement('button'); b.dataset.a = a; if (v) { b.dataset.v = v; b.dataset.id = v; } b.style.display = 'none'; document.body.appendChild(b); b.click(); b.remove(); }, 700); };
  addEventListener('load', () => setTimeout(ir, 400));
})();
