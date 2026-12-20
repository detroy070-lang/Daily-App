{
/* ================= Content ================= */
const VERSOS = [
  ['Todo lo puedo en Cristo que me fortalece.', 'Filipenses 4:13', 'Hoy no tienes que poder con todo de una vez. Solo con lo de hoy.'],
  ['Jehová es mi pastor; nada me faltará.', 'Salmos 23:1', 'Lo que necesitas para este día ya está cubierto.'],
  ['Fíate de Jehová de todo tu corazón, Y no estribes en tu prudencia.', 'Proverbios 3:5', 'Planea con cuidado, y suelta lo que no depende de ti.'],
  ['Mira que te mando que te esfuerces y seas valiente: no temas ni desmayes, porque Jehová tu Dios será contigo en donde quiera que fueres.', 'Josué 1:9', 'El esfuerzo de hoy cuenta, aunque nadie lo vea.'],
  ['Este es el día que hizo Jehová: Nos gozaremos y alegraremos en él.', 'Salmos 118:24', 'Busca hoy una razón concreta para agradecer.'],
  ['Encomienda á Jehová tus obras, Y tus pensamientos serán afirmados.', 'Proverbios 16:3', 'Empieza por la tarea más importante y entrégala bien hecha.'],
  ['Así que, no os congojéis por el día de mañana; que el día de mañana traerá su fatiga: basta al día su afán.', 'Mateo 6:34', 'Una cosa a la vez. Mañana tendrá su propio plan.'],
  ['Dios es nuestro amparo y fortaleza, Nuestro pronto auxilio en las tribulaciones.', 'Salmos 46:1', 'Si el día se pone difícil, no estás solo.'],
  ['Todas vuestras cosas sean hechas con caridad.', '1 Corintios 16:14', 'Hoy trata con paciencia a quien tengas cerca.']
];
const INTENC = ['Hoy cuido mi plata: cada peso tiene un propósito.', 'Hoy cumplo lo que me prometí, aunque sea en pequeño.', 'Hoy elijo la calma antes de responder.', 'Hoy avanzo un paso hacia la vida que estoy construyendo.', 'Hoy soy constante, no perfecto.', 'Hoy agradezco lo que tengo mientras trabajo por lo que viene.', 'Hoy mi cuerpo y mi mente reciben lo que necesitan.'];
const PASOS = ['Leer 10 minutos antes del celular', 'Escribir 3 cosas por las que agradeces', 'Estirar 5 minutos', 'Ordenar un espacio pequeño de la casa', 'Llamar o escribir a alguien que quieres', 'Revisar los gastos de ayer en 2 minutos', 'Caminar 10 minutos sin el celular', 'Tomar un vaso de agua al despertar'];
const OWNER_SHEET = '1Yd2bj__hmQdQTRVxNvgCKjFooz24szkfjpbgjmuuD7M';
const CATS = ['Hogar', 'Servicios', 'Transporte', 'Comida', 'Gustos', 'Salud', 'Deudas', 'Otros'];
const CATS_ING = ['Salario', 'Trabajo extra', 'Otros ingresos'];
const MEDIOS = ['', 'Efectivo', 'Nequi', 'Daviplata', 'Bre-B', 'Tarjeta débito', 'Tarjeta crédito', 'Banco'];
const METAS_MOV = { fuerza: 'Ganar fuerza', correr: 'Correr', caminar: 'Caminar y moverme', deporte: 'Hacer deporte', suave: 'Moverme suave' };
const MAX_SP = 8, HOME_SP = 6;

/* ================= Spaces ================= */
const CORE = {
  movimiento: { nombre: 'Movimiento', c: 'coral', icon: 'mov', desc: 'Ejercicio, agua y pasos' },
  plata: { nombre: 'Plata', c: 'menta', icon: 'plata', desc: 'Gastos, ahorro y plan del mes' },
  agenda: { nombre: 'Agenda', c: 'cielo', icon: 'agenda', desc: 'Tareas y recordatorios' },
  nosotros: { nombre: 'Nosotros', c: 'lila', icon: 'nos', desc: 'Planes y cuentas en pareja' }
};
const TPL = {
  hogar: { nombre: 'Hogar', c: 'ambar', icon: 'home', desc: 'Mercado, aseo y arreglos', kw: /\b(mercado|aseo|lavar|limpiar|comprar|arreglar|casa|leche|pan|huevos|jabon|detergente|bombillo)\b/,
    blocks: [{ id: 'mercado', type: 'check', title: 'Lista de mercado', kw: /\b(comprar|leche|pan|huevos|arroz|jabon|detergente|papel|mercado|fruta|carne|pollo)\b/ }, { id: 'casa', type: 'check', title: 'Pendientes de la casa', kw: /\b(lavar|limpiar|arreglar|aseo|ordenar|bombillo|pintar)\b/ }] },
  descanso: { nombre: 'Descanso', c: 'lila', icon: 'moon', desc: 'Dormir mejor', kw: /\b(dormir|dormi|acostarme|sueno|siesta)\b/,
    blocks: [{ id: 'horas', type: 'daily', title: 'Horas dormidas', unit: 'h', meta: 7, input: 'number', kw: /\bdorm/ }, { id: 'hora', type: 'daily', title: 'Hora de acostarme', input: 'time', kw: /\bme acoste\b/ }] },
  comida: { nombre: 'Comida', c: 'coral', icon: 'food', desc: 'Cocinar más en casa', kw: /\b(cocine|cocinar|receta|menu|comi en casa|almorce en casa)\b/,
    blocks: [{ id: 'casa', type: 'daily', title: 'Comidas en casa', meta: 2, input: 'count', kw: /\b(cocine|comi en casa|almorce en casa|cene en casa)\b/ }, { id: 'menu', type: 'check', title: 'Menú de la semana', kw: /\b(menu|receta|preparar)\b/ }] },
  aprender: { nombre: 'Aprender', c: 'cielo', icon: 'book', desc: 'Estudio, idiomas y lectura', kw: /\b(estudiar|estudie|clase|curso|leer|lei|leccion|ingles|portugues|aprender)\b/,
    blocks: [{ id: 'min', type: 'daily', title: 'Minutos de estudio', unit: 'min', meta: 20, input: 'number', kw: /\b(estudie|lei|practique|aprendi|clase)\b/ }, { id: 'temas', type: 'check', title: 'Temas por estudiar', kw: /\b(estudiar|repasar|leer|curso|leccion)\b/ }] },
  trabajo: { nombre: 'Trabajo extra', c: 'menta', icon: 'brief', desc: 'Clientes, proyectos y cobros', kw: /\b(cliente|entregar|proyecto|cobrar|factura|cuenta de cobro|diseno|freelance)\b/,
    blocks: [{ id: 'proy', type: 'check', title: 'Proyectos', kw: /\b(entregar|proyecto|diseno|editar|cliente)\b/ }, { id: 'cobros', type: 'due', title: 'Cobros pendientes', money: true, kw: /\b(cobrar|cuenta de cobro|factura|me deben)\b/ }] },
  mente: { nombre: 'Mente', c: 'lila', icon: 'leaf', desc: 'Calma, gratitud y ánimo', kw: /\b(agradezco|gratitud|animo|me siento|ansiedad|calma|medite)\b/,
    blocks: [{ id: 'animo', type: 'daily', title: 'Ánimo del día', input: 'scale', kw: /\b(animo|me siento)\b/ }, { id: 'gratitud', type: 'note', title: 'Gratitud', kw: /\b(agradezco|gratitud|gracias por)\b/ }] },
  vehiculo: { nombre: 'Vehículo', c: 'ambar', icon: 'moto', desc: 'SOAT, tecnomecánica y mantenimiento', kw: /\b(moto|carro|soat|tecnomecanica|tecno|aceite|llanta|revision|kilometraje|gasolina|mantenimiento)\b/,
    blocks: [{ id: 'venc', type: 'due', title: 'Vencimientos y mantenimiento', warn: 15, seed: ['SOAT', 'Tecnomecánica', 'Cambio de aceite'], kw: /\b(soat|tecno|tecnomecanica|aceite|llanta|revision|mantenimiento|impuesto)\b/ }, { id: 'km', type: 'daily', title: 'Kilometraje', unit: 'km', input: 'number', last: true, kw: /\b(kilometraje|odometro|km)\b/ }] },
  mascota: { nombre: 'Mascota', c: 'menta', icon: 'paw', desc: 'Vacunas, comida y veterinario', kw: /\b(perro|perrita|gato|gata|mascota|veterinari|vacuna|desparasit|concentrado|paseo del perro)\b/,
    blocks: [{ id: 'cuidados', type: 'due', title: 'Vacunas y cuidados', warn: 7, seed: ['Vacunas', 'Desparasitación'], kw: /\b(vacuna|desparasit|veterinari|bano|peluqueria)\b/ }, { id: 'notas', type: 'note', title: 'Notas' }] },
  salud: { nombre: 'Salud', c: 'cielo', icon: 'heart', desc: 'Citas, pastillas y deporte', kw: /\b(cita|medico|odontolog|eps|examen|laboratorio|control|pastilla|medicamento)\b/,
    tabs: [['salud', 'Salud', ['citas', 'meds', 'notas']], ['deporte', 'Deporte', ['rutina']]],
    blocks: [{ id: 'citas', type: 'due', title: 'Citas médicas y exámenes', warn: 3, kw: /\b(cita|medico|odontolog|eps|examen|laboratorio|control)\b/ }, { id: 'meds', type: 'meds', title: 'Pastillas' }, { id: 'rutina', type: 'rutina', title: 'Mi deporte' }, { id: 'notas', type: 'note', title: 'Preguntas para la próxima cita' }] },
  emociones: { nombre: 'Emociones', c: 'lila', icon: 'smile', desc: 'Cómo te sientes cada día', kw: /\b(me siento|feliz|triste|ansios|estresad|enojad|cansad|tranquil)\b/,
    blocks: [{ id: 'animo', type: 'mood', title: '¿Cómo te sientes hoy?' }, { id: 'paso', type: 'note', title: '¿Qué pasó hoy? (opcional)' }] },
  habitos: { nombre: 'Hábitos', c: 'ambar', icon: 'spark', desc: 'Empezar o dejar algo', kw: /\b(habito|todos los dias|dejar de|empezar a)\b/,
    blocks: [{ id: 'h', type: 'yesno', title: 'Mis hábitos', seed: ['Leer 10 minutos'] }] },
  documentos: { nombre: 'Documentos', c: 'coral', icon: 'doc', desc: 'Que nada se venza', kw: /\b(pasaporte|licencia|cedula|renovar|visa|documento)\b/,
    blocks: [{ id: 'venc', type: 'due', title: 'Vencimientos', warn: 30, seed: ['Licencia de conducción', 'Pasaporte'], kw: /\b(pasaporte|licencia|cedula|renovar|visa|documento)\b/ }] }
};
const NEEDS = [['plata', 'Ordenar mi plata'], ['movimiento', 'Hacer ejercicio'], ['agenda', 'Organizar mi día'], ['nosotros', 'Mi relación de pareja'], ['hogar', 'La casa al día'], ['descanso', 'Dormir mejor'], ['comida', 'Comer más en casa'], ['aprender', 'Aprender algo'], ['trabajo', 'Trabajos extra y clientes'], ['mente', 'Tener más calma'], ['vehiculo', 'Mi moto o carro'], ['mascota', 'Mi mascota'], ['salud', 'Salud: citas, pastillas y deporte'], ['emociones', 'Saber cómo me siento'], ['habitos', 'Crear hábitos'], ['documentos', 'Que no se me venza nada']];
const BEHAV = [
  ['vehiculo', /\b(moto|gasolina|soat|tecnomecanica|aceite|llanta|parqueadero|peaje)\b/, 2, 'registraste gastos de moto o transporte'],
  ['mascota', /\b(perro|perrita|gato|gata|mascota|veterinari|concentrado|vacuna)\b/, 1, 'mencionaste a tu mascota'],
  ['hogar', /\b(mercado|aseo|lavar|limpiar|arreglar|supermercado)\b/, 3, 'tienes varias cosas de la casa'],
  ['comida', /\b(domicilio|domicilios|rappi|restaurante|corrientazo)\b/, 3, 'pediste varios domicilios este mes'],
  ['aprender', /\b(estudiar|clase|curso|leer|ingles|portugues|examen de)\b/, 2, 'agendaste estudio varias veces'],
  ['trabajo', /\b(cliente|entregar|proyecto|cobrar|diseno|freelance)\b/, 2, 'tienes trabajos o cobros de clientes'],
  ['descanso', /\b(levantarme|dormir|acostarme|despertarme)\b/, 3, 'te pones metas de sueño seguido'],
  ['salud', /\b(cita|medico|odontologo|eps|examen|drogueria)\b/, 2, 'tienes citas o gastos de salud'],
  ['documentos', /\b(pasaporte|licencia|cedula|renovar|visa)\b/, 1, 'mencionaste documentos por renovar']
];
const spDef = sp => CORE[sp.tpl] || TPL[sp.tpl] || { nombre: sp.nombre, c: 'cielo', icon: 'spark', blocks: [] };
const isCore = sp => !!CORE[sp.tpl];

/* ================= State ================= */
const DEF = () => ({ v: 2, theme: 'auto', name: '', ingresoMensual: 0, plan: { fijos: 50, libre: 30, ahorro: 20 }, topes: { Hogar: 900000, Servicios: 250000, Transporte: 200000, Comida: 400000, Gustos: 200000, Salud: 100000, Deudas: 300000, Otros: 100000 },
  tasks: [], habits: {}, metas: [], fijos: [], pagos: [], deudas: [], msg: { on: true, visto: '' }, sheet: { id: '', on: false }, movMeta: 'fuerza', aguaMeta: 8, pasosMeta: 8000,
  spaces: null, dismissedSp: [], onboarded: false,
  prefs: { rapido: true }, home: { hoy: true, rec: true, atajos: true, compacto: false, color: 'menta' }, notif: { pagos: true, verso: false, versoHora: '07:00', resumen: true, resumenHora: '07:00', cierre: true, cierreHora: '20:00' }, versoFijo: null });
const S = { rems: [], pushSub: false, app: DEF(), movs: [], recs: [], shared: [], log: [], uid: null, myName: '', names: {}, mode: 'memory', pend: [], sheetErr: '', loaded: false, notice: '', lastSaved: 0, q: '', qf: 'todo' };
const $ = s => document.querySelector(s);
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const today = () => new Date();
const T = () => L.ymd(today());
const uidGen = p => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const merge = x => { const o = Object.assign(DEF(), x || {}); const d = DEF(); for (const k of ['plan', 'topes', 'msg', 'sheet', 'prefs', 'home', 'notif']) o[k] = Object.assign(d[k], o[k]); return o; };
const ICON = {
  gear: '<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6"/><path d="M12 17.2v.1"/>',
  phone: '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
  bell: '<path d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>',
  mov: '<path d="M6.5 6.5v11M17.5 6.5v11M3 9.5v5M21 9.5v5M6.5 12h11"/>', plata: '<rect x="3" y="6" width="18" height="13" rx="3"/><path d="M3 10h18M16 14h2"/>',
  agenda: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>', nos: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
  home: '<path d="M4 11l8-7 8 7v9H4z"/><path d="M10 20v-5h4v5"/>', moon: '<path d="M20 15A8 8 0 1 1 9 4a7 7 0 0 0 11 11z"/>', food: '<path d="M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M17 3c-2 2-3 5-3 8h3v10"/>',
  book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/>', brief: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
  leaf: '<path d="M5 19c0-8 6-14 15-14 0 9-6 15-14 15"/><path d="M5 19l7-7"/>', moto: '<circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/><path d="M6 17l4-7h5l3 7M10 10l-1-3H7"/>',
  paw: '<circle cx="7" cy="9" r="2"/><circle cx="12" cy="6" r="2"/><circle cx="17" cy="9" r="2"/><path d="M8 17c0-3 2-5 4-5s4 2 4 5a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2z"/>',
  heart: '<path d="M3 12h4l2-4 3 8 2-4h7"/>', smile: '<circle cx="12" cy="12" r="9"/><path d="M8.5 14.5c1 1.3 2.2 2 3.5 2s2.5-.7 3.5-2M9 10h.01M15 10h.01"/>', pill: '<path d="M10.5 20.5a5 5 0 0 1-7-7l6-6a5 5 0 0 1 7 7z"/><path d="M8.5 8.5l7 7"/>', spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6"/>', doc: '<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h5"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h10"/>', back: '<path d="M15 6l-6 6 6 6"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>', trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
  check: '<path d="M5 12l5 5 9-10"/>', edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/>', sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5"/>',
  db: '<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3"/>', plus: '<path d="M12 5v14M5 12h14"/>', chev: '<path d="M9 6l6 6-6 6"/>'
};
const ic = (k, color) => '<svg viewBox="0 0 24 24" fill="none" stroke="' + (color || 'currentColor') + '" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICON[k] || ICON.spark) + '</svg>';
const ring = (pct, c, size = 40, sw = 5) => { const r = (size - sw) / 2, C = 2 * Math.PI * r, p = Math.max(0, Math.min(1, pct || 0)); return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 ' + size + ' ' + size + '" role="img" aria-label="' + Math.round(p * 100) + ' por ciento" style="flex:none"><g transform="rotate(-90 ' + size / 2 + ' ' + size / 2 + ')" fill="none" stroke-width="' + sw + '" stroke-linecap="round"><circle cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" style="stroke:rgb(var(--' + c + '))" stroke-opacity=".22"/><circle cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" style="stroke:rgb(var(--' + c + '))" stroke-dasharray="' + (C * p).toFixed(1) + ' ' + C.toFixed(1) + '"/></g></svg>'; };
const barPct = (v, max) => max > 0 ? Math.max(0, Math.min(100, v / max * 100)) : 0;
const num = v => { const n = parseInt(String(v).replace(/[^\d]/g, ''), 10); return isNaN(n) ? 0 : n; };
const daysTo = d => d ? Math.round((L.fromYmd(d) - L.fromYmd(T())) / 864e5) : null;
const ownSpaces = () => S.app.spaces || [];
const sharedSpaceDocs = () => S.shared.filter(x => x.kind === 'space' && x.sp && x.sp.id);
const isShared = spId => sharedSpaceDocs().some(x => x.sp.id === spId);
const spaces = () => { const own = ownSpaces().map(x => isShared(x.id) ? Object.assign({}, x, { shared: true }) : x); const ids = new Set(own.map(x => x.id)); const hid = S.app.hiddenShared || [];
  return own.concat(sharedSpaceDocs().filter(x => !ids.has(x.sp.id) && !hid.includes(x.sp.id)).map(x => ({ id: x.sp.id, tpl: x.sp.tpl, nombre: x.sp.nombre, on: true, shared: true, foreign: true, by: x.by }))); };
function recomputeRecs() { if (S.mode !== 'db') return; const sh = S.shared.filter(x => x.kind === 'rec' && x.rec && x.rec.id).map(x => x.rec); const ids = new Set(sh.map(r => r.id)); S.recs = (S._recsPriv || []).filter(r => !ids.has(r.id)).concat(sh); }
const findSp = id => spaces().find(x => x.id === id);

/* ================= Storage ================= */
let DB = null, USER = null, DICT = null, DL = null, MCP = null;
const LS = { get() { try { return JSON.parse(localStorage.getItem('dua-v1') || 'null'); } catch (e) { return null; } }, set(v) { try { localStorage.setItem('dua-v1', JSON.stringify(v)); S.lastSaved = Date.now(); } catch (e) { S.notice = 'Este navegador no deja guardar más datos. Exporta un respaldo.'; } } };
const local = () => S.mode !== 'db';
function saveLocal() { if (local()) LS.set({ app: S.app, movs: S.movs, recs: S.recs, shared: S.shared, log: S.log, rems: S.rems }); }
// opt.base(): la última versión que este aparato vio en el servidor; opt.done(): qué hacer si al subir se unieron cambios de otro aparato.
function saver(path, body, opt) { let t = null, busy = false, again = false;
  const flush = async () => { t = null; if (busy) { again = true; return; } busy = true;
    try { const j = JSON.stringify(body()); if (path().endsWith('/app')) S.appSeen = j;
      const r = await DB.doc(path()).set(JSON.parse(j), opt ? { base: opt.base() || '' } : undefined);
      if (opt && r && r.data !== undefined) opt.done(j, r.data, r.merged); S.lastSaved = Date.now(); } catch (e) { dbErr(e); }
    busy = false; if (again) { again = false; flush(); } };
  return { save() { if (local()) { saveLocal(); return; } clearTimeout(t); t = setTimeout(flush, 500); }, pending: () => busy || !!t }; }
const plain = v => JSON.parse(JSON.stringify(v));
const sortLog = a => a.slice().sort((x, z) => (z.at || 0) - (x.at || 0)).slice(0, 300);
// Dos aparatos con la misma cuenta (o Siri) no se borran cosas: lo que llegó de otro lado se une con lo de aquí.
const appSaver = saver(() => 'data/users/' + S.uid + '/app', () => { const cut = L.ymd(L.addDays(today(), -60)); S.app.tasks = S.app.tasks.filter(k => !k.hecho || !k.fecha || k.fecha >= cut); return S.app; },
  { base: () => S.appBase, done: (sent, data, merged) => { const dj = JSON.stringify(data); S.appBase = dj; S.appSeen = dj; if (merged) { S.app = merge(L.merge3(merge(JSON.parse(sent)), plain(S.app), merge(data))); renderSoon(); } } });
const logSaver = saver(() => 'data/users/' + S.uid + '/log', () => ({ items: sortLog(S.log) }),
  { base: () => S.logBase, done: (sent, data, merged) => { S.logBase = JSON.stringify(data); if (merged) { S.log = sortLog(L.merge3(JSON.parse(sent), { items: S.log }, data).items || []); rachaSoon(); } } });
function onRemoteApp(d) { const j = JSON.stringify(d); S.appSeen = j; const T0 = merge(d);
  // ¿hay cambios de aquí que aún no llegan al servidor? Se unen con los de allá en vez de perderse.
  const mine = plain(S.app), B = S.appBase !== undefined ? merge(JSON.parse(S.appBase || '{}')) : null;
  const keep = B && JSON.stringify(mine) !== JSON.stringify(B);
  S.app = keep ? merge(L.merge3(B, mine, T0)) : T0; S.appBase = j; if (keep && JSON.stringify(S.app) !== JSON.stringify(T0)) saveApp(); }
function onRemoteLog(d) { const items = (d.items || []).slice(); const B = S.logBase !== undefined ? JSON.parse(S.logBase || '{"items":[]}') : null;
  const keep = B && JSON.stringify(sortLog(S.log)) !== JSON.stringify(sortLog(B.items || []));
  S.log = sortLog(keep ? (L.merge3(B, { items: S.log }, { items }).items || []) : items); S.logBase = JSON.stringify(d); if (keep) logSaver.save(); }
let RSOON = 0; function renderSoon() { if (RSOON) return; RSOON = setTimeout(() => { RSOON = 0; render(); }, 16); }
const saveApp = () => appSaver.save();
const col = n => DB.doc('data/users/' + S.uid + '/app').collection(n);
async function put(kind, x) { if (local()) { saveLocal(); return; } if (kind === 'recs' && x && isShared(x.sp)) { kind = 'shared'; x = { id: 'rec_' + x.id, kind: 'rec', rec: x, by: S.uid }; } try { await (kind === 'shared' ? DB.collection('pareja') : col(kind)).doc(x.id).set(JSON.parse(JSON.stringify(x))); S.lastSaved = Date.now(); } catch (e) { dbErr(e); } }
async function del(kind, id) { if (local()) { saveLocal(); return; } if (kind === 'recs' && S.shared.some(z => z.id === 'rec_' + id)) { kind = 'shared'; id = 'rec_' + id; } try { await (kind === 'shared' ? DB.collection('pareja') : col(kind)).doc(id).delete(); S.lastSaved = Date.now(); } catch (e) { dbErr(e); } }
function logEv(tx) { S.log.unshift({ at: Date.now(), tx: String(tx).slice(0, 140) }); if (S.log.length > 300) S.log.length = 300; logSaver.save(); rachaSoon(); }
function dbErr(e) { const c = e && e.code; S.notice = c === 'quota_exceeded' ? 'La base de datos está llena. Exporta un respaldo y borra registros viejos en Mis datos.' : c === 'invalid_argument' ? 'La nube no aceptó un cambio. Quedó guardado en este celular y lo vuelvo a intentar solo.' : c === 'revoked' ? 'Se perdió el acceso a los datos. Lo que anotaste quedó en este celular: recarga la página para subirlo.' : 'No se pudo subir a la nube. Quedó guardado en este celular y lo vuelvo a intentar solo.'; render(); }

async function init() {
  const lc = LS.get();
  const useLocal = () => { if (lc) { S.app = merge(lc.app); S.movs = lc.movs || []; S.recs = lc.recs || []; S.shared = lc.shared || []; S.log = lc.log || []; S.rems = lc.rems || []; } S.mode = 'local'; ready(); };
  const C = window.claude && window.claude.use ? window.claude : null;
  if (!C) { useLocal(); return; }
  try {
    [DB, USER] = await Promise.all([C.use('db'), C.use('user')]);
    C.use('dictation').then(d => { DICT = d; setupMic(); }).catch(() => { DICT = null; setupMic(); });
    C.use('downloads').then(d => { DL = d; render(); }).catch(() => {});
    C.use('mcp').then(m => { MCP = m; render(); }).catch(() => {});
    S.uid = USER ? await USER.id() : null;
  } catch (e) { DB = null; }
  if (!DB || !S.uid) { useLocal(); S.notice = 'Sin sesión: los datos se guardan solo en este navegador.'; render(); return; }
  S.mode = 'db';
  try { const me = await USER.me(); S.myName = (me && me.name) || ''; S.names[S.uid] = S.myName; } catch (e) {}
  let got = 0; const need = 5; const seen = {};
  const mark = k => { if (seen[k]) return; seen[k] = 1; if (++got === need) { clearTimeout(slow); ready(); } };
  const slow = setTimeout(() => { S.notice = 'Los datos tardan en llegar. Revisa tu conexión.'; ready(); }, 10000);
  const appRef = DB.doc('data/users/' + S.uid + '/app');
  appRef.onSnapshot(snap => { if (snap.exists) { const d = snap.data(); if (!appSaver.pending() && JSON.stringify(d) !== S.appSeen) onRemoteApp(d); } else if (!snap.metadata.fromCache) maybeOwner();
    if (!snap.metadata.fromCache) mark('app'); renderSoon(); }, e => { dbErr(e); mark('app'); });
  DB.doc('data/users/' + S.uid + '/log').onSnapshot(snap => { if (snap.exists && !logSaver.pending()) { const d = snap.data(); if (JSON.stringify(d) !== S.logBase) { onRemoteLog(d); rachaSoon(); } } if (!snap.metadata.fromCache) mark('log'); }, () => mark('log'));
  col('movs').orderBy('fecha', 'desc').limit(3000).onSnapshot(q => { S.movs = q.docs.map(d => Object.assign({}, d.data(), { id: d.id })); if (!q.metadata.fromCache) mark('movs'); renderSoon(); }, e => { dbErr(e); mark('movs'); });
  col('recs').limit(2000).onSnapshot(q => { S._recsPriv = q.docs.map(d => Object.assign({}, d.data(), { id: d.id })); recomputeRecs(); if (!q.metadata.fromCache) mark('recs'); renderSoon(); }, e => { dbErr(e); mark('recs'); });
  col('rem').limit(1000).onSnapshot(q => { S.rems = q.docs.map(d => Object.assign({}, d.data(), { id: d.id })); renderSoon(); }, () => {});
  DB.collection('pareja').onSnapshot(q => { S.shared = q.docs.map(d => Object.assign({}, d.data(), { id: d.id })); recomputeRecs(); resolveNames(); if (!q.metadata.fromCache) mark('pareja'); renderSoon(); }, () => mark('pareja'));
}
async function maybeOwner() { try { if (USER && await USER.isOwner() && !S.app.sheet.id) { S.app.sheet.id = OWNER_SHEET; S.app.sheet.on = true; saveApp(); render(); } } catch (e) {} }
async function resolveNames() { if (!USER || !USER.profiles) return; const ids = [...new Set(S.shared.map(x => x.by).filter(Boolean))].filter(i => !(i in S.names)); if (!ids.length) return;
  try { const ps = await USER.profiles(ids); for (const i of ids) S.names[i] = (ps[i] && ps[i].name) || ''; render(); } catch (e) {} }
function ready() { if (S.loaded) return; S.loaded = true; if (S.mode !== 'db' && window.DA_ENTRADA) window.DA_ENTRADA(); if (/[?&]instalar=1/.test(location.search)) { try { history.replaceState(null, '', location.pathname + location.hash); } catch (e) {} setTimeout(() => whenFree(() => { if (!installed() && !$('#shade').classList.contains('open')) installSheet(); }), 900); } setInterval(remTick, 10000); setTimeout(remTick, 1500); setTimeout(goAnotar, 400); setTimeout(() => cargarIdeas().then(() => { if (ideasNuevas().length && !$('#shade').classList.contains('open')) render(); }), 1600); document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') cargarIdeas(true).then(() => { if (ideasNuevas().length && !$('#shade').classList.contains('open')) render(); }); }); setTimeout(rachaRun, 1300); setTimeout(() => whenFree(() => { const pc = lsGet('da-pareja'); if (pc && S.mode === 'db') parejaInvite(pc); }), 1100); setTimeout(checkPush, 1200); setTimeout(refreshSheets, 800); setInterval(() => { if (document.visibilityState === 'visible') refreshSheets(); }, 60000); const i = $('#capIn'); i.disabled = false; i.placeholder = 'Escribe o toca para hablar'; applyTheme();
  if (!S.app.spaces) { const used = S.movs.length + S.app.tasks.length; if (used) { S.app.spaces = ['plata', 'agenda', 'movimiento', 'nosotros'].map(t => ({ id: t, tpl: t, on: true })); saveApp(); } }
  render(); if (!S.app.spaces) onboardSheet(); }

/* ================= Theme ================= */
function applyTheme() { let t = S.app.theme; if (t === 'auto') { const vt = document.documentElement.dataset.theme; t = vt === 'light' ? 'niebla' : vt === 'dark' ? 'noche' : (matchMedia('(prefers-color-scheme: light)').matches ? 'niebla' : 'noche'); }
  document.documentElement.setAttribute('data-t', t); const tc = document.querySelector('meta[name=theme-color]'); if (tc) tc.setAttribute('content', { noche: '#101417', grafito: '#1C1D22', niebla: '#EDF0F5', arena: '#F4EEE6' }[t] || '#101417');
  const c = { noche: [['teal', -190, -170], ['ambar', 150, 470]], grafito: [['cielo', -120, -100], ['lila', 200, 300], ['menta', -80, 600]], niebla: [['cielo', -120, -100], ['coral', 200, 220], ['menta', -60, 580]], arena: [['ambar', -120, -100], ['coral', 200, 260], ['menta', -60, 600]] }[t];
  $('#orbs').innerHTML = c.map(([k, x, y]) => '<span style="left:' + x + 'px;top:' + y + 'px;background:radial-gradient(circle,rgba(var(--' + k + '),var(--orb)) 0%,rgba(var(--' + k + '),0) 70%)"></span>').join(''); }
try { matchMedia('(prefers-color-scheme: light)').addEventListener('change', applyTheme); } catch (e) {}
new MutationObserver(applyTheme).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

/* ================= Generic space data ================= */
const recsOf = (sp, b, k) => S.recs.filter(r => r.sp === sp && r.b === b && (!k || r.k === k));
const dailyId = (sp, b, d) => sp + '_' + b + '_' + d;
const dailyVal = (sp, b, d) => { const r = S.recs.find(x => x.id === dailyId(sp, b, d)); return r ? r.v : null; };
function setDaily(sp, b, d, v) { const id = dailyId(sp, b, d); let r = S.recs.find(x => x.id === id);
  if (v === null || v === '' || (typeof v === 'number' && isNaN(v))) { if (r) { S.recs = S.recs.filter(x => x !== r); del('recs', id); } return; }
  if (!r) { r = { id, sp, b, k: 'daily', d, v, at: Date.now() }; S.recs.push(r); } else { r.v = v; r.at = Date.now(); } put('recs', r); }
function addRec(sp, b, k, fields) { const r = Object.assign({ id: uidGen('r'), sp, b, k, at: Date.now() }, fields); S.recs.push(r); put('recs', r); return r; }
function createSpace(tpl) {
  if (ownSpaces().some(x => x.tpl === tpl)) return findSp(ownSpaces().find(x => x.tpl === tpl).id);
  const sp = { id: CORE[tpl] ? tpl : uidGen('x'), tpl, on: true };
  S.app.spaces = ownSpaces().concat([sp]);
  if (TPL[tpl]) for (const b of TPL[tpl].blocks) for (const t of b.seed || []) addRec(sp.id, b.id, b.type === 'yesno' ? 'habit' : 'item', { t, d: '', h: false });
  logEv('Creaste el espacio ' + spDef(sp).nombre); return sp;
}
function spaceSummary(sp) {
  const d = spDef(sp), t = T();
  if (!d.blocks || !d.blocks.length) return { num: '', sub: d.desc || '' };
  const mb = d.blocks.find(b => b.type === 'mood'); if (mb) { const a = ANIMO[dailyVal(sp.id, mb.id, t)]; let n = 0; for (let i = 0; i < 7; i++) if (ANIMO[dailyVal(sp.id, mb.id, L.ymd(L.addDays(today(), -i)))]) n++;
    return { num: a ? a[1] + ' ' + a[2] : '¿Cómo vas?', sub: a ? 'así te sientes hoy' : 'toca un emoji', pct: n / 7 }; }
  const rb = d.blocks.find(b => b.type === 'rutina'), ds = dosisHoy(sp);
  if ((rb && sp.rut) || ds.length) { const sem = rb && sp.rut ? rutSemana(sp) : [], plan = sem.filter(x => x.r), hechos = plan.filter(x => x.v === 1).length, hoy = rb && rutHoy(sp), v = hoy ? dailyVal(sp.id, rb.id, t) : null, tom = ds.filter(x => x.ok).length;
    const total = plan.length + ds.length, pct = total ? (hechos + tom) / total : null;
    const num = hoy ? (v === 1 ? 'Cumpliste' : v === 0 ? 'Hoy no' : 'Hoy: ' + hoy) : ds.length ? tom + ' de ' + ds.length : hechos + ' de ' + plan.length;
    const sub = hoy ? (v === 1 ? hoy.toLowerCase() + ' hecho' : 'toca ' + hoy.toLowerCase()) : ds.length ? 'pastillas hoy' : 'entrenos esta semana';
    return { num, sub, pct }; }
  for (const b of d.blocks) {
    if (b.type === 'due') { const it = recsOf(sp.id, b.id, 'item').filter(x => !x.h); const dated = it.filter(x => x.d).sort((a, z) => a.d.localeCompare(z.d));
      if (dated[0]) { const k = daysTo(dated[0].d); return { num: k < 0 ? 'Vencido' : k === 0 ? 'Hoy' : k + (k === 1 ? ' día' : ' días'), sub: dated[0].t, warn: k <= (b.warn || 3) }; }
      if (it.length) return { num: 'Fechas', sub: 'pon las fechas de ' + it.length + (it.length === 1 ? ' pendiente' : ' pendientes') }; }
  }
  const b = d.blocks[0];
  if (b.type === 'check') { const it = recsOf(sp.id, b.id, 'item'); const p = it.filter(x => !x.h).length; return p ? { num: String(p), sub: (p === 1 ? 'pendiente · ' : 'pendientes · ') + b.title.toLowerCase() } : { num: 'Al día', sub: b.title.toLowerCase() }; }
  if (b.type === 'daily') { const v = dailyVal(sp.id, b.id, t); return { num: v === null ? '—' : String(v) + (b.unit ? ' ' + b.unit : ''), sub: b.title.toLowerCase() + ' hoy', pct: b.meta && v !== null ? v / b.meta : null }; }
  if (b.type === 'yesno') { const hs = recsOf(sp.id, b.id, 'habit'); const ok = hs.filter(h => S.recs.some(r => r.id === sp.id + '_' + b.id + '_' + h.id + '_' + t)).length; return { num: ok + ' de ' + hs.length, sub: 'hábitos hoy', pct: hs.length ? ok / hs.length : 0 }; }
  if (b.type === 'note') { const n = recsOf(sp.id, b.id, 'note'); return { num: String(n.length), sub: 'notas' }; }
  return { num: '', sub: '' };
}
function matchTargets(text) {
  const n = L.norm(text); const out = [];
  for (const sp of spaces()) { const d = TPL[sp.tpl]; if (!d) continue; for (const b of d.blocks) { if (!['check', 'due', 'daily', 'note'].includes(b.type)) continue; const hit = b.kw && b.kw.test(n) ? 2 : d.kw && d.kw.test(n) ? 1 : 0; out.push({ v: sp.id + ':' + b.id, label: d.nombre + ' · ' + b.title, type: b.type, hit, b, sp }); } }
  return out.sort((a, z) => z.hit - a.hit);
}
function spaceSuggestion() {
  if (spaces().length >= MAX_SP) return null;
  const since = L.ymd(L.addDays(today(), -60)); const texts = S.movs.filter(m => m.fecha >= since).map(m => m.concepto + ' ' + m.cat).concat(S.app.tasks.map(k => k.texto)).map(L.norm);
  for (const [tpl, rx, min, why] of BEHAV) { if (spaces().some(x => x.tpl === tpl) || S.app.dismissedSp.includes(tpl)) continue;
    const c = texts.filter(t => rx.test(t)).length; if (c >= min) return { tpl, why }; }
  return null;
}
/* ================= Paneles fáciles: se configuran una vez y luego solo se marca ================= */
const RECOMENDADOS = ['plata', 'salud', 'emociones'];
const ANIMOS = [['feliz', '😄', 'Feliz'], ['bien', '🙂', 'Bien'], ['normal', '😐', 'Normal'], ['cansado', '😴', 'Cansado'], ['triste', '😔', 'Triste'], ['ansioso', '😰', 'Ansioso'], ['enojado', '😠', 'Enojado']];
const ANIMO = Object.fromEntries(ANIMOS.map(a => [a[0], a]));
const ANIMO_VOZ = [['feliz', /\b(feliz|content[oa]|alegre|muy bien|super bien|genial|feli)\b/], ['cansado', /\b(cansad[oa]|agotad[oa]|con sueno|rendid[oa])\b/], ['ansioso', /\b(ansios[oa]|estresad[oa]|preocupad[oa]|nervios[oa]|ansiedad|estres)\b/], ['enojado', /\b(enojad[oa]|brav[oa]|molest[oa]|rabia|furios[oa])\b/], ['triste', /\b(triste|bajonead[oa]|deprimid[oa]|mal|aburrid[oa])\b/], ['normal', /\b(normal|mas o menos|regular)\b/], ['bien', /\b(bien|tranquil[oa]|en paz|relajad[oa])\b/]];
const DIAS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'], SEMANA = [1, 2, 3, 4, 5, 6, 0];
const DEPORTES = ['Gimnasio', 'Correr', 'Fútbol', 'Natación', 'Bici', 'Caminar', 'Yoga', 'Otro'];
const RUTINAS = { Gimnasio: ['Pecho', 'Espalda', 'Pierna', 'Hombro', 'Brazo', 'Abdomen', 'Pecho y tríceps', 'Espalda y bíceps', 'Full body', 'Cardio'], Correr: ['Trote suave', 'Series rápidas', 'Fondo largo', 'Subidas'], 'Fútbol': ['Partido', 'Entreno', 'Técnica', 'Físico'], 'Natación': ['Técnica', 'Resistencia', 'Series'], Bici: ['Ruta corta', 'Ruta larga', 'Subidas', 'Rodillo'], Caminar: ['Caminata corta', 'Caminata larga', 'Subidas'], Yoga: ['Flexibilidad', 'Fuerza', 'Relajación'], _: ['Entreno suave', 'Entreno fuerte', 'Partido o clase', 'Técnica'] };
const blkOf = (sp, type) => (spDef(sp).blocks || []).find(b => b.type === type);
const hhmm = d => pad2(d.getHours()) + ':' + pad2(d.getMinutes());
const horaTx = h => hm(new Date('2000-01-01T' + h + ':00'));
const rutHoy = (sp, d) => (sp && sp.rut && sp.rut.dias && sp.rut.dias[L.fromYmd(d || T()).getDay()]) || null;
function rutSemana(sp) { const t = today(), off = (t.getDay() + 6) % 7, out = [];
  for (let i = 0; i < 7; i++) { const dd = L.addDays(t, i - off), k = L.ymd(dd); out.push({ k, dow: dd.getDay(), r: ((sp.rut || {}).dias || {})[dd.getDay()] || '', v: dailyVal(sp.id, 'rutina', k), hoy: k === T() }); } return out; }
const medDoseId = (sp, b, m, h, d) => sp + '_' + b + '_' + m + '_' + String(h).replace(':', '') + '_' + d;
function dosisHoy(sp) { const b = blkOf(sp, 'meds'); if (!b) return []; const t = T(), out = [];
  for (const m of recsOf(sp.id, b.id, 'med')) for (const h of m.horas || []) { const id = medDoseId(sp.id, b.id, m.id, h, t); out.push({ sp: sp.id, b: b.id, m, h, id, ok: S.recs.some(r => r.id === id) }); }
  return out.sort((a, z) => a.h.localeCompare(z.h)); }
function medMarcar(sp, b, m, h, on) { const id = medDoseId(sp, b, m, h, T()), has = S.recs.find(z => z.id === id);
  if (on && !has) { const r = { id, sp, b, k: 'yes', d: T(), at: Date.now() }; S.recs.push(r); put('recs', r); } else if (!on && has) { S.recs = S.recs.filter(z => z !== has); del('recs', id); } }
function rutMarcar(id, v) { const sp = findSp(id); if (!sp) return; const hoy = rutHoy(sp); setDaily(sp.id, 'rutina', T(), v);
  if (v === 1) { habSet(T(), h => { h.entreno = true; }); logEv('Cumpliste: ' + (hoy || 'entreno')); } else if (v === 0) logEv('Hoy no entrenaste'); render();
  if (v === 1) toast('¡Cumpliste con ' + (hoy || 'tu entreno').toLowerCase() + '! Tu progreso sube.'); }
// Lo que se dice por voz y va directo a un panel: «me siento cansado», «ya entrené», «me tomé la pastilla».
function vozPanel(v) { const n = L.norm(v); if (/\d/.test(n)) return false;
  const emo = spaces().find(sp => blkOf(sp, 'mood'));
  if (emo && n.split(' ').length <= 8 && /\b(me siento|estoy|amaneci|ando|me senti)\b/.test(n)) { const hit = ANIMO_VOZ.find(([, rx]) => rx.test(n));
    if (hit) { setDaily(emo.id, blkOf(emo, 'mood').id, T(), hit[0]); logEv('Ánimo de hoy: ' + ANIMO[hit[0]][2]); render(); toast('Anotado en Emociones: ' + ANIMO[hit[0]][1] + ' ' + ANIMO[hit[0]][2]); return true; } }
  const sal = spaces().find(sp => rutHoy(sp) && blkOf(sp, 'rutina'));
  if (sal && /\b(entrene|fui al (gym|gimnasio)|hice (ejercicio|deporte)|cumpli con (el )?(entreno|la rutina))\b/.test(n)) { rutMarcar(sal.id, 1); return true; }
  const med = spaces().map(dosisHoy).flat().filter(x => !x.ok);
  if (med.length && /\b(me tome|tome)\b/.test(n)) { const nom = med.find(x => n.includes(L.norm(x.m.t)));
    if (nom || /\b(pastilla|pastillas|medicamento|medicina|pasta|dosis|remedio)\b/.test(n)) { const ahora = hhmm(new Date()), x = nom || med.find(z => z.h <= ahora) || med[0];
      medMarcar(x.sp, x.b, x.m.id, x.h, true); logEv('Tomaste ' + x.m.t); render(); toast(x.m.t + ' de las ' + horaTx(x.h) + ' ✓'); return true; } }
  return false; }
// Configurar el deporte una vez: qué haces, qué días y qué rutina cada día. Se guarda en el panel.
let RUT = null; const SPT = {};
function rutinaSheet(id) { const sp = ownSpaces().find(x => x.id === id); if (!sp) return;
  if (!RUT || RUT.sp !== id) RUT = { sp: id, dep: (sp.rut || {}).dep || '', dias: Object.assign({}, (sp.rut || {}).dias) };
  const ops = RUTINAS[RUT.dep] || RUTINAS._, eleg = SEMANA.filter(k => String(k) in RUT.dias), listo = RUT.dep && eleg.length && eleg.every(k => RUT.dias[k]);
  openSheet(sheetHead('Tu deporte', 'Lo configuras una vez. Después solo marcas si cumpliste.') +
    '<h3 class="paso">1. ¿Qué haces?</h3><div class="pills" role="group" aria-label="Deporte">' + DEPORTES.map(x => '<button class="pill coral" data-a="rutDep" data-v="' + x + '" aria-pressed="' + (RUT.dep === x) + '">' + x + '</button>').join('') + '</div>' +
    '<h3 class="paso">2. ¿Qué días vas?</h3><div class="pills" role="group" aria-label="Días">' + SEMANA.map(k => '<button class="pill coral" data-a="rutDiaTog" data-v="' + k + '" aria-pressed="' + (String(k) in RUT.dias) + '">' + DIAS[k].slice(0, 3) + '</button>').join('') + '</div>' +
    (eleg.length ? '<p class="sub" style="margin:8px 2px 0">' + eleg.length + (eleg.length === 1 ? ' día' : ' días') + ' a la semana</p><h3 class="paso">3. ¿Qué haces cada día?</h3><div class="stack">' + eleg.map(k => '<div class="rdia"><b>' + DIAS[k] + '</b><select data-f="rutDia" data-v="' + k + '" aria-label="Rutina del ' + DIAS[k] + '"><option value="">Elegir…</option>' + ops.concat(RUT.dias[k] && !ops.includes(RUT.dias[k]) ? [RUT.dias[k]] : []).map(o => '<option' + (RUT.dias[k] === o ? ' selected' : '') + '>' + esc(o) + '</option>').join('') + '</select>' + (RUT.dias[k] && eleg.some(j => !RUT.dias[j]) ? '<button class="btn tx sm" data-a="rutCopiar" data-v="' + k + '">Copiar a los vacíos</button>' : '') + '</div>').join('') + '</div>' : '') +
    '<button class="btn pri" style="width:100%;margin-top:16px" data-a="rutGuardar"' + (listo ? '' : ' disabled') + '>' + (listo ? 'Guardar mi rutina' : !RUT.dep ? 'Elige qué haces' : !eleg.length ? 'Elige tus días' : 'Elige la rutina de cada día') + '</button>'); }

/* ================= Plata: por pagar y deudas ================= */
const saldoDeuda = d => Math.max(0, (+d.total || 0) - (d.abonos || []).reduce((a, x) => a + (+x.valor || 0), 0));
const pagadoDeuda = d => (d.abonos || []).reduce((a, x) => a + (+x.valor || 0), 0);
function porPagar() { const t = T(), mk = L.monthOf(t), out = [];
  for (const p of S.app.pagos || []) if (!p.hecho) out.push({ k: 'pago', id: p.id, nombre: p.nombre, valor: +p.valor || 0, fecha: p.fecha || t, hora: p.hora || '', cat: p.cat || 'Otros', rep: false });
  for (const f of S.app.fijos || []) if (!(f.pagado || {})[mk]) out.push({ k: 'fijo', id: f.id, nombre: f.nombre, valor: +f.valor || 0, fecha: L.ymd(L.nextDue(f, today())), cat: f.cat || (/arriendo|administra/i.test(f.nombre) ? 'Hogar' : 'Servicios'), rep: true });
  return out.sort((a, z) => a.fecha.localeCompare(z.fecha)); }
const dueTxt = f => { const k = daysTo(f); return k < 0 ? 'Venció hace ' + -k + (k === -1 ? ' día' : ' días') : k === 0 ? 'Vence hoy' : k === 1 ? 'Mañana' : 'En ' + k + ' días'; };
function matchDeuda(x) { if (x.kind !== 'mov' || (x.tipo !== 'Gasto' && x.tipo !== 'Ingreso')) return null; const dir = x.tipo === 'Gasto' ? 'debo' : 'meDeben'; const c = ' ' + L.norm(x.concepto || '') + ' ';
  return (S.app.deudas || []).find(d => d.dir === dir && saldoDeuda(d) > 0 && L.norm(d.quien || '').split(/\s+/).filter(w => w.length >= 3).some(w => c.includes(' ' + w + ' '))) || null; }
function abonar(d, valor, fecha, medio) {
  const m = { id: uidGen('m'), at: Date.now(), fecha: fecha || T(), concepto: (d.dir === 'debo' ? 'Abono a ' : 'Abono de ') + d.quien, tipo: d.dir === 'debo' ? 'Gasto' : 'Ingreso', cat: d.dir === 'debo' ? 'Deudas' : 'Otros ingresos', bolsillo: d.dir === 'debo' ? 'Fijos' : '', medio: medio || '', valor, compartido: false, sheet: '' };
  S.movs.unshift(m); put('movs', m); const a = { id: uidGen('a'), fecha: m.fecha, valor, mov: m.id }; d.abonos = (d.abonos || []).concat([a]); return { m, a }; }
function payNow(k, id) {
  const it = porPagar().find(x => x.k === k && x.id === id); if (!it) return;
  if (!it.valor) { S.pend = [{ kind: 'mov', tipo: 'Gasto', valor: '', concepto: it.nombre, cat: it.cat, medio: '', fecha: T(), compartido: false, payRef: { k, id, mes: it.fecha.slice(0, 7) } }]; confirmSheet(); return; }
  const m = { id: uidGen('m'), at: Date.now(), fecha: T(), concepto: it.nombre, tipo: 'Gasto', cat: it.cat, bolsillo: L.BOLSILLO[it.cat] || 'Libre', medio: '', valor: it.valor, compartido: false, sheet: '' };
  S.movs.unshift(m); put('movs', m); markPaid({ k, id, mes: it.fecha.slice(0, 7) }, true);
  logEv('Pagaste ' + it.nombre + ' ' + L.money(it.valor)); saveApp(); render();
  toast(it.nombre + ' pagado · ' + L.money(it.valor), 'Deshacer', () => { S.movs = S.movs.filter(z => z.id !== m.id); del('movs', m.id); markPaid({ k, id, mes: it.fecha.slice(0, 7) }, false); saveApp(); render(); });
}
function markPaid(ref, on) { if (ref.k === 'pago') { const p = (S.app.pagos || []).find(z => z.id === ref.id); if (p) p.hecho = on; }
  else { const f = (S.app.fijos || []).find(z => z.id === ref.id); if (f) { f.pagado = Object.assign({}, f.pagado); if (on) f.pagado[ref.mes] = true; else delete f.pagado[ref.mes]; } } }
function abonoSheet(id) { const d = (S.app.deudas || []).find(z => z.id === id); if (!d) return; const sal = saldoDeuda(d);
  openSheet(sheetHead(d.dir === 'debo' ? 'Abonar a ' + d.quien : 'Abono de ' + d.quien, (d.dir === 'debo' ? 'Debes ' : 'Te debe ') + L.money(sal)) +
  '<form data-form="abono" data-id="' + esc(id) + '" class="fr" style="margin-top:14px"><label class="f">Valor<input name="valor" inputmode="numeric" required value="' + esc(Math.min(+d.cuota || sal, sal)) + '"></label><label class="f">Fecha<input name="fecha" type="date" required value="' + T() + '"></label>' +
  '<label class="f" style="grid-column:span 2">Medio<select name="medio">' + opt(MEDIOS, '') + '</select></label><button class="btn pri" style="grid-column:span 2">' + (d.dir === 'debo' ? 'Registrar abono' : 'Registrar lo que me pagó') + '</button></form>' +
  '<p class="sub" style="margin:10px 0 0">Queda guardado como ' + (d.dir === 'debo' ? 'un gasto (categoría Deudas)' : 'un ingreso') + ' y se descuenta del saldo.</p>'); }
function allSuggestions() {
  const d = today(); const out = L.suggestions(S, d).map(x => Object.assign({}, x));
  const has = t => spaces().some(x => x.tpl === t);
  if (!has('movimiento')) for (let i = out.length - 1; i >= 0; i--) if (out[i].act === 'addAgua') out.splice(i, 1);
  if (!has('plata')) for (let i = out.length - 1; i >= 0; i--) if (['goPlata', 'paidFijo'].includes(out[i].act)) out.splice(i, 1);
  for (const sp of spaces()) { const df = TPL[sp.tpl]; if (!df) continue; for (const b of df.blocks) { if (b.type !== 'due') continue;
    for (const r of recsOf(sp.id, b.id, 'item')) { if (r.h || !r.d) continue; const k = daysTo(r.d);
      if (k < 0) out.push({ p: 0.5, c: 'coral', tx: r.t + ' venció hace ' + -k + (k === -1 ? ' día' : ' días'), act: 'goSp', id: sp.id, btn: 'Ver' });
      else if (k <= (b.warn || 3)) out.push({ p: 1.5, c: 'ambar', tx: r.t + (k === 0 ? ' es hoy' : ' en ' + k + (k === 1 ? ' día' : ' días')) + (r.v ? ' · ' + L.money(r.v) : ''), act: 'goSp', id: sp.id, btn: 'Ver' }); } } }
  for (const p of (S.app.pagos || []).filter(z => !z.hecho && z.fecha)) { const k = daysTo(p.fecha); if (k <= 3) out.push({ p: k < 0 ? 0 : 1, c: k < 0 ? 'coral' : 'ambar', tx: p.nombre + ' · ' + dueTxt(p.fecha).toLowerCase() + (p.valor ? ' · ' + L.money(p.valor) : ''), act: 'payNow', v: 'pago', id: p.id, btn: 'Pagué' }); }
  for (const d of (S.app.deudas || []).filter(z => z.fecha && saldoDeuda(z) > 0)) { const k = daysTo(d.fecha); if (k <= 5) out.push({ p: k < 0 ? 0.2 : 1.2, c: k < 0 ? 'coral' : 'ambar', tx: (d.dir === 'debo' ? 'Pagarle a ' + d.quien : d.quien + ' te debe') + ' ' + L.money(Math.min(+d.cuota || saldoDeuda(d), saldoDeuda(d))) + ' · ' + dueTxt(d.fecha).toLowerCase(), act: 'abonoAsk', id: d.id, btn: d.dir === 'debo' ? 'Abonar' : 'Me pagó' }); }
  const ss = spaceSuggestion(); if (ss) out.push({ p: 8, c: TPL[ss.tpl].c, tx: 'Te sugiero el espacio ' + TPL[ss.tpl].nombre + ': ' + ss.why + '.', act: 'addSpace', v: ss.tpl, btn: 'Crear', act2: 'dismissSp', btn2: 'No, gracias' });
  if (!S.app.onboarded) out.push({ p: 9, c: 'cielo', tx: 'Cuéntame qué quieres mejorar y armo tus espacios.', act: 'onboard', btn: 'Empezar' });
  return out.sort((a, z) => a.p - z.p).slice(0, 3);
}

/* ================= Views ================= */
const route = () => (location.hash || '').slice(1);
const greet = () => { const h = today().getHours(); return h < 12 ? 'Buenos días' : h < 19 ? 'Buenas tardes' : 'Buenas noches'; };
const myFirst = () => nombreBonito();
const hab = d => S.app.habits[d] || {};
const saveLabel = () => S.mode === 'db' ? 'Guardado en tu cuenta' : 'Guardado en este navegador';
const header = (title, eyebrow, c, extra = '') => '<div class="top"><a class="ib g" href="#" aria-label="Volver al inicio">' + ic('back') + '</a><span class="sub">' + esc(saveLabel()) + '</span>' + extra + '</div><div style="margin:14px 4px 0"><div class="eb" style="color:var(--' + c + '-t)">' + esc(eyebrow) + '</div><h1>' + esc(title) + '</h1></div>' + noticeBar();
const noticeBar = () => S.notice ? '<div class="g card ambar tint" role="alert" style="margin-top:12px;font-size:14px">' + esc(S.notice) + ' <button class="btn tx sm" data-a="dismissNotice">Entendido</button></div>' : '';
const dayIdx = () => { const d = today(); return Math.floor((d - new Date(d.getFullYear(), 0, 0)) / 864e5); };
const verse = () => S.app.versoFijo && S.app.versoFijo.t ? [S.app.versoFijo.t, S.app.versoFijo.ref, S.app.versoFijo.nota || ''] : VERSOS[dayIdx() % VERSOS.length];

// Face ID: después de entrar con contraseña, ofrecerlo una vez en el inicio.
const PKC = () => window.SD_CLOUD && SD_CLOUD.passkey;
const lsPut = (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch (e) {} };
function pkOffer() { const P = PKC(); if (!P || !P.supported() || P.active() || lsGet('da-pk-ofrecer') !== '1') return '';
  return '<div class="g card" style="margin:0 0 12px"><div class="lbl">Entrar más fácil</div><p style="margin:4px 0 10px;font-size:14px">Activa Face ID en este celular y la próxima vez entras con tu cara. Tu contraseña sigue sirviendo.</p><p class="sub" id="pkMsg" role="alert" style="margin:0 0 8px"></p><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn pri sm" data-a="pkOn">Activar Face ID</button><button class="btn gl sm" data-a="pkLater">Ahora no</button></div></div>'; }
function pkRow() { const P = PKC(); if (!P || S.mode !== 'db') return '';
  if (P.supported() && P.prep) setTimeout(() => P.prep(), 0);
  if (!P.supported()) return '<p class="sub" style="margin:0">Este celular o navegador no permite Face ID para la app. Entras con correo y contraseña.</p>';
  return P.active() ? '<p class="sub" style="margin:0">✓ Face ID activo en este celular.</p><button class="btn gl" data-a="pkOn">Activar Face ID otra vez</button><p class="sub" id="pkMsg" role="alert" style="margin:0"></p>' : '<button class="btn gl" data-a="pkOn">Activar Face ID para entrar</button><p class="sub" id="pkMsg" role="alert" style="margin:0"></p>'; }
// Sistema gota (19 dic): plan de 3 cosas con su cuándo, ánimo en un toque, hábitos como gotas y volver sin culpa.
const CUANDO = ['En la mañana', 'Al mediodía', 'En la tarde', 'En la noche', 'Después de almorzar', 'Al llegar a casa'];
const planDeHoy = () => S.app.tasks.filter(x => x.top === T()).slice(0, 12);
const emoSp = () => spaces().find(sp => blkOf(sp, 'mood'));
function animoHoy() { const e = emoSp(); if (e) { const v = dailyVal(e.id, blkOf(e, 'mood').id, T()); if (v) return v; } return hab(T()).animo || null; }
function hoyCard() { const v = animoHoy(), h = hab(T()), meta = S.app.aguaMeta || 8;
  const an = v && ANIMO[v] && !S.animoEdit ? '<div class="fila"><span class="fila-t">Hoy te sientes</span><span class="fila-v">' + ANIMO[v][1] + ' ' + esc(ANIMO[v][2]) + '</span><button class="btn tx sm" data-a="animoCambiar">Cambiar</button></div>'
    : '<div class="fila" role="group" aria-label="¿Cómo te sientes hoy?"><span class="fila-t">¿Cómo estás?</span><span class="emos-mini">' + ANIMOS.map(([k, e, n]) => '<button data-a="animoHoy" data-v="' + k + '" aria-label="' + n + '" aria-pressed="' + (v === k) + '">' + e + '</button>').join('') + '</span></div>';
  const g = HABITOS.map(([q, n]) => { const p = q === 'agua' ? Math.min(1, (h.agua || 0) / meta) : h[q] ? 1 : 0;
    return '<button class="gota-b" data-a="' + (q === 'agua' ? 'addAgua' : 'habTog') + '"' + (q === 'agua' ? '' : ' data-v="' + q + '"') + ' aria-pressed="' + (p >= 1) + '" aria-label="' + n + (q === 'agua' ? ', ' + (h.agua || 0) + ' de ' + meta + ' vasos' : '') + '"><span class="gota-i" style="--p:' + Math.round(p * 100) + '%"></span><small>' + (q === 'agua' ? (h.agua || 0) + '/' + meta : n) + '</small></button>'; }).join('');
  return '<div class="g card hoy-c">' + an + '<div class="fila" role="group" aria-label="Hábitos de hoy"><span class="fila-t">Hábitos</span><span class="gotas-in">' + g + '</span></div></div>'; }
function planCard() { const p = planDeHoy(), hechas = p.filter(x => x.hecho).length;
  if (!p.length) return '<button class="g card plan-vacio" data-a="planSheet"><span class="mini ambar">' + ic('sun') + '</span><span class="fila-col"><b>Planea tu día</b><span class="sub">3 cosas, cada una con su cuándo</span></span><span class="sub" aria-hidden="true" style="font-size:20px">›</span></button>';
  return '<div class="g card plan"><div class="sec"><span class="sec-t">Tus ' + p.length + ' de hoy</span><span class="sec-v">' + hechas + ' de ' + p.length + '</span><button class="btn tx sm" data-a="planSheet">Editar</button></div>' +
    p.map(x => '<label class="plan-r"><input type="checkbox" data-f="taskDone" data-id="' + esc(x.id) + '"' + (x.hecho ? ' checked' : '') + '><span class="plan-x' + (x.hecho ? ' done' : '') + '"><i class="pd-' + (PRIO[x.tipo] ? x.tipo : 'quiero') + '"></i>' + esc(x.texto) + '</span><span class="plan-c">' + esc(x.hora ? horaTx(x.hora) : x.cuando || '') + '</span></label>').join('') + '</div>'; }
function retomarCard() { const t = T(), d = today(), ay = L.ymd(L.addDays(d, -1)); if (lsGet('da-ret-no') === t) return '';
  const hA = hab(ay), algo = HABITOS.some(([q]) => q === 'agua' ? (hA.agua || 0) > 0 : hA[q]) || S.movs.some(m => m.fecha === ay) || S.app.tasks.some(x => x.top === ay && x.hecho);
  const usaba = Object.keys(S.app.habits).length > 2 || S.movs.length > 5;
  const nuevo = d.getDay() === 1 ? 'Es lunes' : d.getDate() === 1 ? 'Empieza ' + L.MESES[d.getMonth()] : '';
  if (!(nuevo && !planDeHoy().length) && (algo || !usaba)) return '';
  const tx = nuevo && !planDeHoy().length ? nuevo + ': buen día para empezar de nuevo' : 'Ayer no anotaste nada. No pasa nada, hoy vuelves';
  return '<div class="g card retomar"><span class="mini ambar">' + ic('spark') + '</span><span class="fila-col"><b>' + esc(tx) + '</b><span class="sub">Empieza por lo más pequeño: un vaso de agua cuenta.</span></span><button class="btn gl sm" data-a="retomarSi">Vuelvo</button><button class="x-mini" data-a="retomarNo" aria-label="Ocultar por hoy">×</button></div>'; }
function vHome() { planPop(); if (lsGet('da-gym-av') !== T()) { lsSet('da-gym-av', T()); setTimeout(gymAvisoHoy, 0); }
  const d = today(), sps = spaces().filter(x => x.on !== false).slice(0, HOME_SP);
  const fr = window.DA_FRASES && DA_FRASES.length ? DA_FRASES[dayIdx() % DA_FRASES.length] : '';
  return '<div class="top"><button class="ib g" data-a="openSettings" aria-label="Menú y ajustes">' + ic('menu') + '</button><span style="display:flex;align-items:center;gap:10px">' + rachaChip() + (() => { const n = avisosN(); return '<button class="ib g campana" data-a="avisosSheet" aria-label="Avisos' + (n ? ', ' + n + ' nuevos' : '') + '">' + ic('bell') + (n ? '<span class="dot"></span>' : '') + '</button>'; })() + (() => { const j = juego(); return '<button class="av est-' + j.estado + '" data-a="avatarSheet" aria-label="Tu muñeco: ' + j.nombre + ', ' + j.monedas + ' monedas"><span>' + esc((myFirst() || 'D').charAt(0).toUpperCase()) + '</span><i aria-hidden="true"></i></button>'; })() + '</span></div>' +
  '<div class="hola salw">' + estrellas(5) + '<div class="salw-t"><h1>' + esc(greet() + (myFirst() ? ', ' + myFirst() : '')) + '</h1><p>Un día a la vez · ' + esc(L.longDate(d)) + '</p></div>' + caraBtn() + '</div>' + noticeBar() + pkOffer() + (sps.length ? '<div class="grid2 vasos2" data-lp="home" role="group" aria-label="Tus espacios. Déjalo apretado para cambiarlos.">' + sps.slice(0, 4).map(tileOf).join('') + '</div>' : '') + retomarCard() + gymCard() + diaCard() + '<a class="g card gota-row" href="#gota"><span class="ava6" aria-hidden="true">G</span><span class="fila-col"><b>Habla con Gota</b><span class="sub">Cuéntame en pocas palabras</span></span><span aria-hidden="true">›</span></a>' +
  (sps.length ? '' : '<div class="empty" style="margin-top:14px">Aún no tienes espacios. <button class="btn tx sm" data-a="onboard">Armar mis espacios</button></div>') +
  (S.app.home.atajos === false ? '<div style="display:flex;justify-content:center;margin-top:12px"><button class="btn tx sm" data-a="homeSheet">Personalizar inicio</button></div>' : '<div style="display:flex;justify-content:center;gap:8px;margin-top:12px;flex-wrap:wrap"><button class="btn gl sm" data-a="homeSheet">' + ic('gear') + 'Personalizar</button>' + (spaces().length < MAX_SP ? '<button class="btn gl sm" data-a="addSpaceSheet">' + ic('plus') + 'Espacio</button>' : '') + '</div>') +
  (S.movs.length + S.app.tasks.length + S.recs.length === 0 ? '<p class="note" style="text-align:center;margin-top:16px">Escribe o dicta abajo. Ej.: «gasté 12 mil en empanadas», «recuérdame pagar internet el 10», «comprar leche».</p>' : '');
}
// Estrellitas suaves (idea de la novia de Daniel): titilan despacio y no tapan nada. Se apagan en Personalizar.
function estrellas(n) { if (S.app.home.estrellas === false) return ''; let h = '';
  for (let i = 0; i < n; i++) { const x = (i * 37 + 11) % 92 + 4, y = (i * 53 + 7) % 80 + 6, s = 2 + (i % 3), t = 3 + (i % 4) * 1.3, dl = (i * 0.7) % 4;
    h += '<i style="left:' + x + '%;top:' + y + '%;width:' + s + 'px;height:' + s + 'px;animation-duration:' + t + 's;animation-delay:' + dl.toFixed(1) + 's"></i>'; }
  return '<span class="estrellas" aria-hidden="true">' + h + '</span>'; }
// Inicio: dos cuadros grandes arriba. Cada uno se elige en «Cambiar este cuadro»: Inspiración, Metas y recordatorios (pasa solo), Avisos, Plata o nada.
const HABITOS = [['entreno', 'Ejercicio'], ['agua', 'Agua'], ['medita', 'Meditar'], ['leer', 'Leer']];
const CUADROS = [['insp', 'Proverbio o versículo', 'Una frase para el día'], ['agenda', 'Recordatorios y agenda', 'Pasan solos: «recuerda que a las 3 tienes…». Tócalo para ver tu agenda de hoy'], ['animo', 'Ánimo de la semana', 'Cómo empezaste y terminaste cada día'], ['metas', 'Metas y recordatorios', 'Tus hábitos con check, lo próximo y avisos; pasa solo y lo puedes mover'], ['avisos', 'Avisos de hoy', 'Te insiste: ¿anotaste tus gastos?, ¿ya estudiaste?, ¿tomaste agua?'], ['plata', 'Plata de hoy', 'Cuánto te queda y lo último que anotaste'], ['nada', 'Nada', 'Deja ese lado libre']];
const ladoTx = { l: 'izquierdo', r: 'derecho' };
const cuadrosElegidos = () => { const c = S.app.home.cards || {}; return { l: c.l || 'vacio', r: c.r || 'vacio' }; };
function cuadros() { const c = cuadrosElegidos(); if (c.l === 'insp' && !S.app.msg.on) c.l = 'nada';
  const ls = ['l', 'r'].filter(k => c[k] !== 'nada'); if (!ls.length) return '';
  const vac = ls.every(k => c[k] === 'vacio');
  return '<div class="wids' + (ls.length === 1 ? ' uno' : '') + '">' + ls.map(k => c[k] === 'vacio' ? widVacio(k) : c[k] === 'animo' ? widAnimo(k) : cuadro(k, c[k]).replace('class="g wid', 'data-lp="' + k + '" class="g wid')).join('') + '</div>' + (vac ? '<p class="sub wid-tip">Toca + para elegir. Déjalo apretado para cambiarlo cuando quieras.</p>' : ''); }
const editC = k => '<button class="wid-e" data-a="cuadroSheet" data-v="' + k + '" aria-label="Cambiar el cuadro ' + ladoTx[k] + '">' + ic('edit') + '</button>';
function cuadro(k, tipo) {
  if (tipo === 'insp') { const v = verse(), seen = S.app.msg.visto === T(), pasoOk = !!hab(T()).paso;
    return '<div class="g wid insp">' + editC(k) + '<button class="wid-b" data-a="openMsg" aria-label="Abrir la palabra del día"><span class="wt"><span class="wic ambar">' + ic('sun') + '</span>' + (S.app.versoFijo ? 'Tu versículo' : 'Inspiración') + (seen ? '' : '<span class="dot"></span>') + '</span><span class="vr">' + esc(v[1]) + '</span><span class="vq">' + esc(v[0]) + '</span>' + (pasoOk ? '<span class="vr">✓ paso del día hecho</span>' : '') + '</button></div>'; }
  if (tipo === 'plata') { const b = L.budget(S.app, S.movs, today()), pl = L.plata(S.app, S.movs), u = S.movs.filter(m => m.tipo === 'Gasto').sort((a, z) => z.fecha.localeCompare(a.fecha) || (z.at || 0) - (a.at || 0))[0];
    return '<div class="g wid">' + editC(k) + '<a class="wid-b" href="#plata"><span class="wt"><span class="wic menta">' + ic('plata') + '</span>Plata de hoy</span><span class="wn">' + esc(pl ? L.money(pl.total) : b.semanal ? L.money(b.dispSemana) : L.money(b.hoy)) + '</span><span class="vr">' + esc(pl ? 'lo que tienes' : b.semanal ? 'libres esta semana' : 'gastado hoy') + '</span>' + (u ? '<span class="sub ell">Último: ' + esc(u.concepto + ' ' + L.money(u.valor)) + '</span>' : '') + '</a></div>'; }
  const sl = tipo === 'avisos' ? avisos().map(slideAviso) : tipo === 'agenda' ? slidesAgenda() : slidesMetas();
  if (!sl.length) sl.push('<div class="sl"><span class="wt"><span class="wic menta">' + ic('check') + '</span>Todo al día</span><p class="sl-t">Hoy vas muy bien. Sigue así.</p></div>');
  return '<div class="g wid car" data-car="' + k + '">' + editC(k) + '<div class="car-in" role="region" aria-roledescription="carrusel" aria-label="' + (tipo === 'avisos' ? 'Avisos de hoy' : tipo === 'agenda' ? 'Recordatorios y agenda' : 'Metas y recordatorios') + '. Desliza para ver más.">' + sl.join('') + '</div>' +
    (sl.length > 1 ? '<div class="car-dots" aria-hidden="true">' + sl.map((_, i) => '<i' + (i === (CAR[k] || 0) % sl.length ? ' class="on"' : '') + '></i>').join('') + '</div>' : '') + '</div>'; }
function slidesMetas(sinAvisos) { const h = hab(T()), meta = S.app.aguaMeta || 8, out = [];
  const on = q => q === 'agua' ? (h.agua || 0) >= meta : !!h[q]; const hechos = HABITOS.filter(([q]) => on(q)).length;
  const chip = ([q, n]) => q === 'agua' ? '<button class="chip tg" data-a="addAgua" aria-pressed="' + on(q) + '" aria-label="Sumar un vaso de agua, llevas ' + (h.agua || 0) + ' de ' + meta + '"><i></i>Agua <small>' + (h.agua || 0) + '/' + meta + '</small></button>' : '<button class="chip tg" data-a="habTog" data-v="' + q + '" aria-pressed="' + on(q) + '"><i></i>' + n + '</button>';
  out.push('<div class="sl" role="group" aria-label="Hábitos de hoy"><span class="wt"><span class="wic menta">' + ic('check') + '</span>Tus metas hoy</span><p class="sl-n">' + hechos + ' de ' + HABITOS.length + '</p><div class="chips">' + HABITOS.map(chip).join('') + '</div></div>');
  const now = Date.now(), open = (S.rems || []).filter(r => !r.hecho), due = open.filter(r => r.at <= now), nx = open.filter(r => r.at > now).sort((a, z) => a.at - z.at)[0];
  if (S.app.home.rec !== false && open.length) out.push('<div class="sl"><span class="wt"><span class="wic ' + (due.length ? 'coral' : 'ambar') + '">' + ic('bell') + '</span>Recordatorios · ' + open.length + (open.length === 1 ? ' pendiente' : ' pendientes') + '</span><p class="sl-t">' + esc(due.length ? (due.length === 1 ? due[0].texto + ' · ya es hora' : due.length + ' ya son hora') : nx.texto + ' · ' + relTxt(nx.at)) + '</p><a class="btn gl sm" href="#recordatorios">Ver</a></div>');
  if (S.app.home.hoy !== false) { const sug = allSuggestions();
    sug.forEach((x, i) => out.push('<div class="sl"><span class="wt"><span class="wic ' + x.c + '">' + ic('chev') + '</span>Hoy' + (i === 0 && sug.length > 1 ? ' · ' + sug.length + ' cosas' : '') + '</span><p class="sl-t">' + esc(x.tx) + '</p><span class="sl-b">' + (x.act ? '<button class="btn gl sm" data-a="' + x.act + '"' + (x.v ? ' data-v="' + esc(x.v) + '"' : '') + (x.id ? ' data-id="' + esc(x.id) + '"' : '') + '>' + esc(x.btn || 'Hacer') + '</button>' : '') + (i === 0 ? '<button class="btn tx sm" data-a="openSug">Ver todo</button>' : '') + '</span></div>')); }
  if (!sinAvisos) avisos().slice(0, 3).forEach(a => out.push(slideAviso(a)));
  const nv = ideasNuevas(); if (nv.length) out.push('<div class="sl"><span class="wt"><span class="wic lila">' + ic('spark') + '</span>' + esc(ideaFila(nv[0])) + '</span><p class="sl-t">' + esc(ideaTit(nv[0])) + '</p><button class="btn gl sm" data-a="ideasSheet">Ver</button></div>');
  if (!S.app.helpSeen) out.push('<div class="sl"><span class="wt"><span class="wic lila">' + ic('help') + '</span>¿Primera vez?</span><p class="sl-t">Aprende a usar Daily App en 2 minutos</p><a class="btn gl sm" href="#ayuda">Ver la guía</a></div>');
  const C = S.mode === 'db' ? coupleNow() : null, slB = (a, c, i, t, tx, b) => '<div class="sl"><span class="wt"><span class="wic ' + c + '">' + ic(i) + '</span>' + t + '</span><p class="sl-t">' + tx + '</p><button class="btn gl sm" data-a="' + a + '">' + b + '</button></div>';
  if (C && !C.partner_id && lsGet('da-par-no') !== '1') out.push(slB('parejaSheet', 'lila', 'nos', 'Nosotros', 'Conecta a tu pareja', 'Conectar'));
  if (!(+S.app.ingresoMensual) && S.movs.length >= 3 && lsGet('da-ing-no') !== '1') out.push(slB('ingresoSheet', 'menta', 'plata', 'Plata', '¿Cuánto te entra al mes? Te digo cuánto puedes gastar', 'Decir'));
  const nc = sinCat().length; if (nc >= 2) out.push(slB('clasifSheet', 'coral', 'plata', 'Plata', nc + ' gastos sin categoría: clasifícalos en un toque', 'Clasificar'));
  if (!installed() && lsGet('da-inst-no') !== '1') out.push('<div class="sl"><span class="wt"><span class="wic cielo">' + ic('phone') + '</span>Tenla como app</span><p class="sl-t">' + (/Android/.test(navigator.userAgent) ? 'Descarga la app para Android' : 'Instala Daily App en tu pantalla de inicio') + '</p><button class="btn gl sm" data-a="installSheet">Cómo</button></div>');
  return out; }
// Avisos que insisten (con cariño) para usar la app cada día. Solo salen si aplican hoy.
function avisos() { const t = T(), h = hab(t), meta = S.app.aguaMeta || 8, out = [], has = q => spaces().some(x => x.tpl === q), hr = today().getHours();
  for (const sp of spaces()) { const df = spDef(sp); if (!df.blocks) continue;
    const rb = blkOf(sp, 'rutina'), hoyR = rb && rutHoy(sp); if (hoyR && dailyVal(sp.id, rb.id, t) === null) out.push({ c: 'coral', i: 'mov', t: '¿Cumpliste con entrenar ' + hoyR.toLowerCase() + ' hoy?', s: 'Marca y tu progreso sube.', a: 'rutSi', id: sp.id, b: 'Sí, cumplí' });
    const pend = dosisHoy(sp).filter(x => !x.ok && x.h <= hhmm(new Date(Date.now() + 3600e3)))[0];
    if (pend) out.push({ c: 'cielo', i: 'pill', t: '¿Ya te tomaste ' + pend.m.t + ' de las ' + horaTx(pend.h) + '?', s: 'Un toque y queda marcada.', a: 'medTog', v: pend.sp + '|' + pend.b + '|' + pend.m.id + '|' + pend.h, b: 'Ya me la tomé' });
  }
  if (has('plata') && !S.movs.some(m => m.fecha === t)) out.push({ c: 'menta', i: 'plata', t: '¿Ya anotaste tus gastos de hoy?', s: 'Dilo como te salga: «almuerzo 18 mil».', a: 'plRapido', v: 'gasto', b: 'Anotar gasto' });
  if (!h.leer) out.push({ c: 'cielo', i: 'book', t: '¿Ya estudiaste o leíste hoy?', s: 'Aunque sean 10 minutos cuentan.', a: 'habTog', v: 'leer', b: 'Ya lo hice' });
  if ((h.agua || 0) < meta && hr >= 9) out.push({ c: 'cielo', i: 'leaf', t: 'Llevas ' + (h.agua || 0) + ' de ' + meta + ' vasos de agua', s: 'Un vaso más y el vaso de tu día sube.', a: 'addAgua', b: '+1 vaso' });
  if (!h.entreno && hr >= 11) out.push({ c: 'coral', i: 'heart', t: '¿Ya te moviste hoy?', s: 'Una caminata también suma.', a: 'habTog', v: 'entreno', b: 'Ya me moví' });
  if (!(S.rems || []).some(r => !r.hecho && r.at > Date.now()) && !S.app.tasks.some(x => !x.hecho && x.fecha === t)) out.push({ c: 'ambar', i: 'bell', t: '¿Tienes algo para que te recuerde?', s: '«Recuérdame mañana a las 8 llamar a mamá».', a: 'dictar', v: 'recuérdame ', b: 'Recordarme algo' });
  const rv = rachaVista(); if (rv && rv.count > 1 && rv.estado === 'pendiente') out.push({ c: 'ambar', i: 'spark', t: 'Llevas ' + rv.count + ' días seguidos', s: 'Anota algo hoy para no perder tu racha.', a: 'dictar', v: '', b: 'Anotar algo' });
  return out; }
const slideAviso = a => '<div class="sl"><span class="wt"><span class="wic ' + a.c + '">' + ic(a.i) + '</span>Aviso</span><p class="sl-t">' + esc(a.t) + '</p><p class="sub" style="margin:0">' + esc(a.s) + '</p><button class="btn gl sm" data-a="' + a.a + '"' + (a.v !== undefined ? ' data-v="' + esc(a.v) + '"' : '') + (a.id ? ' data-id="' + esc(a.id) + '"' : '') + '>' + esc(a.b) + '</button></div>';
function cuadroSheet(k) { const c = cuadrosElegidos();
  openSheet(sheetHead('¿Qué quieres ver aquí?', 'Cuadro ' + ladoTx[k] + '. Se queda fijo hasta que lo cambies') + '<div class="stack" style="margin-top:14px">' + CUADROS.map(([id, n, s]) => '<button class="g card opc" data-a="setCuadro" data-v="' + k + ':' + id + '" aria-pressed="' + (c[k] === id) + '"><b>' + esc(n) + '</b><span class="sub">' + esc(s) + '</span></button>').join('') + '</div>' +
    '<button class="btn gl" data-a="setCuadro" data-v="' + k + ':vacio" style="width:100%;margin-top:10px">Dejarlo vacío</button><p class="sub" style="margin:12px 2px 0">Toque corto: entras (Recordatorios abre tu agenda de hoy). Toque largo: cambias lo que se ve.</p>'); }
// Carrusel: avanza solo cada 5 s, despacio; si lo tocas o lo deslizas, espera 10 s antes de seguir.
const CAR = {}; let CAR_PAUSA = 0;
function carIr(el, i, suave) { const w = el.clientWidth; if (!w) return; const n = el.children.length; i = ((i % n) + n) % n; CAR[el.parentNode.dataset.car] = i;
  if (typeof el.scrollTo === 'function') el.scrollTo({ left: i * w, behavior: suave ? 'smooth' : 'auto' }); else el.scrollLeft = i * w; carPuntos(el.parentNode, i); }
const carPuntos = (box, i) => box.querySelectorAll('.car-dots i').forEach((d, j) => d.classList.toggle('on', j === i));
setInterval(() => { if (Date.now() < CAR_PAUSA || document.visibilityState !== 'visible' || $('#shade').classList.contains('open') || route() !== '') return;
  let quieto = false; try { quieto = matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {} if (quieto) return;
  document.querySelectorAll('#main .car-in').forEach(el => { if (el.children.length > 1 && !el.contains(document.activeElement)) carIr(el, (CAR[el.parentNode.dataset.car] || 0) + 1, true); }); }, 5000);
['touchstart', 'pointerdown', 'wheel'].forEach(t => document.addEventListener(t, e => { if (e.target.closest && e.target.closest('.car-in')) CAR_PAUSA = Date.now() + 10000; }, { passive: true, capture: true }));
document.addEventListener('scroll', e => { const el = e.target; if (!el.classList || !el.classList.contains('car-in') || !el.clientWidth) return; const i = Math.round(el.scrollLeft / el.clientWidth); CAR[el.parentNode.dataset.car] = i; carPuntos(el.parentNode, i); }, { passive: true, capture: true });
// Después de cada dibujo: el líquido sube o baja desde donde estaba, y el carrusel vuelve a la tarjeta en que ibas.
const LIQ = {};
function despuesDeDibujar() {
  if (document.querySelector('[data-a=pkOn]')) { const P = PKC(); if (P && P.prep) P.prep(); }
  document.querySelectorAll('#main .car-in').forEach(el => { const i = CAR[el.parentNode.dataset.car] || 0; if (i) carIr(el, i, false); });
  const q = document.querySelectorAll('#main .lq[data-to]'); if (!q.length) return;
  const go = () => q.forEach(l => { l.style.height = l.dataset.to + '%'; });
  if (window.requestAnimationFrame) requestAnimationFrame(() => requestAnimationFrame(go)); else go(); }
// Líquido de color que llena la tarjeta según cómo va (0 a 1). Sin dato, queda un fondo bajito.
function liquido(pct, key) { const p = pct === null || pct === undefined || isNaN(pct) ? 0.12 : Math.max(0.06, Math.min(1, pct)), to = Math.round(p * 82);
  const desde = key ? (LIQ[key] === undefined ? 5 : LIQ[key]) : to; if (key) LIQ[key] = to;
  return '<span class="lq" aria-hidden="true" style="height:' + desde + '%"' + (desde !== to ? ' data-to="' + to + '"' : '') + '><span class="ola atras"></span><span class="ola frente"></span>' + (key ? estrellas(3) : '') + '</span>'; }
function tileOf(sp) {
  const d = spDef(sp); const href = isCore(sp) ? '#' + sp.tpl : '#sp-' + sp.id; let num = '', sub = '', pct = null, warn = false;
  if (sp.tpl === 'plata') { const b = L.budget(S.app, S.movs, today()); const pl = L.plata(S.app, S.movs); num = pl ? L.money(pl.total) : b.semanal ? L.money(b.dispSemana) : L.money(b.hoy); sub = pl ? (b.semanal ? 'tu plata · ' + L.money(b.dispSemana) + ' libres semana' : 'tu plata') : b.semanal ? 'libres esta semana' : 'gastado hoy'; pct = b.semanal ? Math.max(0, b.dispSemana) / b.semanal : null; warn = b.semanal && b.dispSemana < 0; }
  else if (sp.tpl === 'movimiento') { const h = hab(T()); num = h.pasos ? h.pasos.toLocaleString('es-CO') + ' pasos' : (h.agua || 0) + '/' + S.app.aguaMeta + ' agua'; sub = h.entreno ? 'entreno hecho' : 'entreno pendiente'; pct = h.pasos ? h.pasos / S.app.pasosMeta : (h.agua || 0) / S.app.aguaMeta; }
  else if (sp.tpl === 'agenda') { const t = T(); const open = S.app.tasks.filter(x => !x.hecho); const next = open.filter(x => x.fecha && x.fecha <= t).sort((a, z) => (a.hora || '99').localeCompare(z.hora || '99'))[0] || open.filter(x => x.fecha > t).sort((a, z) => a.fecha.localeCompare(z.fecha) || (a.hora || '99').localeCompare(z.hora || '99'))[0] || open.find(x => !x.fecha); const tt = S.app.tasks.filter(x => x.fecha === t); num = !next ? 'Libre' : next.fecha && next.fecha < t ? 'Atrasada' : next.fecha === t ? (next.hora ? horaTx(next.hora) : 'Hoy') : next.fecha ? L.shortDate(next.fecha) : 'Pendiente'; sub = next ? next.texto : tt.length ? tt.filter(x => x.hecho).length + ' de ' + tt.length + ' hechas' : 'sin pendientes'; pct = tt.length ? tt.filter(x => x.hecho).length / tt.length : null; }
  else if (sp.tpl === 'nosotros') { const p = S.shared.filter(x => x.kind === 'plan' && !x.hecho && (!x.fecha || x.fecha >= T())).sort((a, z) => (a.fecha || '9').localeCompare(z.fecha || '9'))[0]; const s = saldoTxt(); num = p ? (p.fecha ? L.shortDate(p.fecha) : 'Pronto') : s.short; sub = p ? p.texto : s.sub; }
  else { const s = spaceSummary(sp); num = s.num; sub = s.sub; pct = s.pct ?? null; warn = !!s.warn; }
  return '<a class="g tile liq ' + d.c + '" href="' + href + '">' + liquido(pct, 'sp-' + sp.id) + '<div class="t-h"><span class="mini">' + ic(d.icon) + '</span><span class="t-tx"><span class="lbl">' + esc(sp.nombre || d.nombre) + (sp.shared ? ' · compartido' : '') + '</span><span class="sub ell">' + esc(sub) + '</span></span>' + (warn ? '<span class="dot"></span>' : '') + '</div><div class="num">' + esc(num) + '</div></a>';
}
function saldoTxt() { const open = S.shared.filter(x => x.kind === 'gasto' && !x.saldado); if (!open.length) return { short: '$ 0', sub: 'cuentas al día', net: 0 };
  let net = 0; const me = S.uid || 'yo'; for (const x of open) { const half = (+x.valor || 0) / 2; net += x.by === me ? half : -half; }
  return { net, short: L.money(Math.abs(net)), sub: net > 0 ? 'te deben' : net < 0 ? 'debes' : 'cuentas al día' }; }

const CUENTAS_UI = [['', 'Todo junto'], 'Nequi', 'Daviplata', 'Bancolombia', 'Davivienda', 'BBVA', 'Banco de Bogotá', 'Nu', 'Lulo', 'Banco', 'Efectivo', 'Ahorros'];
function plataCard() { const pl = L.plata(S.app, S.movs);
  if (!pl) return '<div class="g card menta" style="margin-top:14px;display:flex;gap:10px;align-items:center"><span class="mini menta">' + ic('plata') + '</span><span style="flex:1;min-width:0"><b style="display:block">¿Cuánta plata tienes hoy?</b><span class="sub">Dímelo una vez («tengo 500 mil», «tengo 200 mil en Nequi») y la llevo al día con cada gasto e ingreso.</span></span><button class="btn pri sm" data-a="saldoSheet">Decir</button></div>';
  const cu = Object.entries(pl.cuentas || {}).sort((a, z) => (+z[1].v || 0) - (+a[1].v || 0));
  const bq = L.budget(S.app, S.movs, today()), lv = bq.semanal ? Math.max(0, bq.dispSemana) / bq.semanal : pl.total > 0 ? 0.6 : 0.1;
  return '<div class="g card menta liq" style="margin-top:14px">' + liquido(lv, 'plata-card') + '<div class="top"><div class="lbl">Tu plata · fluido</div><button class="btn tx sm" data-a="saldoSheet">Corregir</button></div><div class="big' + (pl.total < 0 ? ' neg' : '') + '">' + esc(L.money(pl.total)) + '</div>' +
    '<p class="sub" style="margin:6px 0 0">Desde el ' + esc(L.shortDate(L.ymd(new Date(pl.at)))) + ': <span style="color:var(--menta-t)">+' + esc(L.money(pl.ing)) + ' entró</span> · <span>−' + esc(L.money(pl.gas)) + ' gastado</span></p>' +
    (cu.length ? '<p class="sub" style="margin:4px 0 0">Lo último que dijiste: ' + cu.map(([k, x]) => esc(k) + ' ' + esc(L.money(x.v))).join(' · ') + '</p>' : '') + '</div>'; }
function saldoSheet() { const pl = L.plata(S.app, S.movs);
  openSheet(sheetHead('Tu plata', 'Lo que tienes hoy, sumando todo') + '<form data-form="saldo" class="stack" style="margin-top:14px"><label class="f">¿Cuánto tienes?<input name="valor" inputmode="numeric" required placeholder="500000" value="' + (pl ? Math.max(0, Math.round(pl.total)) : '') + '"></label><label class="f">¿Dónde?<select name="cuenta">' + opt(CUENTAS_UI, '') + '</select></label>' +
    '<p class="sub" style="margin:0">«Todo junto» reemplaza el total. Si eliges una cuenta, solo cambio lo de esa cuenta y sumo lo demás.</p><button class="btn pri">Guardar</button></form>'); }
function plataPorPagar() {
  const pp = porPagar(); const mk = L.monthOf(T()); const mes = pp.filter(p => p.fecha.slice(0, 7) <= mk).reduce((a, p) => a + p.valor, 0);
  const row = p => { const k = daysTo(p.fecha); return '<div class="row"><button class="rowb" data-a="edit" data-v="' + p.k + '" data-id="' + esc(p.id) + '"><span style="font-weight:700;display:block">' + esc(p.nombre) + '</span><span class="sub" style="' + (k <= 2 ? 'color:var(--' + (k < 0 ? 'coral' : 'ambar') + '-t);font-weight:700' : '') + '">' + esc(dueTxt(p.fecha) + ' · ' + L.shortDate(p.fecha) + (p.hora ? ' · ' + p.hora : '') + (p.rep ? ' · cada mes' : '')) + '</span></button>' +
    '<span style="display:flex;align-items:center;gap:8px"><span class="amt">' + (p.valor ? esc(L.money(p.valor)) : '<span class="sub">—</span>') + '</span><button class="btn gl sm" data-a="payNow" data-v="' + p.k + '" data-id="' + esc(p.id) + '">Pagué</button></span></div>'; };
  return '<h2>Por pagar</h2><div class="g card ambar">' + (pp.length ? '<div class="sub" style="margin-bottom:4px">' + (mes ? 'Este mes: ' + esc(L.money(mes)) : '') + '</div>' + pp.slice(0, 8).map(row).join('') + (pp.length > 8 ? '<p class="sub">y ' + (pp.length - 8) + ' más</p>' : '') : '<p class="sub" style="margin:4px 0">Nada pendiente. Dicta «pagar el arriendo 900 mil el 5 cada mes».</p>') +
    '<details style="margin-top:8px"><summary class="sub">＋ Agendar un pago</summary><form data-form="pagoNew" class="fr" style="margin-top:10px"><label class="f" style="grid-column:span 2">Qué<input name="nombre" required placeholder="Internet"></label><label class="f">Valor<input name="valor" inputmode="numeric" placeholder="85000"></label><label class="f">Fecha<input name="fecha" type="date" required></label><label class="chk"><input type="checkbox" name="repetir">Cada mes</label><button class="btn gl sm">Agendar</button></form></details></div>';
}
function plataDeudas() {
  const all = S.app.deudas || []; const open = all.filter(d => saldoDeuda(d) > 0); const done = all.length - open.length;
  const debo = open.filter(d => d.dir === 'debo').reduce((a, d) => a + saldoDeuda(d), 0), meDeben = open.filter(d => d.dir === 'meDeben').reduce((a, d) => a + saldoDeuda(d), 0);
  const row = d => { const tot = +d.total || 0, pag = pagadoDeuda(d); return '<div style="padding:10px 0;border-top:1px solid var(--line)"><div class="top"><button class="rowb" style="padding:0;min-height:0" data-a="edit" data-v="deuda" data-id="' + esc(d.id) + '"><span style="font-weight:700;display:block">' + esc(d.quien) + ' <span class="sub">· ' + (d.dir === 'debo' ? 'le debo' : 'me debe') + '</span></span><span class="sub">' + esc('Faltan ' + L.money(saldoDeuda(d)) + ' de ' + L.money(tot) + (d.fecha ? ' · ' + dueTxt(d.fecha).toLowerCase() : '') + (d.cuota ? ' · cuota ' + L.money(d.cuota) : '')) + '</span></button>' +
    '<span style="display:flex;gap:6px;align-items:center"><button class="btn gl sm" data-a="abonoAsk" data-id="' + esc(d.id) + '">' + (d.dir === 'debo' ? 'Abonar' : 'Me pagó') + '</button><button class="ib" data-a="delDeuda" data-id="' + esc(d.id) + '" aria-label="Borrar la deuda con ' + esc(d.quien) + '">' + ic('trash') + '</button></span></div><div class="bar ' + (d.dir === 'debo' ? 'coral' : 'menta') + '" style="margin-top:8px"><i style="width:' + barPct(pag, tot) + '%"></i></div></div>'; };
  return '<h2>Deudas</h2><div class="g card lila"><div class="grid2" style="gap:10px"><div><div class="lbl">Debo</div><div class="num" style="font-size:22px;color:var(--coral-t)">' + esc(L.money(debo)) + '</div></div><div><div class="lbl">Me deben</div><div class="num" style="font-size:22px;color:var(--menta-t)">' + esc(L.money(meDeben)) + '</div></div></div>' +
    open.map(row).join('') + (done ? '<p class="sub" style="margin:8px 0 0">' + done + (done === 1 ? ' deuda saldada' : ' deudas saldadas') + ' (en Mis datos)</p>' : '') +
    (!open.length ? '<p class="sub" style="margin:8px 0 0">Sin deudas. Dicta «le debo 50 mil a Juan» o «Juan me debe 30 lucas».</p>' : '') +
    '<button class="btn pri sm" data-a="plRapido" data-v="deuda" style="margin-top:12px;width:100%">＋ Agregar deuda</button><details style="margin-top:8px"><summary class="sub">Formulario completo</summary><form data-form="deudaNew" class="fr" style="margin-top:10px"><label class="f">Tipo<select name="dir"><option value="debo">Yo debo</option><option value="meDeben">Me deben</option></select></label><label class="f">Quién<input name="quien" required placeholder="Juan, banco…"></label><label class="f">Valor total<input name="valor" inputmode="numeric" required placeholder="200000"></label><label class="f">Pagar antes del<input name="fecha" type="date"></label><label class="f">Cuota (opcional)<input name="cuota" inputmode="numeric"></label><div style="display:flex;align-items:flex-end"><button class="btn gl sm" style="width:100%">Agregar</button></div></form></details></div>';
}
// Plata ordenada: botones rápidos arriba, secciones con pestañas y el día a día con calendario y búsqueda.
const PL = { tab: 'resumen', dia: '', q: '' };
const PL_RUTA = { deudas: 'deudas', porpagar: 'pagos', movimientos: 'dia', metas: 'metas' };
const PL_RAP = [['gasto', 'Gasto', 'coral', 'plata'], ['ingreso', 'Ingreso', 'menta', 'plus'], ['deuda', 'Deuda', 'lila', 'doc'], ['pago', 'Por pagar', 'ambar', 'bell'], ['ahorro', 'Ahorro', 'cielo', 'leaf']];
const plataRapidos = () => '<div class="rapidos" role="group" aria-label="Anotar rápido">' + PL_RAP.map(([k, n, c, i]) => '<button class="rap g" data-a="plRapido" data-v="' + k + '"><span class="mini ' + c + '">' + ic(i) + '</span>' + n + '</button>').join('') + '<button class="rap g" data-a="dictar" data-v=""><span class="mini">' + ic('mic') + '</span>Dictar</button></div>';
function plataTabs() { const nd = (S.app.deudas || []).filter(d => saldoDeuda(d) > 0).length, np = porPagar().length;
  const tabs = [['resumen', 'Resumen'], ['dia', 'Día a día'], ['deudas', 'Deudas' + (nd ? ' ' + nd : '')], ['pagos', 'Pagos' + (np ? ' ' + np : '')], ['metas', 'Metas']];
  return '<div class="tabs" role="tablist" aria-label="Secciones de Plata">' + tabs.map(([k, n]) => '<button class="tab" role="tab" data-a="plTab" data-v="' + k + '" aria-selected="' + (PL.tab === k) + '">' + n + '</button>').join('') + '</div>'; }
const DIAS_C = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'];
function plataDia() { const t = T(), d0 = PL.dia || t, base = today(), dias = [];
  for (let i = 0; i < 7; i++) { const x = new Date(base.getFullYear(), base.getMonth(), base.getDate() - i); dias.push([L.ymd(x), x]); }
  const strip = '<div class="dias" role="group" aria-label="Elige el día">' + dias.map(([k, x]) => { const n = S.movs.filter(m => m.fecha === k).length; return '<button class="dia" data-a="plDia" data-v="' + k + '" aria-pressed="' + (k === d0) + '"><small>' + (k === t ? 'hoy' : DIAS_C[x.getDay()]) + '</small><b>' + x.getDate() + '</b>' + (n ? '<i></i>' : '') + '</button>'; }).join('') + '</div>';
  return '<div class="g card" style="margin-top:14px">' + strip + '<div class="fr" style="margin-top:10px"><label class="f">Otro día<input type="date" data-f="plDiaIn" value="' + esc(d0) + '" max="' + t + '"></label><label class="f">Buscar<input type="search" data-f="plQ" placeholder="Ej.: almuerzo" value="' + esc(PL.q) + '"></label></div></div>' +
    '<div id="plList">' + plLista(d0) + '</div>'; }
function plLista(d0) { const q = L.norm(PL.q || '').trim();
  const ms = q ? S.movs.filter(m => L.norm([m.concepto, m.cat, m.medio, m.tipo].join(' ')).includes(q)).sort((a, z) => z.fecha.localeCompare(a.fecha) || (z.at || 0) - (a.at || 0)).slice(0, 40) : S.movs.filter(m => m.fecha === d0).sort((a, z) => (z.at || 0) - (a.at || 0));
  const gas = ms.filter(m => m.tipo === 'Gasto').reduce((a, m) => a + m.valor, 0), ing = ms.filter(m => m.tipo === 'Ingreso').reduce((a, m) => a + m.valor, 0);
  const tit = q ? 'Resultados · ' + ms.length : (d0 === T() ? 'Hoy' : L.longDate(new Date(d0 + 'T12:00:00')));
  return '<h2>' + esc(tit) + '</h2><div class="grid2"><div class="g card"><div class="lbl">Gastado</div><div class="num">' + esc(L.money(gas)) + '</div></div><div class="g card"><div class="lbl">Entró</div><div class="num" style="color:var(--menta-t)">' + esc(L.money(ing)) + '</div></div></div>' +
    '<div class="g card" style="margin-top:12px">' + (ms.length ? ms.map(rowMov).join('') : '<p class="sub" style="margin:4px 0">' + (q ? 'Nada con esa palabra.' : 'Nada anotado este día. Toca Gasto o Ingreso arriba, o dicta.') + '</p>') + '</div>'; }
function vPlata() {
  const d = today(), b = L.budget(S.app, S.movs, d), mk = L.monthOf(T()), mes = L.MESES[d.getMonth()];
  const dl = L.daily(S.movs, d, 14), mx = Math.max(1, ...dl.map(x => x.v));
  const delta = b.prevGas > 0 ? Math.round((b.s.gas / b.prevGas - 1) * 100) : null;
  const sheetOn = S.app.sheet.on && S.app.sheet.id; const pend = S.movs.filter(x => x.sheet === 'pend');
  const recent = S.movs.filter(x => L.monthOf(x.fecha) === mk).sort((a, z) => z.fecha.localeCompare(a.fecha) || (z.at || 0) - (a.at || 0)).slice(0, 5);
  const hs = sheetOf('user');
  const tab = PL.tab;
  const cuerpo = tab === 'dia' ? plataDia() : tab === 'deudas' ? plataDeudas() : tab === 'pagos' ? plataPorPagar() : tab === 'metas' ? ('<h2>Metas de ahorro</h2><div class="g card">' + (S.app.metas.length ? '' : '<p class="sub" style="margin:4px 0">Aún no tienes metas. Crea una abajo o dicta «ahorré 50 mil para el viaje».</p>') + S.app.metas.map(m => { const p = m.objetivo ? m.ahorrado / m.objetivo : 0; return '<div class="cielo" style="padding:10px 0"><div class="top"><strong>' + esc(m.nombre) + '</strong><span class="sub">' + Math.round(p * 100) + ' %</span></div><div class="bar" style="margin:8px 0"><i style="width:' + barPct(m.ahorrado, m.objetivo) + '%"></i></div><div class="top"><span class="sub">' + esc(L.money(m.ahorrado)) + ' de ' + esc(L.money(m.objetivo)) + (m.fecha ? ' · para ' + esc(L.shortDate(m.fecha)) : '') + '</span><span style="display:flex;gap:6px"><button class="btn gl sm" data-a="aportar" data-id="' + esc(m.id) + '">Aportar</button><button class="ib" data-a="delMeta" data-id="' + esc(m.id) + '" aria-label="Quitar meta ' + esc(m.nombre) + '">' + ic('trash') + '</button></span></div></div>'; }).join('') +
  '<form data-form="meta" class="fr" style="margin-top:12px"><label class="f">Meta<input name="nombre" required placeholder="Viaje"></label><label class="f">Valor objetivo<input name="objetivo" inputmode="numeric" required placeholder="5000000"></label><label class="f">Fecha límite<input name="fecha" type="date"></label><div style="display:flex;align-items:flex-end"><button class="btn gl sm" style="width:100%">Agregar</button></div></form></div>') :
  (plataOrden(b).html + '<div class="g card cifras" hidden>' + cifra('Gastado en ' + mes, L.money(b.s.gas), '') + cifra('Entró', L.money(b.s.ing), 'menta') + cifra('Ahorrado', L.money(b.s.aho), 'cielo') + '</div>' +
  (sinCat().length ? '<button class="g card fila-b" data-a="clasifSheet"><span class="mini coral">' + ic('plata') + '</span><span class="fila-col"><b>' + sinCat().length + (sinCat().length === 1 ? ' gasto' : ' gastos') + ' sin categoría</b><span class="sub">Dime en qué fueron</span></span><span class="sub" aria-hidden="true" style="font-size:20px">›</span></button>' : '') +
  '<div class="sec"><span class="sec-t">Últimos</span>' + (recent.length ? '<button class="btn tx sm" data-a="plTab" data-v="dia">Día a día</button>' : '') + '</div><div class="g card lista">' + (recent.length ? recent.map(rowMov).join('') : '<p class="sub" style="margin:4px 0">Aún no hay movimientos este mes.</p>') + '</div>' +
  '<details class="g card mas"><summary><span class="sec-t">Ver más</span><span class="sub">Plan del mes, gráfica, categorías y tu hoja</span></summary>' +
  '<div class="g card" style="margin-top:12px"><div class="top"><strong>Tu plan del mes</strong><span class="sub">sobre ' + esc(L.money(b.ref)) + '</span></div>' +
  [['Fijos', 'menta', b.s.bol.Fijos, b.meta.Fijos, S.app.plan.fijos], ['Libre', 'ambar', b.s.bol.Libre, b.meta.Libre, S.app.plan.libre], ['Ahorro', 'cielo', b.s.aho, b.meta.Ahorro, S.app.plan.ahorro]].map(([n, c, v, m, p]) =>
    '<div class="' + c + '" style="margin-top:12px"><div class="top" style="font-size:15px"><span>' + n + ' · ' + p + ' %</span><span class="amt">' + esc(L.money(v)) + ' <span class="sub">/ ' + esc(L.money(m)) + '</span></span></div><div class="bar' + (n !== 'Ahorro' && v > m && m > 0 ? ' over' : '') + '" style="margin-top:6px"><i style="width:' + barPct(v, m) + '%"></i></div></div>').join('') + '</div>' +
  '<div class="g card menta" style="margin-top:12px"><div class="top"><strong>Gasto por día</strong><span class="sub">últimos 14 días</span></div><div class="bars" style="margin-top:12px" role="img" aria-label="Gasto diario de los últimos 14 días">' + dl.map(x => '<span class="' + (x.v ? '' : 'z') + '" style="height:' + Math.max(3, x.v / mx * 100) + '%" title="' + esc(L.shortDate(x.d) + ': ' + L.money(x.v)) + '"></span>').join('') + '</div><div class="xl"><span>' + esc(L.shortDate(dl[0].d)) + '</span><span></span><span style="text-align:right">hoy</span></div></div>' +
  '<details class="g card" style="margin-top:12px"><summary><strong>Categorías</strong></summary>' + CATS.map(c => { const v = b.s.cat[c] || 0, tope = +S.app.topes[c] || 0; return '<div style="padding:8px 0"><div class="top" style="font-size:15px"><span>' + c + '</span><span class="amt">' + esc(L.money(v)) + ' <span class="sub">/ ' + esc(L.money(tope)) + '</span></span></div><div class="bar ' + (L.BOLSILLO[c] === 'Fijos' ? 'menta' : 'ambar') + (v > tope && tope ? ' over' : '') + '" style="margin-top:6px"><i style="width:' + barPct(v, tope) + '%"></i></div></div>'; }).join('') + '</details>' +
  (S.mode === 'db' && window.SD_CLOUD ? '<div class="cifra" style="margin-top:12px"><span class="cifra-t">Mi hoja de economía<small>Excel con tus datos al momento</small></span>' + sheetBtn('user', 'Abrir') + '</div>' : '') + '</details>');
  return header('Plata', 'Plata · ' + mes, 'menta') + plataTabs() + '<div class="pl-cuerpo">' + cuerpo + '</div>' + plataRapidos() + plataCard() +
  (!window.SD_CLOUD && sheetOn ? '<div class="g card" style="margin-top:12px"><strong>Google Sheets vinculada</strong><p class="sub" style="margin:4px 0 0">' + (MCP ? 'Cada movimiento nuevo se copia a la pestaña Movimientos.' : 'La conexión con Google no está disponible en esta vista.') + '</p>' + (S.sheetErr ? '<p style="margin:8px 0 0;font-size:14px;color:var(--coral-t)">' + esc(S.sheetErr) + '</p>' : '') + (pend.length && MCP ? '<button class="btn gl sm" data-a="sendPend" style="margin-top:10px">Enviar ' + pend.length + ' pendiente' + (pend.length > 1 ? 's' : '') + '</button>' : '') + '<p class="sub" style="margin:8px 0 0"><a href="https://docs.google.com/spreadsheets/d/' + esc(S.app.sheet.id) + '/edit" style="color:var(--cielo-t)">Abrir la hoja</a></p></div>' : '');
}
const cifra = (t, v, c, sm) => '<div class="cifra"><span class="cifra-t">' + esc(t) + (sm ? '<small>' + esc(sm) + '</small>' : '') + '</span><span class="cifra-v"' + (c ? ' style="color:var(--' + c + '-t)"' : '') + '>' + esc(v) + '</span></div>';
const TIPO_UI = { Gasto: ['coral', 'Gasto', '−', 'var(--ink)'], Ingreso: ['menta', 'Ingreso', '+', 'var(--menta-t)'], Ahorro: ['cielo', 'Ahorro', '→ ', 'var(--cielo-t)'] };
const rowMov = x => { const t = TIPO_UI[x.tipo] || TIPO_UI.Gasto; return '<div class="row mov"><button class="rowb" data-a="edit" data-v="mov" data-id="' + esc(x.id) + '"><span class="mov-p ' + t[0] + '" title="' + t[1] + '"></span><span class="mov-tx"><b>' + esc(x.concepto) + '</b><small>' + esc(x.cat + ' · ' + L.shortDate(x.fecha)) + (x.compartido ? ' · compartido' : '') + (x.sheet === 'pend' ? ' · sin enviar' : '') + '</small></span></button><span class="amt" style="color:' + t[3] + '">' + t[2] + esc(L.money(x.valor)) + '</span></div>'; };

function vMov() {
  const d = today(), t = T(), h = hab(t), am = S.app.aguaMeta, pm = S.app.pasosMeta, meta = S.app.movMeta;
  const days = []; for (let i = 6; i >= 0; i--) days.push(L.ymd(L.addDays(d, -i)));
  const st = L.streak(S.app.habits, d, x => x.entreno || (x.pasos || 0) >= pm), stA = L.streak(S.app.habits, d, x => (x.agua || 0) >= am);
  const km = days.reduce((a, k) => a + (hab(k).km || 0), 0), ent = days.filter(k => hab(k).entreno).length;
  const gymH = S.app.gym ? gymCard(true) || '<div class="g card gym-c"><span class="sub">Gimnasio</span><p class="gym-tx">Hoy es día de descanso.</p></div>' : '<div class="g card gym-c"><span class="sub">Gimnasio</span><p class="gym-tx">Planea tu semana de entreno: qué te toca cada día y a qué hora.</p></div>';
  return header('Movimiento', 'Meta · ' + METAS_MOV[meta], 'coral') + gymH + '<button class="btn gl" style="width:100%;margin-top:10px" data-a="gymAbrir">' + (S.app.gym ? 'Cambiar mi semana de entreno' : 'Planear mi semana de entreno') + '</button>' +
  '<div class="metas5" role="group" aria-label="Meta de movimiento">' + Object.entries(METAS_MOV).map(([k, v]) => '<button data-a="setMovMeta" data-v="' + k + '" aria-label="' + v + '" aria-pressed="' + (k === meta) + '">' + ({ fuerza: 'Fuerza', correr: 'Correr', caminar: 'Caminar', deporte: 'Deporte', suave: 'Suave' }[k] || v) + '</button>').join('') + '</div>' +
  '<div class="g card coral tint" style="margin-top:12px"><div class="top"><div><div class="lbl">Hoy</div><div class="num">' + (h.entreno ? 'Entreno hecho' : 'Entreno pendiente') + '</div></div><button class="btn pri c sm" data-a="toggleEntreno" aria-pressed="' + !!h.entreno + '">' + (h.entreno ? 'Desmarcar' : 'Marcar hecho') + '</button></div>' +
  '<div class="fr" style="margin-top:12px"><label class="f">Minutos<input data-f="habNum" data-k="min" inputmode="numeric" value="' + esc(h.min || '') + '" placeholder="45"></label>' + (meta === 'correr' || meta === 'caminar' ? '<label class="f">Km<input data-f="habNum" data-k="km" inputmode="decimal" value="' + esc(h.km || '') + '" placeholder="5"></label>' : '<label class="f">Nota<input data-f="habTxt" data-k="nota" value="' + esc(h.nota || '') + '" placeholder="Pierna, 5 ejercicios"></label>') + '</div></div>' +
  '<div class="grid2" style="margin-top:12px"><div class="g card coral"><div class="lbl">Agua</div><div class="top"><div class="num">' + (h.agua || 0) + ' <span class="sub">/ ' + am + '</span></div>' + ring((h.agua || 0) / am, 'coral', 40, 5) + '</div><div style="display:flex;gap:6px;margin-top:10px"><button class="btn gl sm" style="flex:1" data-a="addAgua" aria-label="Sumar un vaso">+1</button><button class="btn gl sm" style="flex:1" data-a="subAgua" aria-label="Restar un vaso">−1</button></div></div>' +
  '<div class="g card coral"><div class="lbl">Pasos</div><div class="top"><div class="num">' + (h.pasos || 0).toLocaleString('es-CO') + '</div>' + ring((h.pasos || 0) / pm, 'coral', 40, 5) + '</div><label class="sr" for="pasosIn">Pasos de hoy</label><input id="pasosIn" data-f="habNum" data-k="pasos" inputmode="numeric" placeholder="Meta ' + pm.toLocaleString('es-CO') + '" value="' + esc(h.pasos || '') + '" style="margin-top:10px"></div></div>' +
  '<div class="g card coral" style="margin-top:12px"><div class="top"><strong>Esta semana</strong><span class="sub">' + ent + ' de 7 días' + (km ? ' · ' + km.toLocaleString('es-CO') + ' km' : '') + ' · racha ' + st + ' · agua ' + stA + '</span></div><div class="wk" style="margin-top:12px">' + days.map(k => '<span class="' + (hab(k).entreno ? 'on' : '') + '"></span>').join('') + '</div><div class="xl">' + days.map(k => '<span>' + 'DLMMJVS'[L.fromYmd(k).getDay()] + '</span>').join('') + '</div></div>' +
  '<p class="note">Los pasos se escriben a mano en este prototipo; en la app de iPhone llegarán solos desde Salud.</p>';
}

/* ================= Instalar y ayuda ================= */
let INSTALL_EVT = null;
const lsGet = k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, lsSet = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
addEventListener('beforeinstallprompt', e => { e.preventDefault(); INSTALL_EVT = e; if (S.loaded) render(); });
addEventListener('appinstalled', () => { INSTALL_EVT = null; lsSet('da-inst', '1'); if (S.loaded) render(); toast('Listo: Daily App quedó en tu pantalla de inicio'); });
const installed = () => isStandalone() || lsGet('da-inst') === '1';
function firstRows() { let h = ''; const rows = [];
  if (!S.app.helpSeen) h += '<a class="hoy g" href="#ayuda" style="margin-top:10px;text-decoration:none"><span class="mini lila">' + ic('help') + '</span><span style="flex:1;min-width:0"><span class="sub" style="display:block">¿Primera vez?</span><span style="display:block;font-weight:600">Aprende a usar Daily App en 2 minutos</span></span><span class="sub" aria-hidden="true" style="font-size:20px">›</span></a>';
  if (h) rows.push(h), h = '';
  if (!installed() && lsGet('da-inst-no') !== '1') h += '<button class="hoy g" data-a="installSheet" style="margin-top:10px"><span class="mini cielo">' + ic('phone') + '</span><span style="flex:1;min-width:0"><span class="sub" style="display:block">Tenla como app</span><span style="display:block;font-weight:600">' + (/Android/.test(navigator.userAgent) ? 'Descarga la app para Android' : 'Instala Daily App en tu pantalla de inicio') + '</span></span><span class="sub" aria-hidden="true" style="font-size:20px">›</span></button>';
  if (h) rows.push(h);
  const row = (a, c, icn, sub, t) => '<button class="hoy g" data-a="' + a + '" style="margin-top:10px"><span class="mini ' + c + '">' + ic(icn) + '</span><span style="flex:1;min-width:0"><span class="sub" style="display:block">' + sub + '</span><span style="display:block;font-weight:600">' + t + '</span></span><span class="sub" aria-hidden="true" style="font-size:20px">›</span></button>';
  const nv = ideasNuevas(); if (nv.length) rows.unshift(row('ideasSheet', nv[0].estado === 'consulta' ? 'ambar' : 'menta', 'spark', ideaFila(nv[0]), esc(ideaTit(nv[0]))));
  const C = S.mode === 'db' ? coupleNow() : null;
  if (C && !C.partner_id && lsGet('da-par-no') !== '1') rows.push(row('parejaSheet', 'lila', 'nos', 'Nosotros', 'Conecta a tu pareja'));
  if (!(+S.app.ingresoMensual) && S.movs.length >= 3 && lsGet('da-ing-no') !== '1') rows.push(row('ingresoSheet', 'menta', 'plata', 'Plata', '¿Cuánto te entra al mes? Te digo cuánto puedes gastar'));
  const nc = sinCat().length; if (nc >= 2) rows.push(row('clasifSheet', 'coral', 'plata', 'Plata', nc + ' gastos sin categoría: clasifícalos en un toque'));
  return rows.slice(0, 2).join(''); }
function installSheet(viaChrome) {
  if (viaChrome === true && INSTALL_EVT) { const ev = INSTALL_EVT; ev.prompt(); ev.userChoice.then(r => { if (r && r.outcome === 'accepted') { INSTALL_EVT = null; lsSet('da-inst', '1'); render(); } }).catch(() => {}); return; }
  const ios = isIOS(), ua = navigator.userAgent, samsung = /SamsungBrowser/.test(ua), android = /Android/.test(ua), iosOtro = ios && /CriOS|FxiOS|EdgiOS|Brave|OPiOS/.test(ua);
  const steps = installed() ? ['Ya la tienes instalada en este celular. Ábrela desde el ícono de Daily App.']
    : android ? ['Toca <b>Descargar la app</b> (arriba). Si el navegador pregunta, toca <b>«Descargar de todas formas»</b>.', 'Abre <b>DailyApp.apk</b> desde la notificación o la carpeta Descargas.', 'Si te lo pide, activa <b>«Permitir de esta fuente»</b> y vuelve atrás.', 'Toca <b>Instalar</b> y <b>Abrir</b>. Inicia sesión una vez y listo.']
    : ios ? [(iosOtro ? '<b>Importante:</b> en iPhone hazlo desde <b>Safari</b>. Copia el enlace (botón de arriba), ábrelo en Safari y sigue estos pasos.' : 'Estás en Safari: perfecto.'), 'Toca los <b>tres puntos ⋯</b> (abajo a la derecha) y luego <b>Compartir</b>. En iPhone más viejo, toca directo el cuadrito con flecha ⬆︎.', 'Baja la lista (desliza hacia arriba) hasta <b>«Agregar a pantalla de inicio»</b>.', 'Baja y toca <b>«Agregar a pantalla de inicio»</b>. Si no aparece, toca «Editar acciones» y agrégalo.', 'Toca <b>«Agregar»</b>.', 'Abre Daily App desde el ícono nuevo e inicia sesión una vez. Desde ahí también funcionan los avisos.']
    : ['En la barra de direcciones toca el ícono de instalar (una pantalla con flecha) o el menú del navegador › «Instalar Daily App».', 'Ábrela desde el ícono e inicia sesión una vez.'];
  openSheet(sheetHead('Instalar Daily App', 'Queda como ícono en tu pantalla de inicio') +
    '<div class="g card" style="margin-top:14px;display:flex;gap:14px;align-items:center"><img src="/icons/logo-96.png" width="56" height="56" alt="" style="border-radius:16px"><div><b>Daily App</b><div class="sub">Se abre a pantalla completa, sin barra del navegador, y te puede mandar avisos.</div></div></div>' +
    (android && !installed() ? '<a class="btn pri" style="width:100%;margin-top:12px;min-height:54px;font-size:17px" href="/apk/DailyApp.apk" download="DailyApp.apk">' + ic('phone', '#0B0C10') + 'Descargar la app (APK · 2 MB)</a>' : '') +
    (ios && iosOtro && !installed() ? '<button class="btn pri" style="width:100%;margin-top:12px" data-a="copyLink">Copiar enlace para abrir en Safari</button>' : '') +
    '<ol class="g card" style="margin:12px 0 0;padding:16px 16px 16px 36px;line-height:1.6;font-size:15px">' + steps.map(x => '<li style="margin-bottom:6px">' + x + '</li>').join('') + '</ol>' +
    (android && INSTALL_EVT && !installed() ? '<button class="btn gl" style="width:100%;margin-top:10px" data-a="installChrome">O instalar sin APK (desde el navegador)</button>' : '') +
    '<h2>Invita a alguien</h2><div class="g card"><p style="margin:0 0 10px;font-size:14px">Mándale el enlace: crea su cuenta con su correo y sus datos quedan solo para esa persona.</p><button class="btn gl" style="width:100%" data-a="shareApp">Compartir Daily App</button></div>' +
    '<div style="display:flex;gap:8px;margin-top:16px"><button class="btn gl" style="flex:1" data-a="installNo">Ahora no</button><button class="btn pri" style="flex:1" data-a="closeSheet">Entendido</button></div>'); }
async function shareApp() { const url = location.origin + '/descargar'; const tx = 'Te invito a Daily App: tu día, tu plata y tus planes en un solo lugar. Ábrelo, crea tu cuenta y agrégalo a tu pantalla de inicio.';
  try { if (navigator.share) { await navigator.share({ title: 'Daily App', text: tx, url }); return; } } catch (e) { if (e && e.name === 'AbortError') return; }
  try { await navigator.clipboard.writeText(tx + ' ' + url); toast('Enlace copiado: pégalo en WhatsApp'); } catch (e) { toast(url); } }

const tryBtn = t => '<button type="button" data-a="tryPhrase" data-v="' + esc(t) + '">«' + esc(t) + '»</button>';
const helpSec = (title, sub, body, c, open) => '<details class="g card" style="margin-top:12px"' + (open ? ' open' : '') + '><summary><span class="mini ' + c + '" aria-hidden="true">' + ic({ lila: 'help', menta: 'mic', ambar: 'plata', cielo: 'agenda', coral: 'heart' }[c] || 'help') + '</span><span style="flex:1;min-width:0"><strong style="display:block">' + title + '</strong>' + (sub ? '<span class="sub">' + sub + '</span>' : '') + '</span></summary><div style="margin-top:12px;font-size:15px;line-height:1.55">' + body + '</div></details>';
function vAyuda() {
  if (!S.app.helpSeen) { S.app.helpSeen = true; saveApp(); }
  const P = (t) => '<p style="margin:0 0 10px">' + t + '</p>';
  return header('Cómo usar Daily App', 'Guía rápida', 'lila') +
  '<div class="g card lila tint" style="margin-top:14px"><div style="display:flex;gap:12px;align-items:center"><img src="/icons/logo-96.png" width="52" height="52" alt="" style="border-radius:15px"><div><b style="font-size:18px">Dile las cosas como se las dirías a alguien</b><div class="sub">Daily App entiende, arma la tarjeta y tú solo confirmas.</div></div></div>' +
  '<ol style="margin:14px 0 0;padding-left:20px;line-height:1.6"><li>Escribe o toca el <b>micrófono</b> en la barra de abajo.</li><li>Revisa la tarjeta que aparece (puedes corregir).</li><li>Toca <b>Guardar</b>. Si te equivocas, toca <b>Cancelar</b>.</li></ol>' +
  '<div style="display:flex;gap:8px;margin-top:14px;flex-wrap:wrap"><button class="btn pri" style="flex:1 1 140px" data-a="tryPhrase" data-v="gasté 10K en almuerzo">Probar un ejemplo</button><button class="btn gl" style="flex:1 1 140px" data-a="vHelp">' + ic('mic') + 'Cómo hablarle</button></div></div>' +
  '<h2>Qué le puedes decir</h2><p class="sub" style="margin:-4px 4px 4px">Toca una frase para probarla. Siempre te muestra la tarjeta antes de guardar.</p>' +
  helpSec('Plata', 'Gastos, ingresos, pagos y deudas', '<div class="helpq">' + ['gasté 10K en almuerzo', 'me pagaron 2 palos', 'ahorré 100 mil', 'tengo que pagar el arriendo 900 mil el 5 cada mes', 'le debo 200 mil a mi mamá, se lo pago el 30', 'pagué 60 mil del mercado, mitad y mitad'].map(tryBtn).join('') + '</div>', 'ambar', true) +
  helpSec('Recordatorios', 'Te avisa a la hora', '<div class="helpq">' + ['recuérdame en 20 minutos sacar la ropa', 'avísame a las 5 que llame a Juan', 'recuérdame en 7 días renovar el SOAT'].map(tryBtn).join('') + '</div>', 'menta') +
  helpSec('Agenda y planes', 'Tareas, citas y planes', '<div class="helpq">' + ['mañana a las 3 cita con el odontólogo', 'comprar leche y pan', 'el sábado cine con mi novia'].map(tryBtn).join('') + '</div>', 'cielo') +
  helpSec('Varias cosas a la vez', 'En una sola frase', '<div class="helpq">' + ['gasté 20 mil en gasolina y recuérdame a las 6 llamar a mamá', 'caminé 40 minutos y tomé 3 vasos de agua'].map(tryBtn).join('') + '</div>', 'coral') +
  helpSec('Pregúntale o busca', 'Sin buscar en menús', '<div class="helpq">' + ['¿cuánto gasté este mes?', '¿cuánto gasté en comida esta semana?', '¿qué tengo mañana?', '¿cuánto debo?', 'busca arriendo'].map(tryBtn).join('') + '</div>', 'lila') +
  '<h2>Habla como hablas</h2>' +
  helpSec('Plata en colombiano', '10K, lucas, barras, palos', '<div class="fr" style="gap:6px 12px">' + [['10K · 10 lucas · 10 barras', '$10.000'], ['10 pesos (para hablar de miles)', '$10.000'], ['media luca', '$500'], ['una gamba', '$100.000'], ['2 palos · 2 melones', '$2.000.000']].map(([a, b]) => '<span>' + a + '</span><b class="amt">' + b + '</b>').join('') + '</div>', 'ambar') +
  helpSec('Fechas y horas', 'Mañana, el viernes, en 7 días…', P('Entiende <b>hoy, mañana, pasado mañana, el viernes, el 15, en 20 minutos, en 2 horas, en 7 días, la próxima semana, en un mes</b>.') + P('«A las 5» se entiende como de la tarde. Si quieres otra, di «5 de la mañana» o «5 am».') + P('Si no dices la hora en un recordatorio, te avisa a las 9:00 a. m. de ese día (o en 15 minutos si es para ya). Puedes cambiarla en la tarjeta.'), 'cielo') +
  '<h2>Conoce la app</h2>' +
  helpSec('Tu inicio y las recomendaciones', 'Lo importante de hoy', P('La línea <b>«Hoy»</b> te recomienda lo que toca: pagos que vencen, deudas por abonar, metas y hábitos del día. Tócala para verlas todas y resolverlas con un toque.') + P('La fila de <b>Recordatorios</b> te muestra el próximo. Abajo están tus <b>espacios</b>: toca uno para ver el detalle.') + P('Mientras más registras, mejores son las recomendaciones.'), 'lila') +
  helpSec('Tus espacios', 'Elige qué quieres organizar', P('<b>Plata</b>, <b>Agenda</b>, <b>Movimiento</b> (agua, pasos, ejercicio) y <b>Nosotros</b> (pareja). Además: Hogar, Sueño, Cocina, Estudio, Trabajo, Ánimo, Vehículo, Mascota, Salud y Hábitos.') + P('Agrégalos, quítalos u ordénalos en <b>Menú › Ajustes › Mis espacios</b>. Lo que dices se guarda solo en el espacio que corresponde.'), 'cielo') +
  helpSec('Cómo entiendo la plata', 'Gasto, ingreso, ahorro, tu plata, pago y deuda', P('<b>Gasto</b> (resta): «gasté 20 mil en almuerzo». <b>Ingreso</b> (suma): «recibí», «me pagaron», «me entraron», «ingresé 100 mil». <b>Ahorro</b>: «ahorré 50 mil». <b>Tu plata</b>: «tengo 500 mil» o «tengo 200 mil en Nequi» — no es gasto ni ingreso, es cuánto tienes; desde ahí sumo lo que entra y resto lo que gastas.') + P('<b>Pago agendado</b>: lo que tienes que pagar en una fecha (aparece en «Por pagar» con el botón «Pagué»). <b>Deuda</b>: lo que debes o te deben, con abonos y saldo.') + P('<b>Mi hoja</b> abre un Excel con todo tu resumen, siempre al día.') + '<a class="btn gl sm" href="#plata">Ir a Plata</a>', 'ambar') +
  helpSec('Recordatorios y avisos', 'Que el celular te avise', P('Activa los avisos una vez en <b>Recordatorios › Activar avisos</b>. En iPhone primero instala la app en la pantalla de inicio.') + '<a class="btn gl sm" href="#recordatorios">Ir a Recordatorios</a>', 'menta') +
  helpSec('En pareja', 'Qué se comparte', P('En <b>Nosotros</b> uno comparte su código y el otro lo escribe. Se comparten planes, cuentas a medias y los gastos que marques «De los dos». Lo demás es solo tuyo.'), 'coral') +
  helpSec('Instala la app', 'Como ícono en tu celular', P('Se abre a pantalla completa y te manda avisos.') + '<div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn pri sm" data-a="installSheet">Cómo instalarla</button><button class="btn gl sm" data-a="shareApp">Invitar a alguien</button></div>', 'cielo') +
  (S.mode === 'db' ? helpSec('Sin abrir la app', 'Siri, widget y calendario', P('En iPhone dile <b>«Oye Siri, apunta esto»</b> y dicta lo que gastaste, o <b>«Oye Siri, mi día»</b> para oír tus pendientes. Ponlo también como widget en tu pantalla de inicio.') + P('Tus pagos, recordatorios y planes pueden aparecer solos en el <b>calendario</b> de tu celular.') + '<button class="btn gl sm" data-a="siriSheet">' + ic('mic') + 'Configurarlo (5 min)</button>', 'cielo') : '') +
  helpSec('Hazla tuya', 'Personaliza y elige tus avisos', P('En el inicio toca <b>Personalizar</b>: deja solo lo que te sirve, cambia el color y usa el modo compacto. Toca la Palabra del día y <b>📌 Fíjala</b> si quieres verla siempre.') + P('Cuando la app entiende bien lo que dices, <b>lo guarda al instante</b> y te muestra qué guardó, con <b>Editar</b> y <b>Cancelar</b>. Si algo no está claro, te pregunta.') + '<div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn gl sm" data-a="homeSheet">Personalizar</button><button class="btn gl sm" data-a="notifSheet">Notificaciones</button></div>', 'menta') +
  helpSec('Tus datos', 'Seguros y solo tuyos', P('Solo tú ves lo tuyo. Todo se guarda en la nube con tu correo; si no hay señal, se guarda en el celular y se sube después.') + P('Guarda tu <b>código de recuperación</b>: con él recuperas la cuenta si olvidas la contraseña. En <b>Mis datos</b> puedes ver, editar, exportar o respaldar todo.') + '<button class="btn gl sm" data-a="goDatos">Abrir Mis datos</button>', 'lila') +
  '<div class="g card" style="margin-top:18px;text-align:center"><b>¿Algo no funciona o tienes una idea?</b><p class="sub" style="margin:6px 0 12px">Cada comentario se revisa y se mejora la app.</p><button class="btn gl" data-a="feedbackSheet">Opinar</button></div>' +
  '<p class="sub" style="text-align:center;margin:14px 0 0">Daily App · versión ' + esc(window.APP_VERSION || '') + '</p>';
}

/* ================= Recordatorios ================= */
const pad2 = n => String(n).padStart(2, '0');
const hm = d => { let h = d.getHours(); const ap = h < 12 ? 'a. m.' : 'p. m.'; h = h % 12 || 12; return h + ':' + pad2(d.getMinutes()) + ' ' + ap; };
function fmtAt(at) { const d = new Date(at), t = today(); const k = Math.round((new Date(d.getFullYear(), d.getMonth(), d.getDate()) - new Date(t.getFullYear(), t.getMonth(), t.getDate())) / 864e5);
  return (k === 0 ? 'hoy' : k === 1 ? 'mañana' : k === -1 ? 'ayer' : L.shortDate(L.ymd(d))) + ' a las ' + hm(d); }
function relTxt(at) { const m = Math.round((at - Date.now()) / 60000), a = Math.abs(m); if (a < 1) return 'ahora';
  const s = a < 60 ? a + ' min' : a < 1440 ? Math.floor(a / 60) + ' h' + (a % 60 ? ' ' + (a % 60) + ' min' : '') : Math.round(a / 1440) + (Math.round(a / 1440) === 1 ? ' día' : ' días'); return (m > 0 ? 'en ' : 'hace ') + s; }
const localDT = at => { const d = new Date(at); return L.ymd(d) + 'T' + pad2(d.getHours()) + ':' + pad2(d.getMinutes()); };
const fromLocalDT = v => { const m = String(v || '').match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/); return m ? new Date(+m[1], +m[2] - 1, +m[3], +m[4], +m[5]).getTime() : NaN; };
const cap = t => t ? t.charAt(0).toUpperCase() + t.slice(1) : t;
const isIOS = () => /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const isStandalone = () => navigator.standalone === true || (window.matchMedia && matchMedia('(display-mode: standalone)').matches);
const pushCapable = () => 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
function pushState() { if (S.mode !== 'db' || !window.SD_CLOUD) return 'local'; if (isIOS() && !isStandalone()) return 'ios-install'; if (!pushCapable()) return 'unsupported';
  if (Notification.permission === 'denied') return 'denied'; return Notification.permission === 'granted' && S.pushSub ? 'on' : 'off'; }
const b64u = s => { const p = '='.repeat((4 - s.length % 4) % 4); const r = atob((s + p).replace(/-/g, '+').replace(/_/g, '/')); return Uint8Array.from(r, c => c.charCodeAt(0)); };
const swReady = () => Promise.race([navigator.serviceWorker.ready, new Promise((_, no) => setTimeout(() => no(new Error('sw')), 8000))]);
async function checkPush() { if (pushState() === 'local' || !pushCapable() || Notification.permission !== 'granted') return;
  try { const reg = await navigator.serviceWorker.getRegistration(); const sub = reg && await reg.pushManager.getSubscription(); if (sub) { S.pushSub = true; render(); window.SD_CLOUD.savePush(sub).then(() => window.SD_CLOUD.setTz && window.SD_CLOUD.setTz()).catch(() => {}); } } catch (e) {} }
async function enablePush() {
  if (!pushCapable()) { toast(isIOS() ? 'Primero agrega la app a tu pantalla de inicio.' : 'Este navegador no permite avisos.'); return; }
  let perm = Notification.permission; if (perm !== 'granted') { try { perm = await Notification.requestPermission(); } catch (e) { perm = 'denied'; } }
  if (perm !== 'granted') { render(); toast('Sin permiso no te puedo avisar. Puedes darlo en los ajustes del teléfono.'); return; }
  try { const reg = await swReady(); let sub = await reg.pushManager.getSubscription();
    if (!sub) sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64u(window.SD_CLOUD.vapid()) });
    await window.SD_CLOUD.savePush(sub); if (window.SD_CLOUD.setTz) window.SD_CLOUD.setTz(); S.pushSub = true; render(); toast('Avisos activados en este teléfono', 'Probar', pushTest);
  } catch (e) { toast('No se pudieron activar los avisos. Intenta de nuevo.'); } }
async function pushTest() { toast('Enviando un aviso de prueba…'); try { const r = await window.SD_CLOUD.testPush(); toast(r.sent ? 'Listo: te debe llegar en unos segundos.' : r.reason === 'nosub' ? 'Este teléfono no tiene los avisos activados.' : 'No llegó. Toca «Activar avisos» otra vez.'); if (r.reason === 'nosub' || (!r.sent && r.gone)) { S.pushSub = false; render(); } } catch (e) { toast('Sin conexión. Intenta de nuevo.'); } }
async function dropMyPush() { try { if (!pushCapable()) return; const reg = await navigator.serviceWorker.getRegistration(); const sub = reg && await reg.pushManager.getSubscription(); if (sub) { await window.SD_CLOUD.dropPush(sub.endpoint); await sub.unsubscribe(); } } catch (e) {} }
function pushCard() { const st = pushState();
  if (st === 'on') return '<div class="g card menta tint" style="margin-top:14px"><div class="top" style="align-items:center;gap:10px"><span><strong>Avisos activados</strong><span class="sub" style="display:block">Te llegan a la hora, aunque la app esté cerrada.</span></span><button class="btn gl sm" data-a="pushTest">Probar</button></div></div>';
  if (st === 'local') return '';
  const box = (c, title, body) => '<div class="g card ' + c + ' tint" style="margin-top:14px"><strong>' + title + '</strong>' + body + '</div>';
  if (st === 'ios-install') return box('ambar', 'Para que el iPhone te avise', '<ol class="sub" style="margin:8px 0 0;padding-left:20px;line-height:1.6"><li>En Safari toca Compartir (el cuadro con la flecha).</li><li>Elige «Agregar a pantalla de inicio».</li><li>Abre la app desde ese ícono y vuelve aquí a «Activar avisos».</li></ol><p class="sub" style="margin:8px 0 0">Mientras tanto te aviso dentro de la app cuando la tengas abierta.</p>');
  if (st === 'denied') return box('coral', 'Los avisos están bloqueados', '<p class="sub" style="margin:6px 0 0">iPhone: Ajustes › Notificaciones › Daily App › Permitir notificaciones. Android: mantén presionado el ícono › Información › Notificaciones. Luego vuelve aquí.</p>');
  if (st === 'unsupported') return box('ambar', 'Este navegador no deja enviar avisos', '<p class="sub" style="margin:6px 0 0">Te aviso dentro de la app mientras esté abierta. En iPhone usa Safari y agrega la app a la pantalla de inicio.</p>');
  return box('ambar', 'Activa los avisos', '<p class="sub" style="margin:6px 0 10px">Así el teléfono te avisa a la hora, aunque la app esté cerrada.</p><button class="btn pri" style="width:100%" data-a="pushOn">Activar avisos</button>'); }
function remRow() { const now = Date.now(), open = (S.rems || []).filter(r => !r.hecho), due = open.filter(r => r.at <= now), nx = open.filter(r => r.at > now).sort((a, z) => a.at - z.at)[0], st = pushState();
  const line = due.length ? (due.length === 1 ? due[0].texto + ' · ya es hora' : due.length + ' recordatorios ya son hora') : nx ? nx.texto + ' · ' + relTxt(nx.at) : 'Toca para crear uno';
  const sub = 'Recordatorios' + (open.length ? ' · ' + open.length + (open.length === 1 ? ' pendiente' : ' pendientes') : '') + (st === 'off' || st === 'ios-install' ? ' · activa los avisos' : '');
  return '<a class="hoy g" href="#recordatorios" style="margin-top:10px;text-decoration:none"><span class="mini ' + (due.length ? 'coral' : 'ambar') + '">' + ic('bell') + '</span><span style="flex:1;min-width:0"><span class="sub" style="display:block">' + esc(sub) + '</span><span style="display:block;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + esc(line) + '</span></span><span class="sub" aria-hidden="true" style="font-size:20px">›</span></a>'; }
function vRem() {
  const now = Date.now(), all = S.rems || [];
  const due = all.filter(r => !r.hecho && r.at <= now).sort((a, z) => z.at - a.at), next = all.filter(r => !r.hecho && r.at > now).sort((a, z) => a.at - z.at);
  const done = all.filter(r => r.hecho).sort((a, z) => (z.hechoAt || z.at) - (a.hechoAt || a.at)).slice(0, 20);
  const id = r => ' data-id="' + esc(r.id) + '"';
  const row = (r, k) => '<div class="row"><button class="rowb" data-a="edit" data-v="rem"' + id(r) + '><span style="font-weight:700;display:block' + (r.hecho ? ';text-decoration:line-through;opacity:.6' : '') + '">' + esc(r.texto) + '</span><span class="sub"' + (k === 'due' ? ' style="color:var(--coral-t);font-weight:700"' : '') + '>' + esc(cap(fmtAt(r.at)) + (r.hecho ? '' : ' · ' + relTxt(r.at))) + '</span></button><span style="display:flex;gap:6px;flex:none">' +
    (k === 'done' ? '<button class="btn tx sm" data-a="remUndo"' + id(r) + '>Reabrir</button>' : (k === 'due' ? '<button class="btn gl sm" data-a="remSnooze" data-v="10"' + id(r) + '>+10 min</button>' : '') + '<button class="btn gl sm" data-a="remDone"' + id(r) + ' aria-label="Marcar hecho: ' + esc(r.texto) + '">Hecho</button>') + '</span></div>';
  return header('Recordatorios', 'Te aviso a la hora', 'ambar') + pushCard() + '<div style="display:flex;justify-content:flex-end;margin-top:8px"><button class="btn tx sm" data-a="notifSheet">' + ic('bell') + 'Elegir qué avisos recibir</button></div>' +
  '<div class="g card" style="margin-top:12px"><label class="f">¿Qué te recuerdo?<input id="remTxt" maxlength="160" placeholder="Llamar a mamá, sacar la ropa…" enterkeyhint="done"></label>' +
  '<span class="sub" style="display:block;margin-top:12px">Avísame en</span><div class="pills temas5" style="margin-top:6px" role="group" aria-label="Avísame en">' + [[10, '10 min'], [30, '30 min'], [60, '1 h'], [120, '2 h'], [180, '3 h']].map(([v, n]) => '<button class="pill" data-a="remQuick" data-v="' + v + '" aria-label="En ' + n + '">' + n + '</button>').join('') + '</div>' +
  '<details style="margin-top:10px"><summary class="sub">A una hora exacta</summary><form data-form="remNew" class="fr" style="margin-top:10px"><label class="f" style="grid-column:span 2">Día y hora<input name="cuando" type="datetime-local" required value="' + localDT(now + 3600000) + '"></label><button class="btn gl sm" style="grid-column:span 2">Guardar recordatorio</button></form></details>' +
  '<p class="sub" style="margin:10px 0 0">O dicta abajo: «recuérdame en 20 minutos sacar la ropa», «avísame a las 5 que llame a Juan».</p></div>' +
  (due.length ? '<h2>Ya es hora</h2><div class="g card coral tint">' + due.map(r => row(r, 'due')).join('') + '</div>' : '') +
  '<h2>Próximos</h2><div class="g card">' + (next.length ? next.map(r => row(r, 'next')).join('') : '<p class="sub" style="margin:4px 0">Nada pendiente.</p>') + '</div>' +
  (done.length ? '<details class="g card" style="margin-top:12px"><summary><strong>Hechos</strong> <span class="sub">' + done.length + '</span></summary>' + done.map(r => row(r, 'done')).join('') + '<button class="btn tx sm" style="color:var(--coral-t);margin-top:8px" data-a="remClearDone">Borrar los hechos</button></details>' : '');
}
function addRem(texto, at) { const r = { id: uidGen('r'), texto: String(texto || '').trim().slice(0, 160) || 'Recordatorio', at, hecho: false, creado: Date.now() }; S.rems.push(r); put('rem', r); logEv('Recordatorio: ' + r.texto + ' · ' + fmtAt(at)); return r; }
const findRem = id => (S.rems || []).find(r => r.id === id);
function remSaved(r) { closeSheet(); render(); toast('Te aviso ' + fmtAt(r.at) + ' (' + relTxt(r.at) + ')', 'Deshacer', () => { S.rems = S.rems.filter(z => z.id !== r.id); del('rem', r.id); render(); }); }
function remDone(id) { const r = findRem(id); if (!r) return; r.hecho = true; r.hechoAt = Date.now(); put('rem', r); if (S.ringing === id) { S.ringing = null; closeSheet(); } render();
  toast('Hecho: ' + r.texto, 'Deshacer', () => { r.hecho = false; delete r.hechoAt; put('rem', r); render(); }); }
function remSnooze(id, mins) { const r = findRem(id); if (!r) return; r.at = Date.now() + (+mins || 10) * 60000; r.hecho = false; delete r.hechoAt; put('rem', r); if (S.ringing === id) { S.ringing = null; closeSheet(); } render(); toast('Te aviso otra vez ' + fmtAt(r.at)); }
let AC = null;
function beep() { try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); const o = AC.createOscillator(), g = AC.createGain(); o.frequency.value = 880; g.gain.value = 0.08; o.connect(g); g.connect(AC.destination); o.start(); o.stop(AC.currentTime + 0.3); } catch (e) {} }
function ringRem(r) {
  try { navigator.vibrate && navigator.vibrate([250, 120, 250]); } catch (e) {}
  if (document.visibilityState !== 'visible') { if (!S.pushSub && pushCapable() && Notification.permission === 'granted') navigator.serviceWorker.getRegistration().then(reg => reg && reg.showNotification('⏰ Recordatorio', { body: r.texto, tag: r.id + '-' + r.at, data: { url: '/#recordatorios' } })).catch(() => {}); return; }
  beep();
  if (($('#shade').classList.contains('open') || isField(document.activeElement)) && S.ringing !== r.id) { toast('⏰ ' + r.texto, 'Hecho', () => remDone(r.id)); return; }
  S.ringing = r.id; const b = (a, v, n, c) => '<button class="btn ' + c + '" style="flex:1" data-a="' + a + '" data-id="' + esc(r.id) + '"' + (v ? ' data-v="' + v + '"' : '') + '>' + n + '</button>';
  openSheet(sheetHead('⏰ Recordatorio', cap(fmtAt(r.at))) + '<div class="g card ambar tint" style="margin-top:14px"><p style="margin:0;font-size:22px;font-weight:700;line-height:1.3">' + esc(r.texto) + '</p></div>' +
    '<div style="display:flex;gap:8px;margin-top:14px">' + b('remSnooze', 10, '+10 min', 'gl') + b('remSnooze', 30, '+30 min', 'gl') + b('remSnooze', 60, '+1 hora', 'gl') + '</div><button class="btn pri" style="width:100%;margin-top:10px" data-a="remDone" data-id="' + esc(r.id) + '">Listo, ya lo hice</button>'); }
const FIRED = new Set(); let remTicks = 0;
function remTick() { if (!S.loaded) return; const now = Date.now();
  for (const r of S.rems || []) { if (r.hecho || !r.at || r.at > now) continue; const k = r.id + ':' + r.at; if (FIRED.has(k)) continue; FIRED.add(k); if (now - r.at > 5 * 60000) continue; ringRem(r); break; }
  remTicks++; const a = document.activeElement;
  if (remTicks % 3 === 0 && document.visibilityState === 'visible' && !$('#shade').classList.contains('open') && !(a && /INPUT|TEXTAREA|SELECT/.test(a.tagName)) && ['', 'recordatorios', 'agenda'].includes(route())) render(); }
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') { setTimeout(remTick, 300); if (S.loaded) refreshSheets(); } });
if ('serviceWorker' in navigator) navigator.serviceWorker.addEventListener('message', e => { if (e.data && e.data.t === 'go') { location.hash = (String(e.data.url).split('#')[1] || ''); setTimeout(remTick, 300); } });

function vAgenda() {
  const d = today(), t = T(), tm = L.ymd(L.addDays(d, 1)); const tk = S.app.tasks;
  const by = f => tk.filter(f).sort((a, z) => (a.fecha || '').localeCompare(z.fecha || '') || (a.hora || '99').localeCompare(z.hora || '99'));
  const groups = [['Atrasadas', by(x => !x.hecho && x.fecha && x.fecha < t)], ['Hoy', by(x => x.fecha === t)], ['Mañana', by(x => x.fecha === tm)], ['Próximos días', by(x => x.fecha > tm)], ['Sin fecha', by(x => !x.fecha && !x.hecho)]];
  const hoyT = tk.filter(x => x.fecha === t), hechas = hoyT.filter(x => x.hecho).length;
  const days = []; for (let i = 6; i >= 0; i--) days.push(L.ymd(L.addDays(d, -i)));
  const pct = days.map(k => { const a = tk.filter(x => x.fecha === k); return a.length ? a.filter(x => x.hecho).length / a.length : 0; });
  const item = x => '<div class="row"><label class="chk" style="flex:1"><input type="checkbox" data-f="taskDone" data-id="' + esc(x.id) + '"' + (x.hecho ? ' checked' : '') + '><span><span class="' + (x.hecho ? 'done' : '') + '" style="font-weight:700;display:block">' + esc(x.texto) + '</span><span class="sub">' + esc([x.fecha && x.fecha !== t && x.fecha !== tm ? L.shortDate(x.fecha) : '', x.hora ? horaTx(x.hora) : x.cuando || ''].filter(Boolean).join(' · ') || (x.fecha ? '' : 'Cuando puedas')) + '</span></span></label><button class="ib suave" data-a="edit" data-v="task" data-id="' + esc(x.id) + '" aria-label="Editar ' + esc(x.texto) + '">' + ic('edit') + '</button></div>';
  return header('Agenda', L.longDate(d), 'cielo') + remRow() +
  '<div class="g card cielo tint" style="margin-top:14px"><div class="top"><div><div class="lbl">Hoy</div><div class="big">' + hechas + ' <span class="sub" style="font-size:18px">de ' + hoyT.length + '</span></div></div>' + ring(hoyT.length ? hechas / hoyT.length : 0, 'cielo', 64, 8) + '</div></div>' +
  '<form data-form="task" class="g card" style="margin-top:12px;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px"><label class="sr" for="taskIn">Nueva tarea</label><input id="taskIn" name="texto" placeholder="Ej.: pagar internet el 10" required><button class="btn pri sm">Agregar</button></form>' +
  groups.filter(g => g[1].length).map(([n, a]) => '<h2>' + n + '</h2><div class="g card">' + a.map(item).join('') + '</div>').join('') +
  (tk.length ? '' : '<p class="empty" style="margin-top:14px">Sin tareas. Escribe una arriba o dícela a la barra de abajo.</p>') +
  '<div class="g card cielo" style="margin-top:14px"><div class="top"><strong>Cumplimiento de la semana</strong><button class="btn tx sm" data-a="review">Revisión</button></div><div class="bars" style="margin-top:12px;height:60px" role="img" aria-label="Porcentaje de tareas cumplidas por día">' + pct.map(p => '<span class="' + (p ? '' : 'z') + '" style="height:' + Math.max(4, p * 100) + '%"></span>').join('') + '</div><div class="xl">' + days.map(k => '<span>' + 'DLMMJVS'[L.fromYmd(k).getDay()] + '</span>').join('') + '</div></div>';
}

const coupleNow = () => (window.SD_CLOUD && window.SD_CLOUD.couple && window.SD_CLOUD.couple()) || null;
async function shareSpace(sp) {
  await put('shared', { id: 'space_' + sp.id, kind: 'space', sp: { id: sp.id, tpl: sp.tpl, nombre: sp.nombre || '' }, by: S.uid });
  const mine = (S._recsPriv || []).filter(r => r.sp === sp.id);
  for (const r of mine) { await DB.collection('pareja').doc('rec_' + r.id).set(JSON.parse(JSON.stringify({ id: 'rec_' + r.id, kind: 'rec', rec: r, by: S.uid }))); await col('recs').doc(r.id).delete(); }
  logEv('Compartiste el espacio ' + (sp.nombre || spDef(sp).nombre)); render(); toast('Ahora ' + (sp.nombre || spDef(sp).nombre) + ' lo ven los dos');
}
async function unshareSpace(sp, quiet) {
  const docs = S.shared.filter(x => x.kind === 'rec' && x.rec && x.rec.sp === sp.id);
  for (const d of docs) { await col('recs').doc(d.rec.id).set(JSON.parse(JSON.stringify(d.rec))); await DB.collection('pareja').doc(d.id).delete(); }
  await DB.collection('pareja').doc('space_' + sp.id).delete();
  if (!quiet) { logEv('Dejaste de compartir ' + (sp.nombre || spDef(sp).nombre)); render(); toast((sp.nombre || spDef(sp).nombre) + ' vuelve a ser solo tuyo'); }
}
async function syncSharedGasto(m) {
  const id = 'gm_' + m.id; const ex = S.shared.find(z => z.id === id);
  if (m.compartido && m.tipo === 'Gasto') { const g = Object.assign({ saldado: false, at: Date.now() }, ex || {}, { id, kind: 'gasto', concepto: m.concepto, valor: m.valor, fecha: m.fecha, by: S.uid || 'yo', mov: m.id });
    if (ex) Object.assign(ex, g); else S.shared.push(g); await put('shared', g); }
  else if (ex) { S.shared = S.shared.filter(z => z.id !== id); await del('shared', id); }
}
function pairCard() {
  const C = window.SD_CLOUD && window.SD_CLOUD.couple && window.SD_CLOUD.couple();
  if (S.mode !== 'db' || !C) return '<p class="g card" style="margin-top:14px;font-size:14px">Entra con tu cuenta para compartir este espacio con tu pareja.</p>';
  if (C.partner_id) return '<div class="g card lila" style="margin-top:14px;display:flex;align-items:center;gap:10px"><span class="mini">' + ic('nos') + '</span><span style="flex:1;font-size:14px">Compartido con <strong>' + esc(C.partner_name || S.names[C.partner_id] || 'tu pareja') + '</strong></span><button class="btn tx sm" data-a="pairSheet">Qué compartimos</button></div>' + (sheetOf('couple') ? '<div class="g card" style="margin-top:10px;display:flex;align-items:center;gap:10px"><span class="mini menta">' + ic('doc') + '</span><span style="flex:1;font-size:14px"><strong>Hoja de pareja</strong><span class="sub" style="display:block">Gastos «de los dos»</span></span>' + sheetBtn('couple', 'Abrir') + '</div>' : '');
  return '<div class="g card lila tint" style="margin-top:14px"><div class="lbl">Invita a tu pareja</div><p style="margin:6px 0 10px;font-size:15px">Comparte este código. Cuando lo use, verán juntos los planes, cuentas y la meta.</p>' +
    '<div class="top"><span class="num" style="letter-spacing:4px">' + esc(C.code) + '</span><button class="btn gl sm" data-a="shareCode">Enviar código</button></div>' +
    '<form data-form="joinCode" style="display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px;margin-top:14px"><input name="code" required maxlength="8" autocapitalize="characters" autocomplete="off" placeholder="¿Te dieron un código?" aria-label="Código de tu pareja"><button class="btn gl sm">Unirme</button></form><p class="sub" id="joinMsg" role="alert" style="margin:6px 0 0"></p></div>';
}
function pairSheet() { const C = coupleNow(); const pn = esc(C.partner_name || 'tu pareja');
  const own = ownSpaces().filter(x => TPL[x.tpl]); const foreign = sharedSpaceDocs().filter(x => x.by !== S.uid);
  openSheet(sheetHead('Qué compartimos', 'Con ' + (C.partner_name || 'tu pareja')) +
  '<div class="g card lila tint" style="margin-top:14px"><div class="lbl">Siempre lo ven los dos</div><p style="margin:6px 0 0;font-size:15px">Planes, cuentas a medias, la meta juntos y la nota de Nosotros.</p></div>' +
  '<div class="g card menta" style="margin-top:12px"><div class="lbl">Plata</div><p style="margin:6px 0 0;font-size:15px">Cada gasto es tuyo, salvo que lo marques <strong>«De los dos»</strong> al guardarlo o al editarlo. Esos van a Nosotros y a la hoja de pareja. Tus ingresos y tu ahorro son solo tuyos.</p><div style="margin-top:10px">' + sheetBtn('couple', 'Abrir hoja de pareja') + '</div></div>' +
  '<div class="g card" style="margin-top:12px"><div class="lbl">Espacios</div>' + (own.length ? own.map(sp => '<label class="chk"><input type="checkbox" data-f="spShare" data-id="' + esc(sp.id) + '"' + (isShared(sp.id) ? ' checked' : '') + '><span><strong>' + esc(sp.nombre || spDef(sp).nombre) + '</strong><span class="sub" style="display:block">' + (isShared(sp.id) ? 'Lo ven y editan los dos' : 'Solo tú') + '</span></span></label>').join('') : '<p class="sub" style="margin:6px 0 0">Aún no tienes espacios como Hogar o Mascota para compartir.</p>') +
  (foreign.length ? '<p class="sub" style="margin:10px 0 4px">Compartidos por ' + pn + ':</p>' + foreign.map(x => '<div class="row" style="min-height:44px"><span>' + esc(x.sp.nombre || (TPL[x.sp.tpl] || {}).nombre || 'Espacio') + '</span><button class="btn tx sm" data-a="' + ((S.app.hiddenShared || []).includes(x.sp.id) ? 'showShared' : 'hideShared') + '" data-id="' + esc(x.sp.id) + '">' + ((S.app.hiddenShared || []).includes(x.sp.id) ? 'Mostrar' : 'Ocultar') + '</button></div>').join('') : '') +
  '<p class="sub" style="margin:10px 0 0">Plata, Agenda y Movimiento son siempre solo tuyos.</p></div>' +
  '<div class="g card stack" style="margin-top:12px"><button class="btn tx" style="color:var(--coral-t)" data-a="leaveAsk">Dejar de compartir con ' + pn + '</button><div id="leaveBox"></div></div>'); }
function feedbackSheet() {
  openSheet(sheetHead('Tu opinión', 'La lee Daniel para mejorar la app') + '<form data-form="feedback" class="stack" style="margin-top:14px"><label class="f">¿Qué te gustó, qué te molestó o qué le falta?<textarea name="t" required maxlength="2000" style="min-height:140px" placeholder="Ej.: me gustaría poder…"></textarea></label><p class="sub" id="fbMsg" role="alert" style="margin:0"></p><button class="btn pri">Enviar</button></form><button class="btn tx" style="width:100%;margin-top:8px" data-a="ideasSheet">Ver mis ideas y cómo van</button>'); }
/* ===== Mis ideas: cada petición con su barra de progreso, sensor de actividad y conversación ===== */
// Camino: Recibida → En revisión → Aceptada → En construcción (y Probando) → Lista. Aparte: En consulta (te preguntamos algo) y No por ahora.
const IDEA_PASOS = [['recibida', 'Recibida'], ['revision', 'En revisión'], ['aceptada', 'Aceptada'], ['haciendo', 'Construcción'], ['publicada', 'Lista']];
const IDEA_DOT = { recibida: 0, revision: 1, consulta: 1, aceptada: 2, haciendo: 3, probando: 3, publicada: 4, negada: -1 };
const IDEA_TXT = { recibida: 'Recibida', revision: 'En revisión', consulta: 'Te hicimos una pregunta', aceptada: 'Aceptada', haciendo: 'En construcción', probando: 'Probando', publicada: 'Ya está en tu app', negada: 'No por ahora' };
const IDEA_SUB = { recibida: 'Ya llegó. Pronto la revisamos.', revision: 'La estamos revisando para decidir.', consulta: 'Respóndenos para seguir.', aceptada: 'La vamos a hacer. Pronto empezamos.', haciendo: 'La estamos construyendo.', probando: 'Revisando que todo funcione bien.', publicada: 'Ya puedes usarla.', negada: '' };
// Cuánto suele tardar cada paso (minutos): la barra avanza sola dentro del tramo, sin llegar al siguiente punto hasta que de verdad pase.
const IDEA_TAU = { recibida: 240, revision: 180, aceptada: 360, haciendo: 40, probando: 8 };
let IDEAS_AT = 0, IDEAS_TICK = null;
async function cargarIdeas(force) { if (S.mode !== 'db' || !window.SD_CLOUD || !window.SD_CLOUD.misIdeas) return S.ideas || [];
  if (!force && S.ideas && Date.now() - IDEAS_AT < 60000) return S.ideas;
  try { S.ideas = await window.SD_CLOUD.misIdeas(); IDEAS_AT = Date.now(); } catch (e) { if (!S.ideas) S.ideas = []; } return S.ideas || []; }
const ideaTit = x => x.titulo || (String(x.texto || '').length > 70 ? String(x.texto).slice(0, 68).trim() + '…' : String(x.texto || 'Tu idea'));
function haceTxt(ms) { const m = Math.round((Date.now() - ms) / 60000); if (m < 1) return 'ahora mismo'; if (m < 60) return 'hace ' + m + ' min'; const h = Math.round(m / 60); if (h < 24) return 'hace ' + h + (h === 1 ? ' hora' : ' horas'); const d = Math.round(h / 24); return d === 1 ? 'ayer' : 'hace ' + d + ' días'; }
const tms = t => { const v = new Date(t).getTime(); return isNaN(v) ? 0 : v; };
const horaIdea = t => { const d = new Date(t); if (isNaN(d)) return ''; const y = L.ymd(d); return (y === L.ymd(today()) ? 'Hoy' : L.shortDate(y)) + ' · ' + d.toLocaleTimeString('es-CO', { hour: 'numeric', minute: '2-digit' }); };
const ideaActiva = x => !['publicada', 'negada', 'consulta'].includes(x.estado);
// ¿Hay alguien trabajando ahora? (actividad en los últimos 20 min en construcción/probando, o 10 min en otros pasos)
const ideaViva = x => ['revision', 'haciendo', 'probando'].includes(x.estado) && Date.now() - tms(x.act_at || x.updated_at || x.created_at) < (['haciendo', 'probando'].includes(x.estado) ? 20 : 10) * 60000;
// Porcentaje de la barra: 0 · 25 · 50 · 75 · 100 son los puntos. Dentro del tramo: el avance real que reporto o, si no, el tiempo que lleva el paso.
function ideaPct(x) { const e = x.estado; if (e === 'publicada') return 100; if (e === 'negada') return Math.max(4, IDEA_DOT.revision * 25);
  const k = IDEA_DOT[e] == null ? 0 : IDEA_DOT[e]; const base = k * 25;
  if (e === 'consulta') return base + 6;
  const ini = tms(x.estado_at || (x.pasos && x.pasos[e]) || x.created_at); const tau = IDEA_TAU[e] || 120;
  const porTiempo = 1 - Math.exp(-Math.max(0, Date.now() - ini) / 60000 / tau);
  let dentro = Math.max(porTiempo * 0.8, (+x.avance || 0) / 100 * 0.95);
  if (e === 'probando') dentro = Math.max(0.8, dentro); return Math.min(base + 24, base + 2 + dentro * 22); }
function ideaBarra(x, big) { const pct = Math.round(ideaPct(x)); const k = IDEA_DOT[x.estado]; const fin = x.estado === 'publicada';
  const cls = 'ibar' + (big ? ' big' : '') + (x.estado === 'negada' ? ' neg' : x.estado === 'consulta' ? ' wait' : fin ? ' fin' : ideaViva(x) ? ' viva' : '');
  let dots = ''; IDEA_PASOS.forEach((p, i) => { const st = k < 0 ? '' : i < k || (fin && i === k) ? 'ok' : i === k ? 'now' : ''; dots += '<b class="ip ' + st + '" style="left:' + (i * 25) + '%">' + (st === 'ok' ? ic('check') : '') + '</b>'; });
  return '<span class="' + cls + '" data-idea="' + esc(String(x.id)) + '" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '" aria-label="' + esc(IDEA_TXT[x.estado] || '') + '"><span class="itrack"><span class="ifill" style="width:' + pct + '%"></span>' + dots + '</span></span>' +
    '<span class="iplab">' + IDEA_PASOS.map((p, i) => '<span style="left:' + (i * 25) + '%"' + (i === k ? ' class="on"' : '') + '>' + (i === 3 && x.estado === 'probando' ? 'Probando' : p[1]) + '</span>').join('') + '</span>'; }
function ideaEstado(x) { const pct = Math.round(ideaPct(x));
  const sensor = x.estado === 'publicada' ? '<span class="isen fin">✓ Lista</span>' : x.estado === 'negada' ? '<span class="isen off">No por ahora</span>' : x.estado === 'consulta' ? '<span class="isen wait">● Esperando tu respuesta</span>'
    : ideaViva(x) ? '<span class="isen viva"><i></i>En proceso ahora</span>' : x.estado === 'recibida' ? '<span class="isen">En fila · la revisamos pronto</span>' : '<span class="isen">Última actividad ' + esc(haceTxt(tms(x.act_at || x.updated_at || x.created_at))) + '</span>';
  return '<span class="iest"><span>' + sensor + '</span><span class="ipct" data-pct="' + esc(String(x.id)) + '">' + (x.estado === 'negada' ? '' : pct + ' %') + '</span></span>'; }
const ideasNuevas = () => (S.ideas || []).filter(x => ['publicada', 'negada', 'consulta', 'aceptada'].includes(x.estado) && !(lsGet('da-ideas-vistas') || '').split(',').includes(x.id + ':' + x.estado));
function ideasVistas() { const v = new Set((lsGet('da-ideas-vistas') || '').split(',').filter(Boolean)); for (const x of S.ideas || []) v.add(x.id + ':' + x.estado); lsSet('da-ideas-vistas', [...v].slice(-120).join(',')); }
const ideaFila = x => x.estado === 'publicada' ? '🚀 Tu idea ya está en la app' : x.estado === 'consulta' ? '❓ Tenemos una pregunta sobre tu idea' : x.estado === 'aceptada' ? '✅ Aceptamos tu idea' : 'Sobre tu idea';
function ideasHtml() { const L0 = S.ideas;
  if (!L0) return '<p class="sub" style="margin:16px 2px">Cargando tus ideas…</p>';
  if (!L0.length) return '<div class="g card" style="text-align:center"><b>Aún no has enviado ideas</b><p class="sub" style="margin:6px 0 0">Cuéntanos qué mejorar y aquí verás cómo avanza, paso a paso, hasta que esté en tu app.</p></div>';
  return L0.map(x => '<button class="g card idea' + (x.estado === 'publicada' ? ' lista' : x.estado === 'consulta' ? ' pide' : '') + '" data-a="ideaSheet" data-v="' + esc(String(x.id)) + '"><span class="itop"><b>' + esc(ideaTit(x)) + '</b><span class="sub">' + esc(IDEA_TXT[x.estado] || '') + (IDEA_SUB[x.estado] ? ' · ' + esc(IDEA_SUB[x.estado]) : '') + '</span></span>' + ideaBarra(x) + ideaEstado(x) + '</button>').join(''); }
// Mientras la lista o el detalle están abiertos: la barra se mueve sola y cada 12 s se revisa si hubo cambios.
function ideasVivo() { clearInterval(IDEAS_TICK); let n = 0;
  IDEAS_TICK = setInterval(async () => { const box = $('#sheet [data-ideas]'); if (!box) { clearInterval(IDEAS_TICK); IDEAS_TICK = null; return; }
    for (const x of S.ideas || []) { const p = Math.round(ideaPct(x)); const f = $('#sheet [data-idea="' + x.id + '"] .ifill'); if (f) f.style.width = p + '%'; const t = $('#sheet [data-pct="' + x.id + '"]'); if (t && x.estado !== 'negada') t.textContent = p + ' %'; }
    if (++n % 3) return; const antes = JSON.stringify(S.ideas); await cargarIdeas(true); if (JSON.stringify(S.ideas) === antes) return;
    const one = box.getAttribute('data-ideas'); const ta = $('#sheet textarea'); if ((ta && ta.value) || typingIn($('#sheet'))) return; if (one) ideaSheet(one, one); else { const el = $('#ideasL'); if (el) el.innerHTML = ideasHtml(); } ideasVistas(); }, 3000); }
function ideasSheet() {
  openSheet('<div data-ideas="">' + sheetHead('Mis ideas', 'Lo que pediste y cómo va') + '<div id="ideasL" class="stack" style="margin-top:12px">' + ideasHtml() + '</div><button class="btn pri" style="width:100%;margin-top:14px" data-a="feedbackSheet">' + ic('plus') + 'Enviar otra idea</button></div>');
  ideasVivo(); cargarIdeas(true).then(() => { const el = $('#ideasL'); if (el) { el.innerHTML = ideasHtml(); ideasVistas(); render(); } }); }
function ideaSheet(id, v) { const x = (S.ideas || []).find(z => String(z.id) === String(v || id)); if (!x) return ideasSheet();
  const orden = ['recibida', 'revision', 'consulta', 'aceptada', 'haciendo', 'probando', 'publicada', 'negada'];
  const nom = { recibida: 'Recibida', revision: 'En revisión', consulta: 'Te preguntamos algo', aceptada: 'Aceptada', haciendo: 'En construcción', probando: 'Probando', publicada: 'Lista', negada: 'No por ahora' };
  const lin = orden.filter(k => x.pasos && x.pasos[k]).sort((a, z) => tms(x.pasos[a]) - tms(x.pasos[z])).map(k => '<li><b>' + esc(nom[k]) + '</b><span class="sub">' + esc(horaIdea(x.pasos[k])) + '</span></li>').join('');
  let dur = ''; if (x.estado === 'publicada' && x.pasos && x.pasos.recibida && x.pasos.publicada) { const m = Math.max(1, Math.round((tms(x.pasos.publicada) - tms(x.pasos.recibida)) / 60000)); dur = m < 60 ? m + ' min' : m < 1440 ? Math.round(m / 60) + ' h' : Math.round(m / 1440) + ' días'; }
  const hilo = (Array.isArray(x.hilo) ? x.hilo : []).map(m => '<div class="imsg ' + (m.de === 'usuario' ? 'yo' : 'eq') + '"><span class="sub">' + (m.de === 'usuario' ? 'Tú' : 'Daily App') + ' · ' + esc(horaIdea(m.at)) + '</span><p>' + esc(m.t || '') + '</p></div>').join('');
  openSheet('<div data-ideas="' + esc(String(x.id)) + '">' + sheetHead(ideaTit(x), IDEA_TXT[x.estado] || '') + '<div class="g card' + (x.estado === 'publicada' ? ' menta tint' : x.estado === 'consulta' ? ' ambar tint' : '') + '" style="margin-top:12px">' + ideaBarra(x, true) + ideaEstado(x) +
    '<p style="margin:12px 0 0;font-weight:700">' + (x.estado === 'publicada' ? '🚀 Ya está en tu app' + (dur ? ' · lista en ' + esc(dur) : '') : esc(IDEA_SUB[x.estado] || '')) + '</p>' + (ideaActiva(x) ? '<p class="sub" style="margin:4px 0 0">Te avisamos al celular en cada decisión y cuando esté lista.</p>' : '') + '</div>' +
    (x.nota ? '<div class="g card" style="margin-top:10px"><div class="lbl">' + (x.estado === 'negada' ? 'Por qué no por ahora' : 'Qué cambió') + '</div><p style="margin:6px 0 0">' + esc(x.nota) + '</p></div>' : '') +
    (hilo || x.estado === 'consulta' ? '<div class="g card" style="margin-top:10px"><div class="lbl">Conversación</div><div class="ihilo">' + hilo + '</div>' +
      (x.estado === 'consulta' ? '<form data-form="ideaResp" data-id="' + esc(String(x.id)) + '" class="stack" style="margin-top:10px"><textarea name="t" required maxlength="1000" placeholder="Escribe tu respuesta"></textarea><p class="sub" id="irMsg" role="alert" style="margin:0"></p><button class="btn pri">Responder</button></form>' : '') + '</div>' : '') +
    '<div class="g card" style="margin-top:10px"><div class="lbl">Lo que escribiste</div><p style="margin:6px 0 0;white-space:pre-wrap">«' + esc(x.texto || '') + '»</p></div>' +
    (lin ? '<ol class="itime">' + lin + '</ol>' : '') + (x.publicada_en ? '<p class="sub" style="margin:8px 2px 0">Versión ' + esc(x.publicada_en) + '</p>' : '') +
    '<button class="btn gl" style="width:100%;margin-top:14px" data-a="ideasSheet">' + ic('back') + 'Mis ideas</button></div>');
  ideasVivo(); }
function vNos() {
  const sal = saldoTxt(); const who = id => id === (S.uid || 'yo') ? 'Tú' : (S.names[id] || 'Tu pareja');
  const plans = S.shared.filter(x => x.kind === 'plan').sort((a, z) => (a.hecho - z.hecho) || (a.fecha || '9').localeCompare(z.fecha || '9'));
  const gastos = S.shared.filter(x => x.kind === 'gasto').sort((a, z) => (z.fecha || '').localeCompare(a.fecha || '')); const meta = S.shared.find(x => x.kind === 'meta');
  return header('Nosotros', 'Lo que compartimos', 'lila') +
  pairCard() +
  '<div class="grid2" style="margin-top:14px"><div class="g card lila tint"><div class="lbl">Cuentas</div><div class="num">' + esc(sal.short) + '</div><div class="sub">' + esc(sal.sub) + '</div>' + (sal.net ? '<button class="btn tx sm" data-a="saldar" style="padding:0">Saldar</button>' : '') + '</div>' +
  '<div class="g card lila">' + (meta ? '<div class="lbl ell">' + esc(meta.nombre) + '</div><div class="num">' + Math.round(barPct(meta.ahorrado, meta.objetivo)) + ' %</div><div class="sub">' + esc(L.money(meta.ahorrado)) + '</div><button class="btn tx sm" data-a="aportarPareja" style="padding:0">Aportar</button>' : '<div class="lbl">Meta juntos</div><button class="btn tx sm" data-a="metaParejaSheet" style="padding:0">Crear meta</button>') + '</div></div>' +
  '<h2>Planes</h2><div class="g card">' + (plans.length ? plans.map(x => '<div class="row"><label class="chk" style="flex:1"><input type="checkbox" data-f="planDone" data-id="' + esc(x.id) + '"' + (x.hecho ? ' checked' : '') + '><span><span class="' + (x.hecho ? 'done' : '') + '" style="font-weight:700;display:block">' + esc(x.texto) + '</span><span class="sub">' + esc([x.fecha ? L.shortDate(x.fecha) : 'Sin fecha', x.hora, who(x.by)].filter(Boolean).join(' · ')) + '</span></span></label><button class="ib" data-a="edit" data-v="plan" data-id="' + esc(x.id) + '" aria-label="Editar plan">' + ic('edit') + '</button></div>').join('') : '<p class="sub" style="margin:4px 0">Dicta «cine con ella el sábado».</p>') +
  '<form data-form="plan" class="fr" style="margin-top:12px"><label class="f" style="grid-column:span 2">Nuevo plan<input name="texto" required placeholder="Cena el viernes"></label><label class="f">Fecha<input name="fecha" type="date"></label><div style="display:flex;align-items:flex-end"><button class="btn gl sm" style="width:100%">Agregar</button></div></form></div>' +
  '<h2>Gastos compartidos</h2><div class="g card">' + (gastos.length ? gastos.slice(0, 20).map(x => '<div class="row"><div><div style="font-weight:700' + (x.saldado ? ';opacity:.6' : '') + '">' + esc(x.concepto) + '</div><div class="sub">' + esc(L.shortDate(x.fecha) + (x.by === (S.uid || 'yo') ? ' · pagaste tú' : ' · pagó ' + who(x.by)) + (x.saldado ? ' · saldado' : '')) + '</div></div><span class="amt">' + esc(L.money(x.valor)) + '</span></div>').join('') : '<p class="sub" style="margin:4px 0">Dicta «pagué 60 mil del mercado, mitad y mitad».</p>') + '</div>' +
  '<h2>Nota para los dos</h2><div class="g card"><label class="sr" for="notaP">Nota compartida</label><textarea id="notaP" data-f="notaPareja" placeholder="Algo que no se nos puede olvidar…">' + esc((S.shared.find(x => x.kind === 'nota') || {}).texto || '') + '</textarea></div>';
}

function vSpace(sp) {
  if (!sp || !TPL[sp.tpl]) return header('Espacio', 'No disponible', 'cielo') + '<p class="empty" style="margin-top:14px">Este espacio ya no está en tu inicio. Puedes volver a agregarlo desde Ajustes › Mis espacios.</p>';
  const d = spDef(sp), t = T();
  const days = []; for (let i = 6; i >= 0; i--) days.push(L.ymd(L.addDays(today(), -i)));
  const blk = b => {
    const base = 'data-sp="' + esc(sp.id) + '" data-b="' + esc(b.id) + '"';
    if (b.type === 'check') { const it = recsOf(sp.id, b.id, 'item').sort((a, z) => (a.h - z.h) || (a.at - z.at)); const done = it.filter(x => x.h).length;
      return '<h2>' + esc(b.title) + '</h2><div class="g card">' + it.map(x => '<div class="row"><label class="chk" style="flex:1"><input type="checkbox" data-f="recDone" data-id="' + esc(x.id) + '"' + (x.h ? ' checked' : '') + '><span class="' + (x.h ? 'done' : '') + '" style="font-weight:600">' + esc(x.t) + '</span></label><button class="ib" data-a="edit" data-v="rec" data-id="' + esc(x.id) + '" aria-label="Editar ' + esc(x.t) + '">' + ic('edit') + '</button></div>').join('') +
        '<form data-form="recItem" ' + base + ' style="display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px;margin-top:10px"><input name="t" required placeholder="Agregar…" aria-label="Agregar a ' + esc(b.title) + '"><button class="btn gl sm">Agregar</button></form>' + (done ? '<button class="btn tx sm" data-a="clearDone" ' + base + ' style="margin-top:6px">Quitar ' + done + ' hecho' + (done > 1 ? 's' : '') + '</button>' : '') + '</div>'; }
    if (b.type === 'due') { const it = recsOf(sp.id, b.id, 'item').sort((a, z) => (a.h - z.h) || (a.d || '9999').localeCompare(z.d || '9999'));
      return '<h2>' + esc(b.title) + '</h2><div class="g card">' + (it.length ? it.map(x => { const k = daysTo(x.d); const lab = !x.d ? 'Sin fecha' : x.h ? 'Hecho' : k < 0 ? 'Venció hace ' + -k + ' d' : k === 0 ? 'Hoy' : 'En ' + k + ' d';
        return '<div class="row"><label class="chk" style="flex:1"><input type="checkbox" data-f="recDone" data-id="' + esc(x.id) + '"' + (x.h ? ' checked' : '') + '><span><span class="' + (x.h ? 'done' : '') + '" style="font-weight:700;display:block">' + esc(x.t) + '</span><span class="sub" style="' + (!x.h && x.d && k <= (b.warn || 3) ? 'color:var(--coral-t);font-weight:700' : '') + '">' + esc(lab + (x.d ? ' · ' + L.shortDate(x.d) : '') + (x.v ? ' · ' + L.money(x.v) : '')) + '</span></span></label>' + (x.h && /soat|tecno|licencia|pasaporte|vacuna|desparasit|aceite|impuesto/i.test(L.norm(x.t)) ? '<button class="btn gl sm" data-a="renew" data-id="' + esc(x.id) + '">Renovar</button>' : '') + '<button class="ib" data-a="edit" data-v="rec" data-id="' + esc(x.id) + '" aria-label="Editar ' + esc(x.t) + '">' + ic('edit') + '</button></div>'; }).join('') : '<p class="sub" style="margin:4px 0">Sin pendientes.</p>') +
        '<form data-form="recDue" ' + base + ' class="fr" style="margin-top:12px"><label class="f" style="grid-column:span 2">Qué<input name="t" required placeholder="' + esc((b.seed || ['Pendiente'])[0]) + '"></label><label class="f">Fecha<input name="d" type="date"></label>' + (b.money ? '<label class="f">Valor<input name="v" inputmode="numeric" placeholder="0"></label>' : '<span></span>') + '<button class="btn gl sm" style="grid-column:span 2">Agregar</button></form></div>'; }
    if (b.type === 'daily') { const v = dailyVal(sp.id, b.id, t); const vals = days.map(k => dailyVal(sp.id, b.id, k)); const nums = vals.filter(x => typeof x === 'number'); const avg = nums.length ? nums.reduce((a, z) => a + z, 0) / nums.length : null; const mx = Math.max(1, b.meta || 0, ...nums);
      const input = b.input === 'scale' ? '<div class="pills ' + d.c + '" role="group" aria-label="' + esc(b.title) + '">' + [1, 2, 3, 4, 5].map(n => '<button class="pill" data-a="setDaily" ' + base + ' data-v="' + n + '" aria-pressed="' + (v === n) + '">' + n + '</button>').join('') + '</div>'
        : b.input === 'count' ? '<div style="display:flex;gap:6px"><button class="btn gl sm" style="flex:1" data-a="incDaily" ' + base + ' data-v="1">+1</button><button class="btn gl sm" style="flex:1" data-a="incDaily" ' + base + ' data-v="-1">−1</button></div>'
        : '<input data-f="daily" ' + base + ' type="' + (b.input === 'time' ? 'time' : 'text') + '"' + (b.input === 'time' ? '' : ' inputmode="decimal"') + ' value="' + esc(v ?? '') + '" placeholder="' + esc(b.unit ? 'En ' + b.unit : 'Valor') + '" aria-label="' + esc(b.title) + ' de hoy">';
      return '<h2>' + esc(b.title) + '</h2><div class="g card ' + d.c + '"><div class="top"><div><div class="lbl">Hoy</div><div class="num">' + esc(v ?? '—') + (v !== null && b.unit ? ' <span class="sub">' + esc(b.unit) + '</span>' : '') + '</div><div class="sub">' + (avg !== null && b.input !== 'time' ? 'promedio 7 días: ' + (Math.round(avg * 10) / 10).toLocaleString('es-CO') : 'últimos 7 días') + (b.meta ? ' · meta ' + b.meta : '') + '</div></div>' + (b.meta && typeof v === 'number' ? ring(v / b.meta, d.c, 46, 6) : '') + '</div><div style="margin-top:10px">' + input + '</div>' +
        (b.input !== 'time' ? '<div class="bars" style="height:50px;margin-top:12px" role="img" aria-label="Últimos 7 días">' + vals.map(x => '<span class="' + (typeof x === 'number' ? '' : 'z') + '" style="height:' + Math.max(4, typeof x === 'number' ? x / mx * 100 : 4) + '%"></span>').join('') + '</div><div class="xl">' + days.map(k => '<span>' + 'DLMMJVS'[L.fromYmd(k).getDay()] + '</span>').join('') + '</div>' : '') + '</div>'; }
    if (b.type === 'yesno') { const hs = recsOf(sp.id, b.id, 'habit');
      return '<h2>' + esc(b.title) + '</h2><div class="g card ' + d.c + '">' + hs.map(h => { const on = k => S.recs.some(r => r.id === sp.id + '_' + b.id + '_' + h.id + '_' + k); let st = 0; for (let i = 0; i < 400; i++) { const k = L.ymd(L.addDays(today(), -i)); if (on(k)) st++; else if (i) break; }
        return '<div style="padding:8px 0"><div class="top"><label class="chk" style="flex:1;min-height:44px"><input type="checkbox" data-f="yes" ' + base + ' data-id="' + esc(h.id) + '"' + (on(t) ? ' checked' : '') + '><span style="font-weight:700">' + esc(h.t) + '</span></label><span class="sub">racha ' + st + '</span><button class="ib" data-a="edit" data-v="rec" data-id="' + esc(h.id) + '" aria-label="Editar hábito ' + esc(h.t) + '">' + ic('edit') + '</button></div><div class="wk">' + days.map(k => '<span class="' + (on(k) ? 'on' : '') + '"></span>').join('') + '</div></div>'; }).join('') +
        '<form data-form="recHabit" ' + base + ' style="display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px;margin-top:10px"><input name="t" required placeholder="Nuevo hábito" aria-label="Nuevo hábito"><button class="btn gl sm">Agregar</button></form></div>'; }
    if (b.type === 'mood') { const v = dailyVal(sp.id, b.id, t), vals = days.map(k => dailyVal(sp.id, b.id, k)), cnt = {}; vals.forEach(x => { if (ANIMO[x]) cnt[x] = (cnt[x] || 0) + 1; });
      const top = Object.keys(cnt).sort((a, z) => cnt[z] - cnt[a])[0], duros = vals.filter(x => x === 'triste' || x === 'ansioso' || x === 'enojado').length;
      return '<h2>' + esc(b.title) + '</h2><div class="g card ' + d.c + '"><div class="emos" role="group" aria-label="' + esc(b.title) + '">' + ANIMOS.map(([k, e, n]) => '<button class="emo" data-a="setMood" ' + base + ' data-v="' + k + '" aria-pressed="' + (v === k) + '"><span aria-hidden="true">' + e + '</span><small>' + n + '</small></button>').join('') + '</div>' +
        '<p class="sub" style="margin:12px 0 0">' + (v ? 'Hoy te sientes ' + esc(ANIMO[v][2].toLowerCase()) + '. Lo puedes cambiar cuando quieras.' : 'Un toque y listo. También puedes decir «me siento cansado».') + '</p>' +
        '<div class="sem7" role="img" aria-label="Tus últimos 7 días">' + days.map(k => { const a = ANIMO[dailyVal(sp.id, b.id, k)]; return '<span><b>' + (a ? a[1] : '·') + '</b><small>' + 'DLMMJVS'[L.fromYmd(k).getDay()] + '</small></span>'; }).join('') + '</div>' +
        (top ? '<p class="sub" style="margin:8px 0 0">Esta semana te sentiste más ' + esc(ANIMO[top][2].toLowerCase()) + ' (' + cnt[top] + (cnt[top] === 1 ? ' día' : ' días') + ').</p>' : '') +
        (duros >= 4 ? '<p class="sub" style="margin:8px 0 0">Llevas varios días pesados. Hablar con alguien de confianza ayuda, y aquí sigo para lo que necesites anotar.</p>' : '') + '</div>'; }
    if (b.type === 'meds') { const ms = recsOf(sp.id, b.id, 'med'), ds = dosisHoy(sp), ok = ds.filter(x => x.ok).length;
      return '<h2>' + esc(b.title) + '</h2><div class="g card ' + d.c + '">' + (ds.length ? '<div class="lbl">Hoy · ' + ok + ' de ' + ds.length + '</div>' + ds.map(x => '<button class="toma" data-a="medTog" data-v="' + esc(x.sp + '|' + x.b + '|' + x.m.id + '|' + x.h) + '" aria-pressed="' + x.ok + '"><i></i><span style="flex:1;text-align:left"><b>' + esc(x.m.t) + '</b> <span class="sub">' + esc(horaTx(x.h)) + '</span></span><span class="sub">' + (x.ok ? 'Tomada' : 'Pendiente') + '</span></button>').join('') : '<p class="sub" style="margin:4px 0">Agrega tus pastillas una vez, con su hora. Cada día solo las marcas.</p>') +
        (ms.length ? '<div class="mtags">' + ms.map(m => '<span class="mtag">' + esc(m.t + ' · ' + (m.horas || []).map(horaTx).join(' y ')) + '<button class="ib" data-a="edit" data-v="rec" data-id="' + esc(m.id) + '" aria-label="Editar ' + esc(m.t) + '">' + ic('edit') + '</button></span>').join('') + '</div>' : '') +
        '<form data-form="recMed" ' + base + ' class="fr" style="margin-top:12px"><label class="f" style="grid-column:span 2">Pastilla<input name="t" required placeholder="Vitamina D"></label><label class="f">Hora<input name="h1" type="time" required value="08:00"></label><label class="f">Otra hora (opcional)<input name="h2" type="time"></label><button class="btn gl sm" style="grid-column:span 2">Agregar pastilla</button></form></div>'; }
    if (b.type === 'rutina') { const r = sp.rut;
      if (!r || !r.dias || !Object.keys(r.dias).length) return '<h2>' + esc(b.title) + '</h2><div class="g card ' + d.c + '"><b style="display:block">Configura tu deporte una vez</b><p class="sub" style="margin:6px 0 12px">Qué haces, qué días vas y qué rutina toca cada día. Después solo te pregunto: «¿cumpliste hoy?».</p><button class="btn pri" data-a="rutinaSheet" data-id="' + esc(sp.id) + '">Configurar mi deporte</button></div>';
      const sem = rutSemana(sp), plan = sem.filter(x => x.r), hechos = plan.filter(x => x.v === 1).length, hoy = rutHoy(sp), v = dailyVal(sp.id, b.id, t), sid = ' data-id="' + esc(sp.id) + '"';
      const preg = !hoy ? '<p class="sl-t" style="margin:6px 0">Hoy es día de descanso.</p>' : v === 1 ? '<p class="sl-t" style="margin:6px 0">¡Cumpliste con ' + esc(hoy.toLowerCase()) + ' hoy! 💪</p><button class="btn tx sm" data-a="rutDeshacer"' + sid + '>Deshacer</button>' : v === 0 ? '<p class="sl-t" style="margin:6px 0">Hoy no se pudo. Mañana seguimos.</p><button class="btn tx sm" data-a="rutDeshacer"' + sid + '>Cambiar</button>'
        : '<p class="sl-t" style="margin:6px 0">¿Cumpliste con entrenar ' + esc(hoy.toLowerCase()) + ' hoy?</p><div style="display:flex;gap:8px"><button class="btn pri" style="flex:1" data-a="rutSi"' + sid + '>Sí, cumplí</button><button class="btn gl" data-a="rutNo"' + sid + '>Hoy no</button></div>';
      return '<h2>' + esc(b.title) + '</h2><div class="g card ' + d.c + '"><div class="lbl">' + esc(r.dep || 'Deporte') + ' · hoy</div>' + preg + '</div>' +
        '<div class="g card" style="margin-top:12px"><div class="top"><div class="lbl">Esta semana</div><span class="sub">' + hechos + ' de ' + plan.length + ' entrenos</span></div><div class="semana">' + sem.map(x => '<span class="' + [x.v === 1 ? 'ok' : x.v === 0 ? 'no' : '', x.hoy ? 'hoy' : '', x.r ? '' : 'desc'].filter(Boolean).join(' ') + '"><small>' + DIAS[x.dow].slice(0, 3) + '</small><b>' + esc(x.r || 'Descanso') + '</b></span>').join('') + '</div><button class="btn gl sm" style="margin-top:12px" data-a="rutinaSheet"' + sid + '>Cambiar mi rutina</button></div>'; }
    if (b.type === 'note') { const ns = recsOf(sp.id, b.id, 'note').sort((a, z) => z.at - a.at);
      return '<h2>' + esc(b.title) + '</h2><div class="g card"><form data-form="recNote" ' + base + ' class="stack"><textarea name="t" required placeholder="Escribe aquí…" aria-label="' + esc(b.title) + '"></textarea><button class="btn gl sm">Guardar nota</button></form>' + ns.slice(0, 12).map(x => '<div class="row"><button class="rowb" data-a="edit" data-v="rec" data-id="' + esc(x.id) + '"><span style="display:block">' + esc(x.t) + '</span><span class="sub">' + esc(L.shortDate(L.ymd(new Date(x.at)))) + '</span></button></div>').join('') + '</div>'; }
    return '';
  };
  let bl = d.blocks, bar = '';
  if (d.tabs) { const tb = d.tabs.find(x => x[0] === SPT[sp.id]) || d.tabs[0]; bl = d.blocks.filter(b => tb[2].includes(b.id));
    bar = '<div class="tabs grandes" role="tablist" aria-label="' + esc(d.nombre) + '">' + d.tabs.map(([k, n]) => '<button class="tab" role="tab" data-a="spTab" data-id="' + esc(sp.id) + '" data-v="' + k + '" aria-selected="' + (k === tb[0]) + '">' + ic(k === 'deporte' ? 'mov' : 'heart') + n + '</button>').join('') + '</div>'; }
  return header(sp.nombre || d.nombre, d.desc, d.c, '<button class="ib g" data-a="spSettings" data-id="' + esc(sp.id) + '" aria-label="Ajustes del espacio">' + ic('menu') + '</button>') + bar + bl.map(blk).join('');
}

function dataRows() {
  const rows = [];
  for (const m of S.movs) rows.push({ g: 'plata', kind: 'mov', id: m.id, d: m.fecha, t: m.concepto, s: m.tipo + ' · ' + m.cat + (m.medio ? ' · ' + m.medio : ''), v: (m.tipo === 'Gasto' ? '−' : '+') + L.money(m.valor) });
  for (const p of S.app.pagos || []) rows.push({ g: 'plata', kind: 'pago', id: p.id, d: p.fecha || '', t: p.nombre, s: 'Por pagar' + (p.hecho ? ' · pagado' : ''), v: p.valor ? L.money(p.valor) : '' });
  for (const f of S.app.fijos || []) rows.push({ g: 'plata', kind: 'fijo', id: f.id, d: '', t: f.nombre, s: 'Pago cada mes · día ' + f.dia, v: f.valor ? L.money(f.valor) : '' });
  for (const d of S.app.deudas || []) rows.push({ g: 'plata', kind: 'deuda', id: d.id, d: d.fecha || '', t: d.quien, s: (d.dir === 'debo' ? 'Le debo' : 'Me debe') + (saldoDeuda(d) ? ' · faltan ' + L.money(saldoDeuda(d)) : ' · saldada'), v: L.money(d.total) });
  for (const r of S.rems || []) rows.push({ g: 'agenda', kind: 'rem', id: r.id, d: L.ymd(new Date(r.at)), t: r.texto, s: 'Recordatorio · ' + hm(new Date(r.at)) + (r.hecho ? ' · hecho' : ''), v: '' });
  for (const k of S.app.tasks) rows.push({ g: 'agenda', kind: 'task', id: k.id, d: k.fecha || '', t: k.texto, s: 'Tarea' + (k.hora ? ' · ' + horaTx(k.hora) : '') + (k.hecho ? ' · hecha' : ''), v: '' });
  for (const [d, h] of Object.entries(S.app.habits)) { const parts = [h.entreno ? 'entreno' : '', h.agua ? h.agua + ' vasos' : '', h.pasos ? h.pasos + ' pasos' : '', h.min ? h.min + ' min' : '', h.km ? h.km + ' km' : '', h.paso ? 'paso del día' : '', h.medita ? 'meditó' : '', h.leer ? 'leyó' : ''].filter(Boolean); if (parts.length) rows.push({ g: 'movimiento', kind: 'hab', id: d, d, t: 'Movimiento del día', s: parts.join(' · '), v: '' }); }
  for (const x of S.shared) if (x.kind === 'plan' || x.kind === 'gasto') rows.push({ g: 'nosotros', kind: x.kind === 'plan' ? 'plan' : 'sgasto', id: x.id, d: x.fecha || '', t: x.texto || x.concepto, s: x.kind === 'plan' ? 'Plan' : 'Gasto compartido', v: x.valor ? L.money(x.valor) : '' });
  for (const r of S.recs) { const sp = findSp(r.sp); const df = sp && TPL[sp.tpl]; const b = df && df.blocks.find(z => z.id === r.b); const name = sp ? (sp.nombre || spDef(sp).nombre) : 'Espacio borrado';
    if (r.k === 'daily') rows.push({ g: 'esp', kind: 'daily', id: r.id, d: r.d, t: b && b.type === 'mood' ? 'Ánimo: ' + (ANIMO[r.v] ? ANIMO[r.v][1] + ' ' + ANIMO[r.v][2] : r.v) : b && b.type === 'rutina' ? 'Entreno: ' + (r.v === 1 ? 'cumplido' : 'no fue') : (b ? b.title : 'Registro') + ': ' + r.v + (b && b.unit ? ' ' + b.unit : ''), s: name, v: '' });
    else if (r.k !== 'yes') rows.push({ g: 'esp', kind: 'rec', id: r.id, d: r.k === 'item' ? (r.d || '') : (r.d || L.ymd(new Date(r.at || 0))), t: r.t, s: name + (b ? ' · ' + b.title : '') + (r.h ? ' · hecho' : '') + (r.k === 'item' && !r.d ? ' · sin fecha' : ''), v: r.v ? L.money(r.v) : '' }); }
  return rows.sort((a, z) => (z.d || '').localeCompare(a.d || ''));
}
function vDatos() {
  const rows = dataRows(); const qn = L.norm(S.q || '');
  const shown = rows.filter(r => (S.qf === 'todo' || r.g === S.qf) && (!qn || L.norm(r.t + ' ' + r.s + ' ' + r.v).includes(qn)));
  const size = JSON.stringify({ a: S.app, m: S.movs, r: S.recs, s: S.shared, l: S.log }).length;
  const cnt = { plata: S.movs.length + (S.app.pagos || []).length + (S.app.fijos || []).length + (S.app.deudas || []).length, agenda: S.app.tasks.length + (S.rems || []).length, movimiento: Object.keys(S.app.habits).length, nosotros: S.shared.length, esp: S.recs.length };
  const fl = [['todo', 'Todo'], ['plata', 'Plata'], ['agenda', 'Agenda'], ['movimiento', 'Movimiento'], ['nosotros', 'Nosotros'], ['esp', 'Otros espacios']];
  const ago = S.lastSaved ? Math.max(0, Math.round((Date.now() - S.lastSaved) / 60000)) : null;
  return header('Mis datos', 'Todo lo que has registrado', 'cielo') +
  '<div class="g card" style="margin-top:14px"><div class="grid3">' + [['Movimientos', cnt.plata], ['Tareas', cnt.agenda], ['Días activos', cnt.movimiento], ['Compartido', cnt.nosotros], ['En espacios', cnt.esp], ['Tamaño', (size / 1024).toFixed(0) + ' KB']].map(([n, v]) => '<div><div class="num" style="font-size:20px">' + esc(v) + '</div><div class="sub">' + n + '</div></div>').join('') + '</div>' +
  '<p class="sub" style="margin:12px 0 0">' + esc(saveLabel()) + (ago !== null ? ' · último guardado ' + (ago < 1 ? 'hace un momento' : 'hace ' + ago + ' min') : '') + (S.app.sheet.on && S.app.sheet.id ? ' · Google Sheets vinculada' : '') + (window.SD_CLOUD && window.SD_CLOUD.status().pending ? ' · ' + window.SD_CLOUD.status().pending + (window.SD_CLOUD.status().pending === 1 ? ' cambio esperando' : ' cambios esperando') + ' conexión' : '') + '</p>' + (window.SD_CLOUD && window.SD_CLOUD.status().failed ? '<p class="sub" style="margin:6px 0 0;color:var(--ambar-t)">Hay cambios guardados en este celular que la nube no ha aceptado. No se borran; los reintento solo. <button class="btn tx sm" data-a="syncRetry">Reintentar ahora</button></p>' : '') + '</div>' +
  '<div class="g card" style="margin-top:12px"><label class="sr" for="qIn">Buscar</label><input id="qIn" data-f="q" type="search" placeholder="Buscar: empanadas, SOAT, internet…" value="' + esc(S.q) + '"><div class="pills filtros3" style="margin-top:10px" role="group" aria-label="Filtrar">' + fl.map(([k, n]) => '<button class="pill" data-a="qf" data-v="' + k + '" aria-pressed="' + (S.qf === k) + '">' + n + '</button>').join('') + '</div></div>' +
  '<div class="g card" id="qRes" style="margin-top:12px">' + (shown.length ? shown.slice(0, 150).map(r => '<div class="row"><button class="rowb" data-a="edit" data-v="' + r.kind + '" data-id="' + esc(r.id) + '"><span style="font-weight:700;display:block">' + esc(r.t) + '</span><span class="sub">' + esc((r.d ? L.shortDate(r.d) + ' · ' : '') + r.s) + '</span></button>' + (r.v ? '<span class="amt">' + esc(r.v) + '</span>' : '') + '</div>').join('') + (shown.length > 150 ? '<p class="sub">Mostrando 150 de ' + shown.length + '. Afina la búsqueda.</p>' : '') : '<p class="sub" style="margin:4px 0">No hay registros' + (S.q ? ' con «' + esc(S.q) + '»' : '') + '.</p>') + '</div>' +
  '<h2>Respaldo</h2><div class="g card stack">' + (DL ? '<button class="btn gl" data-a="exportJson">Descargar respaldo completo (.json)</button><button class="btn gl" data-a="exportCsv">Exportar movimientos (CSV)</button>' : '<p class="sub" style="margin:0">Las descargas no están disponibles en esta vista.</p>') + '<label class="btn gl" for="impIn" style="cursor:pointer">Importar un respaldo</label><input id="impIn" type="file" accept=".json,application/json" class="sr" data-f="import"><p class="sub" style="margin:0">Importar suma lo que no tengas. No borra nada.</p></div>' +
  '<h2>Historial</h2><div class="g card">' + (S.log.length ? S.log.slice(0, 40).map(x => '<div class="row" style="min-height:44px"><span style="font-size:14px">' + esc(x.tx) + '</span><span class="sub" style="white-space:nowrap">' + esc(L.shortDate(L.ymd(new Date(x.at)))) + ' ' + new Date(x.at).toTimeString().slice(0, 5) + '</span></div>').join('') : '<p class="sub" style="margin:4px 0">Aquí verás cada cambio que hagas.</p>') + '</div>';
}

function applyLook() { const h = S.app.home || {}, de = document.documentElement; de.dataset.accent = h.color || 'menta'; de.classList.toggle('compact', !!h.compacto); }
// Teclado: nunca se redibuja la pantalla debajo del campo donde la persona está escribiendo.
// Antes, cada guardado, cambio en tiempo real o revisión de fondo reemplazaba la pantalla completa,
// el campo enfocado desaparecía y el celular cerraba el teclado. Ahora se espera a que suelte el campo.
function isField(el) { return !!el && el.nodeType === 1 && (el.tagName === 'TEXTAREA' || el.tagName === 'SELECT' || el.isContentEditable === true || (el.tagName === 'INPUT' && !/^(checkbox|radio|button|submit|reset|file|range|color|hidden|image)$/i.test(el.type || 'text'))); }
function typingIn(box) { const a = document.activeElement; return !!(box && a && a !== document.body && isField(a) && box.contains(a)); }
let RENDER_LATER = false;
function flushRender() { if (!RENDER_LATER || typingIn($('#main'))) return; render(); }
document.addEventListener('focusout', e => { if (RENDER_LATER && e.target && $('#main').contains(e.target)) setTimeout(flushRender, 350); });
// Para avisos que llegan solos (hojas, recordatorios): si está escribiendo, se muestran cuando suelte el teclado.
function whenFree(fn) { if (!isField(document.activeElement)) { fn(); return; } document.addEventListener('focusout', () => setTimeout(() => whenFree(fn), 400), { once: true }); }
function render(opts) {
  if (!S.loaded) return; const main = $('#main');
  if (!(opts && opts.force) && typingIn(main)) { RENDER_LATER = true; return; }
  RENDER_LATER = false; applyLook(); const r0 = route(), r = PL_RUTA[r0] ? (PL.tab = PL_RUTA[r0], 'plata') : r0; const y = window.scrollY; const prev = main.dataset.v;
  const sp = r.startsWith('sp-') ? findSp(r.slice(3)) : null;
  main.innerHTML = r === 'plata' ? vPlata() : r === 'movimiento' ? vMov() : r === 'agenda' ? vAgenda() : r === 'nosotros' ? vNos() : r === 'datos' ? vDatos() : r === 'recordatorios' ? vRem() : r === 'ayuda' ? vAyuda() : r === 'gota' ? vGota() : r.startsWith('sp-') ? vSpace(sp) : vHome();
  main.dataset.v = r; document.body.classList.toggle('en-gota', r === 'gota'); if (r !== '' && r !== 'home') caraCerrar(); if (prev === r && r !== 'gota') window.scrollTo(0, y); else window.scrollTo(0, 0); despuesDeDibujar(); if (r === 'gota') gotaBajar(); else if (prev === 'gota') setTimeout(celebraNext, 500);
}
// Búsqueda en Mis datos: solo se cambian los resultados; la caja donde escribe no se toca.
function qRefresh() { const box = $('#qRes'); if (!box || route() !== 'datos') { render(); return; } const t = document.createElement('template'); t.innerHTML = vDatos(); const n = t.content.querySelector('#qRes'); if (n) box.innerHTML = n.innerHTML; }
addEventListener('hashchange', () => { if (goAnotar()) return; if ($('#shade').classList.contains('open')) closeSheet(); render(); });
// #anotar (desde el aviso de la noche o un atajo): deja la barra lista para dictar.
function goIdeas() { if (location.hash !== '#ideas') return false; try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {} render(); setTimeout(ideasSheet, 60); return true; }
function goAnotar() { if (goIdeas()) return true; if (location.hash !== '#anotar') return false; try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {} if ($('#shade').classList.contains('open')) closeSheet(); render();
  setTimeout(() => { const i = $('#capIn'); if (i && !i.disabled) i.focus(); const m = $('#micBtn'); if (m && !m.hidden) { m.classList.add('pulse'); setTimeout(() => m.classList.remove('pulse'), 4200); } }, 350); return true; }

/* ================= Sheets ================= */
function openSheet(html) { if (typeof savedHide === 'function') savedHide(); $('#sheet').innerHTML = html; $('#shade').classList.add('open'); document.documentElement.classList.add('lock'); $('#toast').classList.add('top'); const f = $('#sheet').querySelector('button,input,select,textarea'); if (f) f.focus(); }
function closeSheet() { $('#shade').classList.remove('open'); document.documentElement.classList.remove('lock'); $('#toast').classList.remove('top'); $('#sheet').innerHTML = ''; S.pend = []; }
$('#shade').addEventListener('click', e => { if (e.target.id === 'shade') closeSheet(); });
addEventListener('keydown', e => { if (e.key === 'Escape' && $('#shade').classList.contains('open')) closeSheet(); });
const sheetHead = (t, sub) => '<div class="top"><div><h3 id="sheetTitle">' + esc(t) + '</h3>' + (sub ? '<div class="sub">' + esc(sub) + '</div>' : '') + '</div><button class="ib g" data-a="closeSheet" aria-label="Cerrar">' + ic('x') + '</button></div>';
const opt = (arr, v) => arr.map(o => { const [val, lab] = Array.isArray(o) ? o : [o, o || 'Sin definir']; return '<option value="' + esc(val) + '"' + (val === v ? ' selected' : '') + '>' + esc(lab) + '</option>'; }).join('');
const fld = (label, inner, span) => '<label class="f"' + (span ? ' style="grid-column:span 2"' : '') + '>' + label + inner + '</label>';

function msgSheet() { const i = dayIdx(), v = verse(), meta = S.app.metas[0]; const inten = meta && i % 2 === 0 ? 'Hoy cuido mi plata: aporto a ' + meta.nombre + '.' : INTENC[i % INTENC.length]; const paso = PASOS[i % PASOS.length], done = !!hab(T()).paso;
  if (S.app.msg.visto !== T()) { S.app.msg.visto = T(); saveApp(); render(); }
  openSheet(sheetHead('Tu mañana', L.longDate(today())) + '<div class="g card ambar tint" style="margin-top:14px"><div class="lbl">Palabra del día</div><div class="verse">«' + esc(v[0]) + '»</div><div class="sub" style="margin-top:6px">' + esc(v[1]) + ' · Reina-Valera 1909</div><p style="margin:10px 0 0;font-size:15px">' + esc(v[2]) + '</p></div>' +
  '<div class="g card lila tint" style="margin-top:10px"><div class="lbl">Intención</div><div style="font-size:17px;font-weight:700;margin-top:6px">' + esc(inten) + '</div></div>' +
  '<div class="g card menta tint" style="margin-top:10px"><div class="lbl">Paso de mejora</div><label class="chk"><input type="checkbox" data-f="pasoDone"' + (done ? ' checked' : '') + '><span style="font-weight:700">' + esc(paso) + '</span></label></div>' +
  '<div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap">' + (S.app.versoFijo ? '<button class="btn gl" style="flex:1 1 140px" data-a="versoSoltar">Volver al del día</button>' : '<button class="btn gl" style="flex:1 1 140px" data-a="versoFijar">📌 Fijar en mi inicio</button>') + '<button class="btn gl" style="flex:1 1 140px" data-a="notifSheet">' + ic('bell') + 'Recibirlo cada mañana</button></div>' +
  '<button class="btn pri" style="width:100%;margin-top:12px" data-a="closeSheet">Empezar mi día</button>'); }

function confirmSheet() {
  const cards = S.pend.map((x, i) => {
    const inp = (k, val, type = 'text', mode = '') => '<input data-f="cf" data-i="' + i + '" data-k="' + k + '" type="' + type + '"' + (mode ? ' inputmode="' + mode + '"' : '') + ' value="' + esc(val ?? '') + '">';
    const sel = (k, arr, val) => '<select data-f="cf" data-i="' + i + '" data-k="' + k + '">' + opt(arr, val) + '</select>';
    const rm = '<button class="ib" data-a="rmPend" data-i="' + i + '" aria-label="Quitar este registro">' + ic('x') + '</button>';
    const chips = '<div class="pills filtros2" role="group" aria-label="Qué es" style="margin-top:8px">' + [['mov', x.tipo === 'Ingreso' ? 'Ya me entró' : 'Ya lo pagué'], ['pago', 'Lo pago después'], ['deuda', 'Es una deuda'], ['saldo', 'Es lo que tengo']].map(([k, n]) => '<button class="pill" data-a="cfKind" data-i="' + i + '" data-v="' + k + '" aria-pressed="' + (x.kind === k) + '">' + n + '</button>').join('') + '</div>';
    if (x.kind === 'rem') return '<div class="g card ambar tint" style="margin-top:12px"><div class="top"><div class="lbl">⏰ Recordatorio</div>' + rm + '</div><div class="fr" style="margin-top:8px">' + fld('Qué', inp('texto', x.texto), 1) + fld('Cuándo', inp('atLocal', x.atLocal || localDT(x.at), 'datetime-local'), 1) + '</div>' +
      '<p class="sub" style="margin:8px 0 0">' + (x.atLocal ? 'Te aviso a la hora que elegiste.' : 'Te aviso ' + esc(fmtAt(x.at)) + ' (' + esc(relTxt(x.at)) + ').') + (x.auto && !x.atLocal ? ' No dijiste la hora: quedó en 15 min.' : x.dia && !x.atLocal ? ' No dijiste la hora: te aviso a las 9:00 a. m. Cámbiala si quieres.' : '') + '</p>' +
      '<div class="pills filtros4" role="group" aria-label="Avísame en" style="margin-top:8px">' + [[10, '10 min'], [30, '30 min'], [60, '1 h'], [120, '2 h']].map(([v, n]) => '<button class="pill" data-a="remIn" data-i="' + i + '" data-v="' + v + '" aria-label="En ' + n + '">En ' + n + '</button>').join('') + '</div></div>';
    if (x.kind === 'saldo') return '<div class="g card menta tint" style="margin-top:12px"><div class="top"><div class="lbl">💰 Tu plata (lo que tienes)</div>' + rm + '</div><div class="fr" style="margin-top:8px">' + fld('Cuánto tienes', inp('valor', x.valor || '', 'text', 'numeric')) + fld('Dónde', sel('cuenta', CUENTAS_UI, x.cuenta || '')) + '</div><p class="sub" style="margin:8px 0 0">No es gasto ni ingreso. Desde ahora sumo lo que te entra y resto lo que gastas.</p></div>';
    if (x.kind === 'pago') return '<div class="g card ambar tint" style="margin-top:12px"><div class="top"><div class="lbl">Por pagar</div>' + rm + '</div>' + chips + '<div class="fr" style="margin-top:8px">' +
      fld('Qué hay que pagar', inp('nombre', x.nombre), 1) + fld('Valor', inp('valor', x.valor || '', 'text', 'numeric')) + fld('Fecha', inp('fecha', x.fecha, 'date')) + fld('Categoría', sel('cat', CATS, x.cat || 'Otros')) +
      '<label class="chk" style="align-self:end"><input type="checkbox" data-f="cf" data-i="' + i + '" data-k="repetir"' + (x.repetir ? ' checked' : '') + '>Cada mes</label></div>' +
      '<p class="sub" style="margin:8px 0 0">Te lo recuerdo antes de la fecha. Cuando lo pagues, toca «Pagué» en Plata.</p></div>';
    if (x.kind === 'deuda') return '<div class="g card lila tint" style="margin-top:12px"><div class="top"><div class="lbl">Deuda</div>' + rm + '</div>' + chips +
      '<div class="pills" role="group" style="margin-top:8px">' + [['debo', 'Yo debo'], ['meDeben', 'Me deben']].map(([k, n]) => '<button class="pill" data-a="cfDir" data-i="' + i + '" data-v="' + k + '" aria-pressed="' + ((x.dir || 'debo') === k) + '">' + n + '</button>').join('') + '</div>' +
      '<div class="fr" style="margin-top:8px">' + fld((x.dir === 'meDeben' ? 'Quién me debe' : 'A quién le debo'), inp('quien', x.quien), 1) + fld('Valor total', inp('valor', x.valor || '', 'text', 'numeric')) + fld('Pagar antes del (opcional)', inp('fecha', x.fecha, 'date')) +
      fld('Cuota (opcional)', inp('cuota', x.cuota || '', 'text', 'numeric')) + '<span></span></div><p class="sub" style="margin:8px 0 0">Los abonos se descuentan del saldo. La deuda queda en Plata › Deudas.</p></div>';
    if (x.kind === 'mov') { const md = matchDeuda(x); if (md) { x.abonoDeuda = md.id; if (x.abonoOn === undefined) x.abonoOn = !!x.abono || L.norm(x.concepto || '') === L.norm(md.quien || ''); } else { x.abonoDeuda = null; x.abonoOn = false; } }
    if (x.kind === 'mov') return '<div class="g card ' + (x.tipo === 'Gasto' ? 'coral' : x.tipo === 'Ingreso' ? 'menta' : 'cielo') + ' tint" style="margin-top:12px"><div class="top"><div class="lbl">' + esc(x.tipo) + '</div>' + rm + '</div>' + (x.tipo !== 'Ahorro' ? chips : '') + '<div class="fr" style="margin-top:8px">' +
      fld('Tipo', sel('tipo', ['Gasto', 'Ingreso', 'Ahorro'], x.tipo)) + fld('Valor', inp('valor', x.valor, 'text', 'numeric')) + fld('Concepto', inp('concepto', x.concepto), 1) +
      fld('Categoría', sel('cat', x.tipo === 'Ingreso' ? CATS_ING : x.tipo === 'Ahorro' ? ['Ahorro'] : CATS, x.cat)) + fld('Medio', sel('medio', MEDIOS, x.medio)) + fld('Fecha', inp('fecha', x.fecha, 'date')) +
      '<span></span>' + (x.tipo === 'Gasto' ? '<label class="chk" style="grid-column:span 2"><input type="checkbox" data-f="cf" data-i="' + i + '" data-k="compartido"' + (x.compartido ? ' checked' : '') + '>De los dos (mitad y mitad)</label>' : '') +
      (x.abonoDeuda ? (() => { const d = S.app.deudas.find(z => z.id === x.abonoDeuda); return '<label class="chk" style="grid-column:span 2"><input type="checkbox" data-f="cf" data-i="' + i + '" data-k="abonoOn"' + (x.abonoOn ? ' checked' : '') + '>Es abono a la deuda ' + (d.dir === 'debo' ? 'con ' : 'de ') + esc(d.quien) + ' (saldo ' + esc(L.money(saldoDeuda(d))) + ')</label>'; })() : '') + '</div>' +
      (x.tipo === 'Ahorro' && S.app.metas.length ? fld('Sumar a la meta', sel('metaId', [['', 'Ninguna']].concat(S.app.metas.map(m => [m.id, m.nombre])), x.metaId || '')) : '') + '</div>';
    if (x.kind === 'habit') return '<div class="g card coral tint" style="margin-top:12px"><div class="top"><div class="lbl">Movimiento</div>' + rm + '</div><div class="fr" style="margin-top:8px">' + fld('Vasos de agua', inp('agua', x.agua || '', 'text', 'numeric')) + fld('Pasos', inp('pasos', x.pasos || '', 'text', 'numeric')) + fld('Minutos', inp('min', x.min || '', 'text', 'numeric')) + fld('Km', inp('km', x.km || '', 'text', 'decimal')) + '<label class="chk"><input type="checkbox" data-f="cf" data-i="' + i + '" data-k="entreno"' + (x.entreno ? ' checked' : '') + '>Entrené</label></div></div>';
    // task / plan / unknown / rec → a destination picker
    const tg = matchTargets(x.texto || ''); const dests = [['agenda', 'Agenda · tarea'], ['plan', 'Nosotros · plan juntos'], ['mov', 'Plata · gasto o ingreso']].concat(tg.map(z => [z.v, z.label]));
    if (!x.dest) x.dest = x.kind === 'plan' ? 'plan' : tg[0] && tg[0].hit === 2 && (x.kind !== 'task' || tg[0].type === 'due' || (tg[0].type === 'check' && !x.fecha && !x.hora)) ? tg[0].v : x.kind === 'unknown' && tg[0] && tg[0].hit ? tg[0].v : 'agenda';
    const dt = tg.find(z => z.v === x.dest); const dtype = dt ? dt.type : x.dest;
    if (dtype === 'daily' && (x.valor === undefined || x.valor === '')) x.valor = dt.b.input === 'time' ? (x.hora || '') : (L.firstNum(x.texto) ?? '');
    return '<div class="g card ' + (x.dest === 'plan' ? 'lila' : dt ? spDef(dt.sp).c : 'cielo') + ' tint" style="margin-top:12px"><div class="top"><div class="lbl">' + (x.kind === 'unknown' ? 'Guardar en' : 'Destino') + '</div>' + rm + '</div><div class="fr" style="margin-top:8px">' + fld('Guardar en', sel('dest', dests, x.dest), 1) + fld(dtype === 'daily' ? 'Valor' : 'Qué', dtype === 'daily' ? inp('valor', x.valor ?? L.firstNum(x.texto) ?? '', 'text', 'decimal') : inp('texto', x.texto), 1) +
      (dtype === 'check' || dtype === 'note' || dtype === 'daily' ? '' : fld('Fecha', inp('fecha', x.fecha, 'date')) + (dtype === 'due' ? (dt.b.money ? fld('Valor', inp('valor', x.valor || '', 'text', 'numeric')) : '<span></span>') : fld('Hora', inp('hora', x.hora, 'time')))) + '</div></div>';
  }).join('');
  openSheet(sheetHead('Revisa y guarda', 'Corrige lo que quieras') + cards + '<div style="display:flex;gap:10px;margin-top:16px"><button class="btn gl" style="flex:1" data-a="closeSheet">Cancelar</button><button class="btn pri" style="flex:1.4" data-a="savePend">Guardar' + (S.pend.length > 1 ? ' todo' : '') + '</button></div>');
}

function editSheet(kind, id) {
  let body = '', title = 'Editar';
  const f = (k, label, val, type = 'text', span, mode) => fld(label, '<input data-f="ed" data-k="' + k + '" type="' + type + '"' + (mode ? ' inputmode="' + mode + '"' : '') + ' value="' + esc(val ?? '') + '">', span);
  const s = (k, label, arr, val) => fld(label, '<select data-f="ed" data-k="' + k + '">' + opt(arr, val) + '</select>');
  let x;
  if (kind === 'mov') { x = S.movs.find(z => z.id === id); if (!x) return; title = 'Movimiento'; body = s('tipo', 'Tipo', ['Gasto', 'Ingreso', 'Ahorro'], x.tipo) + f('valor', 'Valor', x.valor, 'text', 0, 'numeric') + f('concepto', 'Concepto', x.concepto, 'text', 1) + s('cat', 'Categoría', x.tipo === 'Ingreso' ? CATS_ING : x.tipo === 'Ahorro' ? ['Ahorro'] : CATS, x.cat) + s('medio', 'Medio', MEDIOS, x.medio) + f('fecha', 'Fecha', x.fecha, 'date') + (x.tipo === 'Gasto' ? '<label class="chk" style="grid-column:span 2"><input type="checkbox" data-f="edChk" data-k="compartido"' + (x.compartido ? ' checked' : '') + '>De los dos (mitad y mitad)</label>' : ''); }
  else if (kind === 'rem') { const r = findRem(id); if (!r) return; x = Object.assign({}, r, { atLocal: localDT(r.at) }); title = 'Recordatorio'; body = f('texto', 'Qué', x.texto, 'text', 1) + f('atLocal', 'Cuándo', x.atLocal, 'datetime-local', 1) + '<label class="chk" style="grid-column:span 2"><input type="checkbox" data-f="edChk" data-k="hecho"' + (x.hecho ? ' checked' : '') + '>Ya está hecho</label>'; }
  else if (kind === 'pago') { x = (S.app.pagos || []).find(z => z.id === id); if (!x) return; title = 'Pago agendado'; body = f('nombre', 'Qué', x.nombre, 'text', 1) + f('valor', 'Valor', x.valor || '', 'text', 0, 'numeric') + f('fecha', 'Fecha', x.fecha, 'date') + f('hora', 'Hora (opcional)', x.hora || '', 'time') + s('cat', 'Categoría', CATS, x.cat) + '<label class="chk"><input type="checkbox" data-f="edChk" data-k="hecho"' + (x.hecho ? ' checked' : '') + '>Ya está pagado</label>'; }
  else if (kind === 'fijo') { x = (S.app.fijos || []).find(z => z.id === id); if (!x) return; title = 'Pago cada mes'; body = f('nombre', 'Qué', x.nombre, 'text', 1) + f('valor', 'Valor', x.valor || '', 'text', 0, 'numeric') + f('dia', 'Día del mes', x.dia, 'text', 0, 'numeric') + s('cat', 'Categoría', CATS, x.cat || 'Servicios'); }
  else if (kind === 'deuda') { x = (S.app.deudas || []).find(z => z.id === id); if (!x) return; title = x.dir === 'debo' ? 'Le debo a ' + x.quien : x.quien + ' me debe';
    body = s('dir', 'Tipo', [['debo', 'Yo debo'], ['meDeben', 'Me deben']], x.dir) + f('quien', 'Quién', x.quien) + f('total', 'Valor total', x.total, 'text', 0, 'numeric') + f('fecha', 'Pagar antes del', x.fecha, 'date') + f('cuota', 'Cuota', x.cuota || '', 'text', 0, 'numeric') +
      '<div style="grid-column:span 2"><div class="lbl" style="margin-top:6px">Abonos · faltan ' + esc(L.money(saldoDeuda(x))) + '</div>' + ((x.abonos || []).length ? x.abonos.map(a => '<div class="row" style="min-height:40px"><span class="sub">' + esc(L.shortDate(a.fecha)) + '</span><span class="amt">' + esc(L.money(a.valor)) + '</span></div>').join('') : '<p class="sub" style="margin:4px 0">Aún no hay abonos.</p>') + (saldoDeuda(x) ? '<button class="btn gl sm" style="margin-top:8px" data-a="abonoAsk" data-id="' + esc(x.id) + '">' + (x.dir === 'debo' ? 'Abonar' : 'Me pagó') + '</button>' : '') + '</div>'; }
  else if (kind === 'task') { x = S.app.tasks.find(z => z.id === id); if (!x) return; title = 'Tarea'; body = f('texto', 'Qué', x.texto, 'text', 1) + f('fecha', 'Fecha', x.fecha, 'date') + f('hora', 'Hora', x.hora, 'time'); }
  else if (kind === 'plan' || kind === 'sgasto') { x = S.shared.find(z => z.id === id); if (!x) return; title = kind === 'plan' ? 'Plan' : 'Gasto compartido'; body = kind === 'plan' ? f('texto', 'Qué', x.texto, 'text', 1) + f('fecha', 'Fecha', x.fecha, 'date') + f('hora', 'Hora', x.hora, 'time') : f('concepto', 'Concepto', x.concepto, 'text', 1) + f('valor', 'Valor', x.valor, 'text', 0, 'numeric') + f('fecha', 'Fecha', x.fecha, 'date'); }
  else if (kind === 'rec' || kind === 'daily') { x = S.recs.find(z => z.id === id); if (!x) return; const sp = findSp(x.sp); title = sp ? (sp.nombre || spDef(sp).nombre) : 'Registro';
    body = x.k === 'daily' ? f('v', 'Valor', x.v, 'text', 1, 'decimal') : f('t', 'Texto', x.t, 'text', 1) + (x.k === 'item' ? f('d', 'Fecha', x.d, 'date') + f('v', 'Valor (opcional)', x.v || '', 'text', 0, 'numeric') : ''); }
  else if (kind === 'hab') { x = S.app.habits[id]; if (!x) return; title = 'Movimiento del ' + L.shortDate(id); body = f('agua', 'Vasos de agua', x.agua || '', 'text', 0, 'numeric') + f('pasos', 'Pasos', x.pasos || '', 'text', 0, 'numeric') + f('min', 'Minutos', x.min || '', 'text', 0, 'numeric') + f('km', 'Km', x.km || '', 'text', 0, 'decimal'); }
  S.edit = { kind, id, draft: JSON.parse(JSON.stringify(x)) };
  openSheet(sheetHead(title, 'Cambia y guarda') + '<div class="fr" style="margin-top:14px">' + body + '</div><div style="display:flex;gap:10px;margin-top:16px"><button class="btn gl" style="flex:1;color:var(--coral-t)" data-a="delEdit">Borrar</button><button class="btn pri" style="flex:1.4" data-a="saveEdit">Guardar</button></div>');
}

function accountSection() {
  const L = S.links || {};
  return '<h2>Tu hoja de Excel</h2><div class="g card stack"><div class="row" style="min-height:44px"><span><strong>Mi economía</strong><span class="sub" style="display:block">Se arma con tus datos cada vez que la abres</span></span>' + sheetBtn('user', 'Abrir') + '</div>' +
    (L.couple ? '<div class="row" style="min-height:44px"><span><strong>Economía de pareja</strong><span class="sub" style="display:block">Gastos «de los dos»</span></span>' + sheetBtn('couple', 'Abrir') + '</div>' : '') +
    '<p class="sub" style="margin:0">El enlace solo aparece en tu app y vence en 1 hora (la app lo renueva sola). Si lo compartiste por error, toca «Cambiar enlace» y deja de funcionar al instante.</p><button class="btn gl" data-a="rotateLink">Cambiar enlace</button></div>' +
    '<h2>Tu cuenta</h2><div class="g card stack"><p style="margin:0;font-size:14px">Entras con <strong>' + esc(window.SD_CLOUD.email()) + '</strong>. Todo lo que registras queda guardado en esta cuenta.</p><button class="btn gl" data-a="passSheet">Cambiar contraseña</button>' +
    '<button class="btn gl" data-a="newCodeAsk">Nuevo código de recuperación</button><div id="codeBox"></div><p class="sub" style="margin:0">Con tu correo y ese código recuperas la cuenta si olvidas la contraseña.</p></div>';
}
async function refreshSheets() { if (!window.SD_CLOUD || S.mode !== 'db') return; try { S.links = await window.SD_CLOUD.links(); render(); } catch (e) {} }
const sheetOf = t => { const u = (S.links || {})[t]; return u ? { url: u } : null; };
function sheetBtn(t, label) { const x = sheetOf(t);
  if (x && x.url) return '<a class="btn gl sm" href="' + esc(x.url) + '" target="_blank" rel="noopener">' + ic('doc') + label + '</a>';
  return '<button class="btn gl sm" data-a="sheetInfo" data-v="' + t + '">' + ic('doc') + label + '</button>'; }
function codeCard(c) { return '<div class="g card ambar tint" style="margin:4px 0"><div class="lbl">Tu código de recuperación</div><div class="num" style="letter-spacing:2px;font-size:22px;margin:6px 0">' + esc(c) + '</div><p class="sub" style="margin:0 0 8px">Guárdalo en tus notas o hazle captura. Es la única forma de recuperar tu cuenta si olvidas la contraseña.</p><button class="btn gl sm" data-a="copyCode" data-v="' + esc(c) + '">Copiar</button></div>'; }
function passSheet() { openSheet(sheetHead('Cambiar contraseña') + '<form data-form="newPass" class="stack" style="margin-top:14px"><label class="f">Contraseña nueva<input name="p1" type="password" autocomplete="new-password" minlength="8" required></label><label class="f">Repítela<input name="p2" type="password" autocomplete="new-password" minlength="8" required></label><p class="sub" id="passMsg" role="alert" style="margin:0"></p><button class="btn pri">Guardar</button></form>'); }
function settingsSheet() {
  const a = S.app; const th = [['auto', 'Auto'], ['noche', 'Noche'], ['grafito', 'Grafito'], ['niebla', 'Niebla'], ['arena', 'Arena']];
  openSheet(sheetHead('Ajustes', saveLabel()) +
  '<h2 style="margin-top:16px">Mis espacios</h2><div class="g card">' + ownSpaces().map((sp, i) => '<div class="row"><span class="mini ' + spDef(sp).c + '">' + ic(spDef(sp).icon) + '</span><span style="flex:1;font-weight:700">' + esc(sp.nombre || spDef(sp).nombre) + (i >= HOME_SP ? ' <span class="sub">· fuera del inicio</span>' : '') + '</span>' + (i ? '<button class="ib" data-a="spUp" data-id="' + esc(sp.id) + '" aria-label="Subir ' + esc(spDef(sp).nombre) + '">↑</button>' : '') + '<button class="ib" data-a="spSettings" data-id="' + esc(sp.id) + '" aria-label="Ajustes de ' + esc(spDef(sp).nombre) + '">' + ic('edit') + '</button></div>').join('') + '<div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap">' + (spaces().length < MAX_SP ? '<button class="btn gl sm" data-a="addSpaceSheet">Agregar espacio</button>' : '') + '<button class="btn gl sm" data-a="onboard">Rehacer según mis necesidades</button></div></div>' +
  '<h2>Tema</h2><div class="pills temas5" role="group" aria-label="Tema">' + th.map(([k, n]) => '<button class="pill" data-a="setTheme" data-v="' + k + '" aria-pressed="' + (a.theme === k) + '">' + n + '</button>').join('') + '</div>' +
  '<h2>Tú</h2><div class="g card stack"><label class="f">Nombre<input data-f="set" data-k="name" value="' + esc(a.name || S.myName) + '" placeholder="Daniel"></label><label class="f">Ingreso mensual esperado<input data-f="setNum" data-k="ingresoMensual" inputmode="numeric" value="' + esc(a.ingresoMensual || '') + '" placeholder="2100000"></label></div>' +
  '<h2>Plan del mes</h2><div class="g card"><div class="fr" style="grid-template-columns:repeat(3,minmax(0,1fr))">' + [['fijos', 'Fijos %'], ['libre', 'Libre %'], ['ahorro', 'Ahorro %']].map(([k, n]) => '<label class="f">' + n + '<input data-f="setPlan" data-k="' + k + '" inputmode="numeric" value="' + esc(a.plan[k]) + '"></label>').join('') + '</div><p class="sub" id="planMsg" style="margin:8px 0 0">' + planMsg() + '</p><p class="sub" style="margin:6px 0 0">Es una guía para ordenar la plata, no una asesoría financiera.</p></div>' +
  '<details class="g card" style="margin-top:12px"><summary><strong>Topes por categoría</strong></summary><div class="fr" style="margin-top:10px">' + CATS.map(c => '<label class="f">' + c + '<input data-f="setTope" data-k="' + c + '" inputmode="numeric" value="' + esc(a.topes[c]) + '"></label>').join('') + '</div></details>' +
  '<details class="g card" style="margin-top:12px"><summary><strong>Metas de movimiento</strong></summary><div class="fr" style="margin-top:10px"><label class="f">Agua (vasos)<input data-f="setNum" data-k="aguaMeta" inputmode="numeric" value="' + esc(a.aguaMeta) + '"></label><label class="f">Pasos<input data-f="setNum" data-k="pasosMeta" inputmode="numeric" value="' + esc(a.pasosMeta) + '"></label></div></details>' +
  '<h2>Mensaje de la mañana</h2><div class="g card"><label class="chk"><input type="checkbox" data-f="msgOn"' + (a.msg.on ? ' checked' : '') + '>Mostrar la palabra del día en el inicio</label><p class="sub" style="margin:4px 0 0">Reina-Valera 1909, de dominio público.</p></div>' +
  (window.SD_CLOUD && S.mode === 'db' ? accountSection() : '<h2>Google Sheets</h2><div class="g card stack"><label class="chk"><input type="checkbox" data-f="sheetOn"' + (a.sheet.on ? ' checked' : '') + '>Copiar cada movimiento nuevo a mi hoja</label><label class="f">ID o enlace de la hoja<input data-f="sheetId" value="' + esc(a.sheet.id) + '" placeholder="Pega el enlace de la hoja"></label><p class="sub" style="margin:0">La hoja necesita una pestaña llamada Movimientos.' + (MCP ? '' : ' La conexión con la hoja aún no está activada en esta versión.') + '</p></div>') +
  (S.mode === 'db' ? '<h2>Tu opinión</h2><div class="g card"><p style="margin:0 0 10px;font-size:14px">Cuéntanos qué mejorar. Cada comentario se revisa.</p><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn gl" data-a="feedbackSheet">Enviar un comentario</button><button class="btn gl" data-a="ideasSheet">Mis ideas</button></div></div>' : '') +
  '<h2>Avisos y app</h2><div class="g card stack"><p style="margin:0;font-size:14px">Activa los avisos de recordatorios en este celular e instala Daily App como ícono.</p><button class="btn gl" data-a="notifSheet">Notificaciones</button>' + (S.mode === 'db' ? '<button class="btn gl" data-a="siriSheet">Siri, widgets y calendario</button>' : '') + '<button class="btn gl" data-a="homeSheet">Personalizar inicio</button><button class="btn gl" data-a="goHash" data-v="recordatorios">Recordatorios</button><button class="btn gl" data-a="installSheet">Instalar en este celular</button><button class="btn gl" data-a="vHelp">Cómo usar el micrófono</button><button class="btn gl" data-a="goHash" data-v="ayuda">Cómo usar Daily App</button></div>' +
  '<h2>Tus datos</h2><div class="g card stack"><button class="btn gl" data-a="goDatos">Abrir Mis datos</button><button class="btn gl" data-a="review">Revisión semanal</button>' + pkRow() + '<button class="btn gl" data-a="signOut">Cerrar sesión</button><button class="btn tx" style="color:var(--coral-t)" data-a="wipeAsk">Borrar todos mis datos</button><div id="wipeBox"></div></div>' +
  '<button class="btn pri" style="width:100%;margin-top:18px" data-a="closeSheet">Listo</button><p class="sub" style="text-align:center;margin:12px 0 0">Versión ' + esc(window.APP_VERSION || '') + '</p>');
}
const planMsg = () => { const p = S.app.plan, s = p.fijos + p.libre + p.ahorro; return s === 100 ? 'Suma 100 %.' : 'Ojo: suma ' + s + ' %, debería ser 100 %.'; };

function onboardSheet() { S.need = S.need || new Set(ownSpaces().map(x => x.tpl));
  const picked = NEEDS.filter(([k]) => S.need.has(k)).map(([k]) => k), orden = NEEDS.filter(([k]) => RECOMENDADOS.includes(k)).concat(NEEDS.filter(([k]) => !RECOMENDADOS.includes(k)));
  openSheet(sheetHead('Elige tus paneles', 'Toca los que de verdad vas a usar. Los cambias cuando quieras.') +
  '<div class="paneles" role="group" aria-label="Paneles">' + orden.map(([k]) => { const d = CORE[k] || TPL[k], rec = RECOMENDADOS.includes(k);
    return '<button class="panel-op ' + d.c + '" data-a="toggleNeed" data-v="' + k + '" aria-pressed="' + S.need.has(k) + '">' + (rec ? '<span class="rec-star">★ Recomendado</span>' : '') + '<span class="mini ' + d.c + '">' + ic(d.icon) + '</span><b>' + esc(d.nombre) + '</b><span class="sub">' + esc(d.desc) + '</span></button>'; }).join('') + '</div>' +
  (picked.length > MAX_SP ? '<p class="sub" style="margin:10px 2px 0">Elegiste ' + picked.length + '. Empezamos con ' + MAX_SP + ' para no saturarte.</p>' : picked.length > 4 ? '<p class="sub" style="margin:10px 2px 0">Consejo: menos paneles, más constancia.</p>' : '') +
  '<button class="btn pri" style="width:100%;margin-top:16px" data-a="applyNeeds"' + (picked.length ? '' : ' disabled') + '>' + (picked.length ? 'Crear mis ' + Math.min(picked.length, MAX_SP) + (picked.length === 1 ? ' panel' : ' paneles') : 'Elige al menos uno') + '</button>'); }

function addSpaceSheet() { const have = new Set(ownSpaces().map(x => x.tpl)); const opts = Object.keys(CORE).concat(Object.keys(TPL)).filter(k => !have.has(k));
  openSheet(sheetHead('Agregar un espacio', spaces().length + ' de ' + MAX_SP) + '<div class="stack" style="margin-top:14px">' + opts.map(k => { const d = CORE[k] || TPL[k]; return '<button class="hoy g" data-a="addSpace" data-v="' + k + '"><span class="mini ' + d.c + '">' + ic(d.icon) + '</span><span style="flex:1"><strong style="display:block">' + esc(d.nombre) + '</strong><span class="sub">' + esc(d.desc) + '</span></span>' + ic('plus') + '</button>'; }).join('') + '</div>'); }
function spSettingsSheet(id) { const sp = findSp(id); if (!sp) return; const d = spDef(sp); const n = S.recs.filter(r => r.sp === id).length; const C = coupleNow();
  if (sp.foreign) { openSheet(sheetHead(sp.nombre || d.nombre, 'Espacio compartido por ' + (S.names[sp.by] || 'tu pareja')) + '<div class="g card stack" style="margin-top:14px"><p style="margin:0;font-size:14px">Lo que agregues aquí lo ven los dos. Solo quien lo creó puede dejar de compartirlo.</p><button class="btn gl" data-a="hideShared" data-id="' + esc(id) + '">Quitar de mi inicio</button></div>'); return; }
  openSheet(sheetHead(sp.nombre || d.nombre, d.desc) + '<div class="g card stack" style="margin-top:14px"><label class="f">Nombre del espacio<input data-f="spName" data-id="' + esc(id) + '" value="' + esc(sp.nombre || d.nombre) + '"></label></div>' +
  (!isCore(sp) && C && C.partner_id ? '<div class="g card" style="margin-top:12px"><label class="chk"><input type="checkbox" data-f="spShare" data-id="' + esc(id) + '"' + (isShared(id) ? ' checked' : '') + '><span><strong>Compartir con ' + esc(C.partner_name || 'mi pareja') + '</strong><span class="sub" style="display:block">Los dos ven y editan este espacio.</span></span></label></div>' : '') +
  '<div class="g card stack" style="margin-top:12px"><button class="btn gl" data-a="spHide" data-id="' + esc(id) + '">Quitar del inicio (se guardan los datos)</button>' + (isCore(sp) ? '' : '<button class="btn tx" style="color:var(--coral-t)" data-a="spDelAsk" data-id="' + esc(id) + '">Borrar el espacio y sus ' + n + ' registros</button><div id="spDelBox"></div>') + '</div>'); }
function sugSheet() { const s = allSuggestions(); openSheet(sheetHead('Lo importante hoy', 'Máximo 3, por urgencia') + s.map(x => '<div class="g card ' + x.c + ' tint" style="margin-top:12px"><p style="margin:0 0 10px;font-weight:600">' + esc(x.tx) + '</p><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn gl sm" data-a="' + x.act + '"' + (x.id ? ' data-id="' + esc(x.id) + '"' : '') + (x.v ? ' data-v="' + esc(x.v) + '"' : '') + '>' + esc(x.btn) + '</button>' + (x.act2 ? '<button class="btn tx sm" data-a="' + x.act2 + '" data-v="' + esc(x.v) + '">' + esc(x.btn2) + '</button>' : '') + '</div></div>').join('') + (s.length ? '' : '<p class="empty" style="margin-top:12px">Nada urgente. Buen día.</p>')); }
function reviewSheet() { const r = L.review(S, today());
  openSheet(sheetHead('Tu semana', 'Últimos 7 días') + '<div class="grid2" style="margin-top:14px">' + [['cielo', 'Tareas', r.hechas + ' de ' + r.tks], ['coral', 'Días entrenados', r.ent + ' de 7'], ['coral', 'Agua promedio', r.agua.toFixed(1) + ' vasos'], ['menta', 'Gasto libre', L.money(r.gastoSemana)]].map(([c, n, v]) => '<div class="g card ' + c + ' tint"><div class="lbl">' + n + '</div><div class="num" style="font-size:22px">' + esc(v) + '</div></div>').join('') + '</div>' +
  '<h2>Ajustes sugeridos</h2>' + (r.tips.length ? r.tips.map(x => '<div class="g card" style="margin-top:10px"><p style="margin:0' + (x.act ? ' 0 10px' : '') + '">' + esc(x.tx) + '</p>' + (x.act ? '<button class="btn gl sm" data-a="' + x.act + '" data-v="' + x.v + '">Aplicar</button>' : '') + '</div>').join('') : '<p class="empty">Vas parejo. Sigue igual esta semana.</p>') + '<button class="btn pri" style="width:100%;margin-top:16px" data-a="closeSheet">Listo</button>'); }

/* ================= Actions ================= */
function toast(tx, btn, fn) { $('#toast').classList.toggle('top', $('#shade').classList.contains('open')); $('#toastTx').textContent = tx; const b = $('#toastBtn'); b.textContent = btn || ''; b.hidden = !btn; b.onclick = () => { fn && fn(); $('#toast').classList.remove('on'); }; $('#toast').classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => $('#toast').classList.remove('on'), 6000); }
const setApp = fn => { fn(S.app); saveApp(); render(); };
function habSet(d, fn) { setApp(a => { const h = Object.assign({}, a.habits[d] || {}); fn(h); a.habits[d] = h; const keys = Object.keys(a.habits).sort(); while (keys.length > 400) delete a.habits[keys.shift()]; }); }

async function sendToSheet(list) {
  if (!S.app.sheet.on || !S.app.sheet.id || !MCP || !list.length) return;
  const rows = list.map(m => [m.fecha, m.concepto, m.tipo, m.cat, m.bolsillo || '', m.medio || '', S.app.name || S.myName || 'Yo', +m.valor, m.compartido ? 'Sí' : 'No']);
  try { await MCP.callTool('Google Sheets', 'append_values', { spreadsheetId: S.app.sheet.id, range: 'Movimientos!A1', values: rows }); S.sheetErr = ''; for (const m of list) if (m.sheet !== 'ok') { m.sheet = 'ok'; put('movs', m); } }
  catch (e) { const c = e && e.code;
    S.sheetErr = c === 'server_not_connected' ? 'La conexión con la hoja no está configurada.' : c === 'needs_reauth' ? 'Hay que volver a autorizar la hoja.' : c === 'not_in_manifest' || c === 'approval_required' ? 'Falta tu permiso para usar Google Sheets en esta app.' : c === 'tool_error' ? 'La hoja respondió con un error. Revisa el enlace y que exista la pestaña Movimientos.' : 'No se pudo confirmar el envío a la hoja. Revisa la hoja antes de reintentar.';
    for (const m of list) if (m.sheet !== 'pend') { m.sheet = 'pend'; put('movs', m); } }
  render();
}
function movFrom(x) { const v = num(x.valor); if (!v) return null; return { id: uidGen('m'), at: Date.now(), fecha: x.fecha || T(), concepto: String(x.concepto || x.cat || x.texto || 'Movimiento').trim().slice(0, 60), tipo: x.tipo || 'Gasto', cat: x.cat || 'Otros', bolsillo: x.tipo === 'Ahorro' ? 'Ahorro' : x.tipo === 'Ingreso' ? '' : L.BOLSILLO[x.cat] || 'Libre', medio: x.medio || '', valor: v, compartido: !!x.compartido, sheet: S.app.sheet.on && S.app.sheet.id ? 'pend' : '' }; }
async function savePend() {
  const made = { movs: [], tasks: [], shared: [], habits: [], recs: [], app: [] }; const t = T(); const notes = [];
  for (const x of S.pend) {
    if (x.kind === 'saldo') { const v = num(x.valor); if (!v && v !== 0) { notes.push('falta cuánto tienes'); continue; }
      if (!('saldo' in made)) made.saldo = S.app.saldo ? JSON.parse(JSON.stringify(S.app.saldo)) : null;
      S.app.saldo = L.setSaldo(S.app, S.movs, v, x.cuenta || '', Date.now()); made.saldoSet = { cuenta: x.cuenta || '', v }; logEv('Tu plata: ' + L.money(v) + (x.cuenta ? ' en ' + x.cuenta : '')); continue; }
    if (x.kind === 'rem') { const at = x.atLocal ? fromLocalDT(x.atLocal) : x.at; if (!at || isNaN(at)) { notes.push('falta la hora del recordatorio'); continue; } const r = addRem(x.texto, at); made.rems = (made.rems || []).concat([r]); continue; }
    if (x.kind === 'pago') { if (!x.fecha) { notes.push('falta la fecha del pago'); continue; } const nombre = String(x.nombre || 'Pago').trim().slice(0, 50);
      if (x.repetir) { const f = { id: uidGen('f'), nombre, valor: num(x.valor), dia: +x.fecha.slice(8), pagado: {}, cat: x.cat || 'Otros' }; S.app.fijos.push(f); made.app.push(['fijos', f.id]); logEv('Pago mensual: ' + nombre + ' el ' + f.dia); }
      else { const pp = { id: uidGen('pp'), nombre, valor: num(x.valor), fecha: x.fecha, hora: x.hora || '', cat: x.cat || 'Otros', hecho: false }; S.app.pagos.push(pp); made.app.push(['pagos', pp.id]); logEv('Por pagar: ' + nombre + ' ' + L.shortDate(pp.fecha)); }
      continue; }
    if (x.kind === 'deuda') { const v = num(x.valor); if (!v) { notes.push('falta el valor de la deuda'); continue; }
      const d = { id: uidGen('d'), dir: x.dir || 'debo', quien: String(x.quien || '').trim().slice(0, 40) || 'Sin nombre', total: v, fecha: x.fecha || '', cuota: num(x.cuota || 0), abonos: [], at: Date.now() };
      S.app.deudas.push(d); made.app.push(['deudas', d.id]); logEv((d.dir === 'debo' ? 'Deuda con ' : 'Te debe ') + d.quien + ' ' + L.money(v)); continue; }
    if (x.kind === 'mov' || x.dest === 'mov') { const m = movFrom(x.kind === 'mov' ? x : { tipo: 'Gasto', valor: x.valor || L.firstNum(x.texto), concepto: x.texto, cat: 'Otros', fecha: x.fecha }); if (!m) { notes.push('falta el valor'); continue; }
      if (made.saldoSet && S.app.saldo && m.at <= +S.app.saldo.at) m.at = +S.app.saldo.at + 1; // «tengo 300 mil y gasté 20» → 280 mil
      S.movs.unshift(m); made.movs.push(m); put('movs', m); logEv((m.tipo === 'Gasto' ? 'Gasto ' : m.tipo === 'Ingreso' ? 'Ingreso ' : 'Ahorro ') + m.concepto + ' ' + L.money(m.valor));
      if (x.payRef) { markPaid(x.payRef, true); made.paid = x.payRef; }
      if (x.abonoOn && x.abonoDeuda) { const d = S.app.deudas.find(z => z.id === x.abonoDeuda); if (d) { if (L.norm(m.concepto || '') === L.norm(d.quien || '') || !m.concepto) m.concepto = (d.dir === 'debo' ? 'Abono a ' : 'Abono de ') + d.quien; if (m.tipo === 'Gasto') { m.cat = 'Deudas'; m.bolsillo = 'Fijos'; } put('movs', m); const a = { id: uidGen('a'), fecha: m.fecha, valor: m.valor, mov: m.id }; d.abonos = (d.abonos || []).concat([a]); made.abonos = (made.abonos || []).concat([[d.id, a.id]]); if (!saldoDeuda(d)) notes.push('saldada'); } }
      if (m.tipo === 'Ahorro' && x.metaId) { const mt = S.app.metas.find(z => z.id === x.metaId); if (mt) mt.ahorrado = (+mt.ahorrado || 0) + m.valor; }
      if (m.compartido && m.tipo === 'Gasto') { const g = { id: 'gm_' + m.id, kind: 'gasto', concepto: m.concepto, valor: m.valor, fecha: m.fecha, by: S.uid || 'yo', at: Date.now(), saldado: false, mov: m.id }; S.shared.push(g); made.shared.push(g); put('shared', g); } }
    else if (x.kind === 'habit') { const d = x.fecha || t; made.habits.push([d, JSON.parse(JSON.stringify(S.app.habits[d] || {}))]); const h = Object.assign({}, S.app.habits[d] || {});
      if (x.agua) h.agua = (h.agua || 0) + num(x.agua); if (x.pasos) h.pasos = num(x.pasos); if (x.min) h.min = (h.min || 0) + num(x.min); if (x.km) h.km = (h.km || 0) + (parseFloat(String(x.km).replace(',', '.')) || 0); if (x.entreno) h.entreno = true; S.app.habits[d] = h; logEv('Movimiento del día actualizado'); }
    else if (x.dest === 'plan') { const p = { id: uidGen('p'), kind: 'plan', texto: (x.texto || '').trim() || 'Plan', fecha: x.fecha || '', hora: x.hora || '', hecho: false, by: S.uid || 'yo', at: Date.now() }; S.shared.push(p); made.shared.push(p); put('shared', p); logEv('Plan: ' + p.texto); }
    else if (x.dest && x.dest.includes(':')) { const [spId, bId] = x.dest.split(':'); const sp = findSp(spId); const b = sp && TPL[sp.tpl] && TPL[sp.tpl].blocks.find(z => z.id === bId); if (!b) continue;
      if (b.type === 'daily') { const v = b.input === 'time' ? x.hora || x.valor : parseFloat(String(x.valor ?? '').replace(',', '.')); if (v === '' || v === null || (typeof v === 'number' && isNaN(v))) { notes.push('falta el valor'); continue; } const d = x.fecha || t; const prevV = dailyVal(spId, bId, d); setDaily(spId, bId, d, v); made.recs.push({ daily: [spId, bId, d, prevV] }); }
      else { const tx = (x.texto || '').trim().slice(0, 200); const same = b.type === 'due' ? recsOf(spId, bId, 'item').find(z => !z.h && L.norm(tx).includes(L.norm(z.t))) : null;
        if (same) { made.recs.push({ prev: JSON.parse(JSON.stringify(same)) }); if (x.fecha) same.d = x.fecha; if (b.money && num(x.valor)) same.v = num(x.valor); same.at = Date.now(); put('recs', same); }
        else { const r = addRec(spId, bId, b.type === 'note' ? 'note' : 'item', { t: tx, d: b.type === 'due' ? x.fecha || '' : '', v: b.money ? num(x.valor) : 0, h: false }); made.recs.push({ id: r.id }); } }
      logEv((sp.nombre || spDef(sp).nombre) + ' · ' + b.title + ': ' + (x.texto || x.valor)); }
    else { const k = { id: uidGen('t'), texto: (x.texto || '').trim() || 'Tarea', fecha: x.fecha || '', hora: x.hora || '', hecho: false }; S.app.tasks.push(k); made.tasks.push(k.id); logEv('Tarea: ' + k.texto); }
  }
  saveApp(); closeSheet(); render(); $('#capIn').value = '';
  const n = made.movs.length + made.tasks.length + made.shared.length + made.habits.length + made.recs.length + made.app.length + (made.rems || []).length + (made.saldoSet ? 1 : 0);
  if (!n) { if (S.pendSilencio) S.pendSilencio = { made: null }; else toast(notes.length ? 'No se guardó: ' + notes[0] + '.' : 'No había nada para guardar.'); return; }
  const deshacer = () => {
    for (const r of made.rems || []) { S.rems = S.rems.filter(z => z.id !== r.id); del('rem', r.id); }
    for (const [arr, id] of made.app) S.app[arr] = S.app[arr].filter(z => z.id !== id);
    if ('saldo' in made) S.app.saldo = made.saldo;
    if (made.paid) markPaid(made.paid, false);
    for (const [did, aid] of made.abonos || []) { const d = S.app.deudas.find(z => z.id === did); if (d) d.abonos = d.abonos.filter(z => z.id !== aid); }
    for (const m of made.movs) { S.movs = S.movs.filter(z => z.id !== m.id); del('movs', m.id); }
    S.app.tasks = S.app.tasks.filter(z => !made.tasks.includes(z.id));
    for (const g of made.shared) { S.shared = S.shared.filter(z => z.id !== g.id); del('shared', g.id); }
    for (const [d, prev] of made.habits) S.app.habits[d] = prev;
    for (const r of made.recs) { if (r.prev) { const i = S.recs.findIndex(z => z.id === r.prev.id); if (i >= 0) { S.recs[i] = r.prev; put('recs', r.prev); } } else if (r.id) { S.recs = S.recs.filter(z => z.id !== r.id); del('recs', r.id); } else { const [a, b, d, pv] = r.daily; setDaily(a, b, d, pv); } }
    logEv('Cancelaste el último registro'); saveApp(); render(); };
  if (S.pendSilencio) S.pendSilencio = { made, lines: savedLines(made), undo: deshacer }; else savedPop(made, notes, deshacer);
  if (made.movs.length) sendToSheet(made.movs);
}
function savedLines(made) { const out = [], fd = f => !f || f === T() ? 'hoy' : f === L.ymd(L.addDays(today(), 1)) ? 'mañana' : f === L.ymd(L.addDays(today(), -1)) ? 'ayer' : L.shortDate(f);
  if (made.saldoSet) { const pl = L.plata(S.app, S.movs); out.push({ c: 'menta', i: 'plata', t: '💰 Tu plata · ' + L.money(pl ? pl.total : made.saldoSet.v), s: (made.saldoSet.cuenta ? made.saldoSet.cuenta + ': ' + L.money(made.saldoSet.v) + ' · ' : '') + 'sumo lo que entra y resto lo que gastas', k: '', id: '' }); }
  for (const m of made.movs) out.push({ c: m.tipo === 'Gasto' ? 'coral' : m.tipo === 'Ingreso' ? 'menta' : 'cielo', i: 'plata', t: (m.tipo === 'Gasto' ? 'Gasto · −' : m.tipo === 'Ingreso' ? 'Ingreso · +' : 'Ahorro · ') + L.money(m.valor), s: ((m.cat || 'Otros') === 'Otros' && L.norm(m.concepto || '') === 'otros' ? ['Sin categoría'] : [m.concepto, m.cat !== m.concepto ? m.cat : '']).concat([fd(m.fecha), m.compartido ? 'de los dos' : '']).filter(Boolean).join(' · '), k: 'mov', id: m.id });
  for (const r of made.rems || []) out.push({ c: 'ambar', i: 'bell', t: '⏰ ' + r.texto, s: 'Te aviso ' + fmtAt(r.at) + ' (' + relTxt(r.at) + ')', k: 'rem', id: r.id });
  for (const [arr, id] of made.app) { const x = (S.app[arr] || []).find(z => z.id === id); if (!x) continue;
    if (arr === 'deudas') out.push({ c: 'lila', i: 'plata', t: (x.dir === 'debo' ? 'Le debes a ' : 'Te debe ') + x.quien, s: L.money(x.total) + (x.fecha ? ' · antes del ' + L.shortDate(x.fecha) : '') + ' · en Plata › Deudas', k: 'deuda', id });
    else out.push({ c: 'ambar', i: 'plata', t: 'Por pagar · ' + x.nombre, s: [x.valor ? L.money(x.valor) : '', arr === 'fijos' ? 'cada mes el ' + x.dia : fd(x.fecha), 'en Plata › Por pagar'].filter(Boolean).join(' · '), k: arr === 'fijos' ? 'fijo' : 'pago', id }); }
  for (const id of made.tasks) { const k = S.app.tasks.find(z => z.id === id); if (k) out.push({ c: 'cielo', i: 'agenda', t: 'Tarea · ' + k.texto, s: [k.fecha ? fd(k.fecha) : 'sin fecha', k.hora].filter(Boolean).join(' · ') + ' · en Agenda', k: 'task', id }); }
  for (const g of made.shared) if (g.kind === 'plan') out.push({ c: 'lila', i: 'heart', t: 'Plan · ' + g.texto, s: (g.fecha ? fd(g.fecha) : 'sin fecha') + ' · en Nosotros', k: 'plan', id: g.id });
  for (const [d] of made.habits) out.push({ c: 'coral', i: 'mov', t: 'Movimiento', s: 'Actualizado ' + fd(d), k: 'hab', id: d });
  for (const r of made.recs) { const id = r.id || (r.prev && r.prev.id); const x = id && S.recs.find(z => z.id === id); if (x) { const sp = findSp(x.sp); out.push({ c: sp ? spDef(sp).c : 'cielo', i: sp ? spDef(sp).icon : 'db', t: x.t || 'Registro', s: 'en ' + (sp ? sp.nombre || spDef(sp).nombre : 'tu espacio'), k: 'rec', id }); } else out.push({ c: 'cielo', i: 'db', t: 'Registro guardado', s: 'en tu espacio', k: '', id: '' }); }
  return out; }
let SAVED_T = 0;
/* ===================== Racha 🔥 ===================== */
// Un día cuenta si anotaste o hiciste algo (gasto, recordatorio, tarea, hábito, pago, plan…), en la app o por Siri.
const RACHA_NO = /^(Borraste|Deshiciste|Cancelaste|Exportaste|Descargaste|Cambiaste|Creaste un código|Quitaste|Dejaste de compartir|Importaste|Recuperaste)/;
const rachaActs = () => S.log.filter(e => e && e.at && !RACHA_NO.test(e.tx || ''));
const rachaActivos = () => rachaActs().map(e => L.ymd(new Date(e.at)));
function rachaCtx() { const acts = rachaActs(); const h = e => new Date(e.at).getHours();
  const gastos = S.movs.filter(m => m.tipo === 'Gasto'); const C = coupleNow();
  return { madrugo: acts.some(e => h(e) >= 4 && h(e) < 7), trasnocho: acts.some(e => h(e) >= 22 || h(e) < 2), siri: S.movs.filter(m => m.via === 'atajo').length + acts.filter(e => /\(Siri\)$/.test(e.tx || '')).length,
    ahorros: S.movs.filter(m => m.tipo === 'Ahorro').length, saldadas: (S.app.deudas || []).filter(d => +d.total > 0 && saldoDeuda(d) <= 0).length, gastos: gastos.length, sinCat: sinCat().length, pareja: !!(C && C.partner_id), movs: S.movs.length }; }
const rachaVista = () => L.racha.view(L.racha.norm(S.app.racha), T());
let RACHA_T = 0, CELEB = [], CELEB_ON = false;
function rachaSoon() { clearTimeout(RACHA_T); RACHA_T = setTimeout(rachaRun, 120); }
function rachaRun() { if (!S.loaded || !S.app) return; const hoy = T(), ay = L.ymd(L.addDays(today(), -1)); const nuevo = !S.app.racha;
  const before = JSON.stringify(S.app.racha || null); const { r, ev, v } = L.racha.sync(S.app.racha, rachaActivos(), hoy);
  const meds = L.racha.medals(r, rachaCtx(), hoy); const q = [];
  if (nuevo) { r.visto.dia = v.hoy ? hoy : ''; if (v.count > 0 || meds.length) q.push({ k: 'intro', v, meds }); }
  else {
    const ult = r.rotas[r.rotas.length - 1];
    if (ult && ult.fin >= L.ymd(L.addDays(today(), -2)) && r.visto.rota !== ult.fin) { r.visto.rota = ult.fin; q.push({ k: 'rota', v: Object.assign({}, v, { rota: ult }) }); }
    if (r.dias[ay] === 'f' && r.visto.hielo !== ay) { r.visto.hielo = ay; q.push({ k: 'hielo', v }); }
    if (v.hoy && r.visto.dia !== hoy) { r.visto.dia = hoy; q.push({ k: 'dia', v }); }
    if (ev.prot) q.push({ k: 'prot', v });
    for (const m of meds.slice(0, 3)) q.push({ k: 'medalla', m, v });
  }
  if (JSON.stringify(r) !== before) { S.app.racha = r; saveApp(); }
  rachaBadge(v); if (q.length) { CELEB = CELEB.concat(q); celebraNext(); }
  const chip = $('#rachaChip'); if (chip) chip.outerHTML = rachaChip(); }
function rachaBadge(v) { try { if (!('setAppBadge' in navigator)) return; if (v.count > 0 && v.estado !== 'rota') navigator.setAppBadge(v.count).catch(() => {}); else navigator.clearAppBadge().catch(() => {}); } catch (e) {} }
let FLAME_N = 0;
function flame(estado, size) { const id = 'fg' + (++FLAME_N); const col = { encendida: ['#ff4d1a', '#ffb627', '#fff1a8'], pendiente: ['#6d717c', '#9aa0ab', '#d7dae0'], congelada: ['#2f8fe8', '#7fd3ff', '#e8f8ff'], rota: ['#5a5e67', '#7c818b', '#a7abb3'], nueva: ['#5a5e67', '#7c818b', '#a7abb3'] }[estado] || ['#6d717c', '#9aa0ab', '#d7dae0'];
  return '<svg class="flame f-' + estado + '" width="' + size + '" height="' + size + '" viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="' + id + '" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="' + col[0] + '"/><stop offset="1" stop-color="' + col[1] + '"/></linearGradient></defs>' +
    '<path fill="url(#' + id + ')" d="M12 1.6c.7 3.2 3.4 5 5 7.8 1.9 3.3 1.4 7.6-1.6 9.9-1 .8-2.2 1.2-3.4 1.3-1.3 0-2.5-.4-3.5-1.1-2.8-2-3.6-5.8-2-8.9.6-1.2 1.5-2.2 2.3-3.4.2 1.5.9 2.7 2 3.2-.5-3.4.2-6.3 1.2-8.8z"/>' +
    '<path fill="' + col[2] + '" opacity=".9" d="M12.3 11.3c.3 1.5 1.7 2.4 2.1 3.7.5 1.8-.6 3.6-2.5 3.8-1.8.2-3.4-1.2-3.3-3.1.1-1 .7-1.9 1.3-2.6.1.8.5 1.4 1.2 1.6-.2-1.3.3-2.5 1.2-3.4z"/>' +
    (estado === 'rota' ? '<path d="M13.5 5l-2.2 4.3 2.4 1.6-2.6 4.6" fill="none" stroke="#1b1d22" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>' : '') +
    (estado === 'congelada' ? '<path d="M12 9.5v6M9.4 11l5.2 3M14.6 11l-5.2 3" stroke="#fff" stroke-width="1.1" stroke-linecap="round"/>' : '') + '</svg>'; }
function rachaChip() { if (!S.app) return ''; const v = rachaVista(); const showN = v.count > 1 || (v.estado !== 'encendida' && v.count > 0);
  const lab = v.estado === 'encendida' ? 'Racha de ' + v.count + (v.count === 1 ? ' día' : ' días') : v.estado === 'pendiente' ? 'Racha de ' + v.count + ' días: anota algo hoy' : v.estado === 'congelada' ? 'Racha congelada' : v.estado === 'rota' ? 'Racha rota' : 'Empieza tu racha';
  return '<button class="racha-chip r-' + v.estado + '" id="rachaChip" data-a="rachaSheet" aria-label="' + esc(lab) + '">' + flame(v.estado, 26) + (showN ? '<b>' + v.count + '</b>' : '') + '</button>'; }
const DSEM = ['D', 'L', 'M', 'M', 'J', 'V', 'S'];
function semanaHtml(v) { return '<div class="rsem">' + v.semana.map(x => '<span class="rd r-' + x.v + '"><i>' + (x.v === 'on' ? flame('encendida', 18) : x.v === 'hielo' ? '❄️' : x.v === 'off' ? '✕' : '') + '</i><small>' + DSEM[L.fromYmd(x.d).getDay()] + '</small></span>').join('') + '</div>'; }
function rachaTitulo(v) { return v.estado === 'encendida' ? (v.count === 1 ? '¡Racha encendida!' : '¡' + v.count + ' días seguidos!') : v.estado === 'pendiente' ? 'Tu racha de ' + v.count + (v.count === 1 ? ' día' : ' días') + ' te espera' : v.estado === 'congelada' ? 'Tu racha de ' + v.count + ' días está congelada' : v.estado === 'rota' ? 'Se rompió tu racha de ' + (v.rota ? v.rota.len : 0) + ' días' : 'Empieza tu racha hoy'; }
function rachaSub(v) { return v.estado === 'encendida' ? (v.count === 1 ? 'Vuelve mañana para el día 2.' : 'Hoy ya cumpliste. Vuelve mañana para el día ' + (v.count + 1) + '.') : v.estado === 'pendiente' ? 'Anota cualquier cosa hoy: un gasto, un recordatorio, un hábito. A medianoche se apaga.' : v.estado === 'congelada' ? 'Ayer un protector ❄️ la salvó. Anota algo hoy para encenderla otra vez.' : v.estado === 'rota' ? 'Todo récord empieza con un día. ¡Hoy empiezas otra!' : 'Anota un gasto, un recordatorio o un hábito y se enciende el fuego.'; }
function rachaSheet() { const r = L.racha.norm(S.app.racha), v = L.racha.view(r, T());
  const med = L.racha.MED.map(m => { const on = !!r.med[m.id]; return '<div class="medal' + (on ? ' on' : '') + '" title="' + esc(m.d) + '"><span class="me">' + (on ? m.e : '🔒') + '</span><b>' + esc(m.t) + '</b><small>' + esc(on ? 'Ganada el ' + L.shortDate(r.med[m.id]) : m.d) + '</small></div>'; }).join('');
  const nOn = L.racha.MED.filter(m => r.med[m.id]).length;
  openSheet(sheetHead('Tu racha', 'Días seguidos usando Daily App') +
    '<div class="rhero r-' + v.estado + '">' + flame(v.estado, 96) + (v.count > 1 || (v.count > 0 && v.estado !== 'encendida') ? '<div class="rnum">' + v.count + '</div>' : '') + '<h3>' + esc(rachaTitulo(v)) + '</h3><p class="sub">' + esc(rachaSub(v)) + '</p></div>' +
    semanaHtml(v) +
    '<div class="grid2" style="margin-top:12px"><div class="g card"><div class="lbl">Récord</div><div class="num">' + v.record + (v.record === 1 ? ' día' : ' días') + '</div></div><div class="g card"><div class="lbl">Protectores</div><div class="num">' + ('❄️'.repeat(v.prot) || '—') + '</div><div class="sub">' + v.prot + ' de ' + v.protMax + '</div></div></div>' +
    (v.sig ? '<div class="g card ambar tint" style="margin-top:12px;display:flex;align-items:center;gap:12px"><span style="font-size:30px">' + v.sig.e + '</span><span><b>Próxima medalla: ' + esc(v.sig.t) + '</b><span class="sub" style="display:block">Te ' + (v.sig.faltan === 1 ? 'falta 1 día' : 'faltan ' + v.sig.faltan + ' días') + '</span></span></div>' : '') +
    '<details class="g card" style="margin-top:12px"><summary><b>¿Cómo funciona?</b></summary><ul class="sub" style="margin:8px 0 0;padding-left:20px;line-height:1.55"><li>Cada día que anotas o haces algo en Daily App (también por Siri) tu fuego suma 1.</li><li>Si el día se acaba sin usarla, el fuego se apaga: si tienes un <b>protector ❄️</b>, tu racha se congela y sigue viva; si no, se rompe.</li><li>Cada 7 días seguidos ganas un protector (máximo ' + v.protMax + ').</li><li>El número de tu racha aparece en el ícono de la app cuando el celular lo permite.</li></ul></details>' +
    '<h2>Medallas <span class="sub">' + nOn + ' de ' + L.racha.MED.length + '</span></h2><div class="medals">' + med + '</div>' +
    '<button class="btn pri" style="width:100%;margin-top:16px" data-a="closeSheet">Listo</button>'); }
// Celebraciones (una a la vez)
function confetti() { if (matchMedia('(prefers-reduced-motion: reduce)').matches) return ''; const cs = ['#ff5a1f', '#ffc02e', '#5fe3b0', '#6fb6ff', '#c79bff', '#ff7aa2']; let h = '<div class="confetti" aria-hidden="true">';
  for (let i = 0; i < 36; i++) h += '<i style="left:' + Math.round(Math.random() * 100) + '%;background:' + cs[i % cs.length] + ';animation-delay:' + (Math.random() * 0.6).toFixed(2) + 's;animation-duration:' + (1.6 + Math.random() * 1.2).toFixed(2) + 's;transform:rotate(' + Math.round(Math.random() * 360) + 'deg)"></i>';
  return h + '</div>'; }
function celebraNext() { if (CELEB_ON || !CELEB.length || route() === 'gota') return; const c = CELEB.shift(); CELEB_ON = true; let el = $('#celebra');
  if (!el) { el = document.createElement('div'); el.id = 'celebra'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); document.body.appendChild(el); }
  const v = c.v; let body = '', big = v.count >= 7 && v.count % 7 === 0;
  if (c.k === 'dia' || c.k === 'intro') { big = big || c.k === 'intro';
    body = '<div class="cflame">' + flame('encendida', 120) + (v.count > 1 ? '<div class="cnum" data-to="' + v.count + '">' + (c.k === 'dia' ? v.count - 1 : v.count) + '</div>' : '') + '</div>' +
      '<h2>' + (c.k === 'intro' ? (v.count > 1 ? '¡Llevas ' + v.count + ' días seguidos!' : '¡Llegó la racha 🔥!') : v.count === 1 ? '¡Racha encendida!' : '¡Día ' + v.count + '!') + '</h2>' +
      '<p>' + (c.k === 'intro' ? 'Cada día que uses Daily App tu fuego crece. Si un día se te olvida, se apaga.' : v.count === 1 ? 'Vuelve mañana y empieza a contar.' : v.count % 7 === 0 ? '¡Semana completa! Ganaste un protector ❄️.' : ['¡Vas con toda, parce!', 'Así se hace. Mañana por el día ' + (v.count + 1) + '.', 'Tu yo del futuro te lo agradece.', 'Nadie te para. 💪', 'Constancia pura.'][v.count % 5]) + '</p>' + semanaHtml(v); }
  else if (c.k === 'medalla') { big = true; body = '<div class="cmedal">' + c.m.e + '</div><div class="eb">Nueva medalla</div><h2>' + esc(c.m.t) + '</h2><p>' + esc(c.m.d) + '</p>'; }
  else if (c.k === 'prot') { body = '<div class="cmedal">🧊</div><h2>¡Ganaste un protector!</h2><p>Si un día se te olvida usar la app, el protector congela tu racha para que no se rompa. Tienes ' + v.prot + ' de ' + v.protMax + '.</p>'; }
  else if (c.k === 'hielo') { body = '<div class="cflame">' + flame('congelada', 120) + '</div><h2>Tu protector salvó la racha</h2><p>Ayer no usaste Daily App, pero tu racha de ' + v.count + (v.count === 1 ? ' día' : ' días') + ' sigue viva. Te quedan ' + v.prot + ' protectores.</p>'; }
  else if (c.k === 'rota') { body = '<div class="cflame shake">' + flame('rota', 120) + '</div><h2>Se rompió tu racha de ' + (v.rota ? v.rota.len : 0) + ' días 💔</h2><p>Tu récord es ' + v.record + ' días. Anota algo hoy y empieza una nueva.</p>'; }
  el.className = 'on k-' + c.k; el.innerHTML = (big ? confetti() : '') + '<div class="cbox">' + body + '<button class="btn pri" style="width:100%;margin-top:18px" data-a="celebraOk">' + (c.k === 'rota' ? 'Empezar otra' : c.k === 'medalla' ? '¡Genial!' : 'Seguir') + '</button>' + (c.k === 'medalla' || c.k === 'intro' ? '<button class="btn tx sm" style="width:100%;margin-top:4px" data-a="celebraRacha">Ver mis medallas</button>' : '') + '</div>';
  const n = el.querySelector('.cnum'); if (n && +n.dataset.to !== +n.textContent) setTimeout(() => { n.textContent = n.dataset.to; n.classList.add('pop'); }, 650);
  if (navigator.vibrate) try { navigator.vibrate(big ? [30, 40, 30] : 20); } catch (e) {} }
function celebraClose() { const el = $('#celebra'); if (el) { el.className = ''; el.innerHTML = ''; } CELEB_ON = false; setTimeout(celebraNext, 250); }
/* ===== Que cada gasto quede con su «en qué» ===== */
const CAT_CHIPS = [['Comida', '🍔'], ['Transporte', '🛵'], ['Hogar', '🏠'], ['Servicios', '💡'], ['Gustos', '🎉'], ['Salud', '💊']];
const sinCat = () => S.movs.filter(m => m.tipo === 'Gasto' && (m.cat || 'Otros') === 'Otros' && !/^abono/i.test(m.concepto || '') && m.fecha >= L.ymd(L.addDays(today(), -60)));
function catChips(m) { return '<div class="pills" style="margin-top:6px">' + CAT_CHIPS.map(([c, e]) => '<button class="pill" data-a="catFix" data-id="' + esc(m.id) + '" data-v="' + c + '">' + e + ' ' + c + '</button>').join('') + '</div>'; }
function catAsk(m) { return '<div class="catq" data-catq="' + esc(m.id) + '" style="margin-top:10px;padding-top:10px;border-top:1px solid var(--line)"><b style="font-size:14px">¿En qué fue el gasto de ' + esc(L.money(m.valor)) + '?</b><span class="sub" style="display:block">Así sabes en qué se te va la plata.</span>' + catChips(m) + '</div>'; }
function clasifSheet() { const xs = sinCat().sort((a, z) => z.fecha.localeCompare(a.fecha)).slice(0, 30);
  openSheet(sheetHead('Gastos sin categoría', xs.length ? 'Toca en qué fue cada uno' : 'Todo clasificado') + '<div data-clasif="1"></div>' +
    (xs.length ? xs.map(m => '<div class="g card" style="margin-top:10px"><div class="top"><b>' + esc(L.money(m.valor)) + '</b><span class="sub">' + esc(L.shortDate(m.fecha)) + '</span></div>' + (L.norm(m.concepto || '') !== 'otros' ? '<span class="sub">' + esc(m.concepto) + '</span>' : '') + catChips(m) + '</div>').join('')
      : '<p class="sub" style="margin-top:14px">¡Listo! Todos tus gastos tienen su categoría.</p>') +
    '<button class="btn pri" style="width:100%;margin-top:16px" data-a="closeSheet">Listo</button>'); }
function ingresoAsk(m) { const q = /quincena/i.test(m.concepto || '');
  return '<div class="ingq" style="margin-top:10px;padding-top:10px;border-top:1px solid var(--line)"><b style="font-size:14px">¿Esto te entra cada mes?</b><span class="sub" style="display:block">Con tu ingreso del mes te digo cuánto puedes gastar cada semana.</span><div class="pills" style="margin-top:6px">' +
    (q ? '<button class="pill" data-a="ingresoSi" data-v="' + (m.valor * 2) + '">Es quincena: ' + esc(L.money(m.valor * 2)) + ' al mes</button>' : '<button class="pill" data-a="ingresoSi" data-v="' + m.valor + '">Sí, cada mes</button>') +
    '<button class="pill" data-a="ingresoSheet">Es otro valor</button><button class="pill" data-a="ingresoNo">No</button></div></div>'; }
function ingresoSheet() { openSheet(sheetHead('Tu ingreso del mes', 'Lo que te entra normalmente') +
  '<form data-form="ingreso" style="margin-top:14px"><label class="f">¿Cuánto te entra al mes?<input name="v" required autocomplete="off" inputmode="text" placeholder="Ej.: 2 millones, 1.800.000, 2 palos" value="' + (+S.app.ingresoMensual ? esc(String(S.app.ingresoMensual)) : '') + '"></label>' +
  '<p class="sub" style="margin:8px 2px 0">Con esto la app reparte tu plata: lo fijo, lo libre de cada semana y el ahorro. Puedes cambiarlo cuando quieras en Ajustes.</p>' +
  '<button class="btn pri" style="width:100%;margin-top:14px">Guardar</button></form><button class="btn tx" style="width:100%;margin-top:6px" data-a="ingresoNo">Ahora no</button>'); }
const parseIngreso = t => { const n = num(t); if (n >= 1000) return n; try { const x = L.parse('me pagaron ' + t, today())[0]; return x && x.valor ? +x.valor : 0; } catch (e) { return 0; } };
/* ===== Pareja ===== */
const parejaLink = c => location.origin + '/?pareja=' + encodeURIComponent(c);
const parejaMsg = c => '¡Hola! Únete a mi Daily App como pareja para tener nuestros planes, cuentas y gastos de los dos en un solo lugar 💞 Toca aquí: ' + parejaLink(c) + ' (código: ' + c + ')';
function parejaSheet() { const C = coupleNow(); if (!C) { toast('Entra con tu cuenta para conectar a tu pareja.'); return; }
  if (C.partner_id) { location.hash = 'nosotros'; return; }
  openSheet(sheetHead('Conecta a tu pareja', 'Planes, cuentas y gastos de los dos') +
    '<div class="g card lila tint" style="margin-top:14px"><p style="margin:0 0 10px;font-size:15px">Cuando tu pareja se una van a ver juntos los <b>planes</b>, las <b>cuentas a medias</b>, la <b>meta</b> y los gastos que marquen <b>«de los dos»</b>. Lo demás sigue siendo de cada uno.</p>' +
    '<a class="btn pri" style="width:100%" href="https://wa.me/?text=' + encodeURIComponent(parejaMsg(C.code)) + '" target="_blank" rel="noopener">Invitar por WhatsApp</a>' +
    '<button class="btn gl" style="width:100%;margin-top:8px" data-a="shareCode">Compartir de otra forma</button>' +
    '<p class="sub" style="margin:10px 0 0">Tu código: <b style="letter-spacing:2px">' + esc(C.code) + '</b></p></div>' +
    '<div class="g card" style="margin-top:12px"><b>¿Tu pareja ya te mandó su código?</b><form data-form="joinCode" style="display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px;margin-top:10px"><input name="code" required maxlength="8" autocapitalize="characters" autocomplete="off" placeholder="Código" aria-label="Código de tu pareja"><button class="btn gl sm">Unirme</button></form><p class="sub" id="joinMsg" role="alert" style="margin:6px 0 0"></p></div>' +
    '<button class="btn tx" style="width:100%;margin-top:10px" data-a="parejaNo">Ahora no</button>'); }
function parejaInvite(code) { const C = coupleNow(); if (!C || C.partner_id || C.code === code) { try { localStorage.removeItem('da-pareja'); } catch (e) {} return; }
  openSheet(sheetHead('Te invitaron como pareja', 'Código ' + code) + '<p style="margin:14px 2px 0;font-size:15px">Al unirte verán juntos los planes, las cuentas a medias, la meta y los gastos «de los dos». Tus demás datos siguen siendo solo tuyos.</p>' +
    '<button class="btn pri" style="width:100%;margin-top:14px" data-a="parejaJoin" data-v="' + esc(code) + '">Unirme</button><p class="sub" id="joinMsg" role="alert" style="margin:6px 0 0"></p><button class="btn tx" style="width:100%;margin-top:6px" data-a="parejaJoinNo">Ahora no</button>'); }
{ const m = location.search.match(/[?&]pareja=([A-Za-z0-9]{4,8})/); if (m) { lsSet('da-pareja', m[1].toUpperCase()); try { history.replaceState(null, '', location.pathname + location.hash); } catch (e) {} } }
function savedPop(made, notes, undo) { const lines = savedLines(made); const el = $('#savedPop'); if (!el) return;
  const extra = notes.filter(z => z !== 'saldada');
  el.innerHTML = '<div class="top" style="align-items:center"><b style="font-size:15px">' + (notes.includes('saldada') ? '¡Deuda saldada!' : lines.length > 1 ? lines.length + ' cosas guardadas' : 'Guardado') + '</b><span class="sub" style="font-size:12px">¿No era? Toca Cancelar</span></div>' +
    lines.slice(0, 3).map(l => '<button class="srow" data-a="' + (l.k ? 'edit' : 'savedClose') + '" data-v="' + l.k + '" data-id="' + esc(l.id) + '"><span class="mini ' + l.c + '">' + ic(l.i) + '</span><span style="flex:1;min-width:0;text-align:left"><b>' + esc(l.t) + '</b><span class="sub">' + esc(l.s) + '</span></span>' + (l.k ? '<span class="sub">Editar</span>' : '') + '</button>').join('') +
    (lines.length > 3 ? '<p class="sub" style="margin:4px 0 0">y ' + (lines.length - 3) + ' más</p>' : '') + (extra.length ? '<p class="sub" style="margin:4px 0 0;color:var(--ambar-t)">No se guardó: ' + esc(extra[0]) + '</p>' : '') +
    '<div style="display:flex;gap:8px;margin-top:8px"><button class="btn gl sm" style="flex:1" data-a="savedUndo">' + ic('x') + 'Cancelar</button><button class="btn pri sm" style="flex:1" data-a="savedClose">Listo</button></div>';
  const movs = made.movs || [];
  const otro = movs.filter(m => m.tipo === 'Gasto' && (m.cat || 'Otros') === 'Otros' && !/^abono/i.test(m.concepto || '')).slice(0, 2);
  const ing = !(+S.app.ingresoMensual) && lsGet('da-ing-no') !== '1' ? movs.find(m => m.tipo === 'Ingreso' && +m.valor >= 100000) : null;
  const pl = L.plata(S.app, S.movs);
  if (pl && (movs.some(m => m.tipo !== 'Ahorro') || made.saldoSet) && !(made.saldoSet && !movs.length)) el.lastElementChild.insertAdjacentHTML('beforebegin', '<p class="sub" style="margin:6px 2px 2px">💰 Tu plata ahora: <b style="color:var(--ink)">' + esc(L.money(pl.total)) + '</b></p>');
  const plAsk = !pl && !made.saldoSet && movs.some(m => m.tipo === 'Ingreso') && lsGet('da-sal-no') !== '1' ? '<button class="srow nudge" data-a="saldoSheet"><span class="mini menta">' + ic('plata') + '</span><span style="flex:1;min-width:0;text-align:left"><b>¿Cuánta plata tienes en total?</b><span class="sub">Dímelo una vez y la llevo al día con cada gasto e ingreso.</span></span><span class="btn pri sm" aria-hidden="true">Decir</span></button>' : '';
  const asks = otro.map(catAsk).join('') + (ing ? ingresoAsk(ing) : '') + plAsk;
  if (asks) el.insertAdjacentHTML('beforeend', asks);
  const nudge = asks ? '' : nudgeRow(); if (nudge) el.insertAdjacentHTML('beforeend', nudge);
  S.savedUndo = undo; el.hidden = false; el.classList.add('on'); clearTimeout(SAVED_T); SAVED_T = setTimeout(savedHide, asks ? 25000 : nudge ? 14000 : 8000); }
// Empujón para activar avisos: después de guardar algo, máximo una vez cada 3 días, solo si este celular aún no los tiene.
function nudgeRow() { const st = pushState(); if (st !== 'off' && st !== 'ios-install') return '';
  let last = 0; try { last = +localStorage.getItem('da-nudge') || 0; } catch (e) {} if (Date.now() - last < 3 * 864e5) return '';
  try { localStorage.setItem('da-nudge', String(Date.now())); } catch (e) {}
  return st === 'off' ? '<button class="srow nudge" data-a="pushNudge"><span class="mini ambar">' + ic('bell') + '</span><span style="flex:1;min-width:0;text-align:left"><b>¿Te aviso cada mañana con tu día?</b><span class="sub">Pagos, recordatorios y cuánto te queda. Sin spam.</span></span><span class="btn pri sm" aria-hidden="true">Activar</span></button>'
    : '<button class="srow nudge" data-a="installSheet"><span class="mini ambar">' + ic('bell') + '</span><span style="flex:1;min-width:0;text-align:left"><b>¿Quieres que el iPhone te avise?</b><span class="sub">Agrega Daily App a tu pantalla de inicio.</span></span><span class="btn pri sm" aria-hidden="true">Cómo</span></button>'; }
function savedHide() { const el = $('#savedPop'); if (el) { el.classList.remove('on'); el.hidden = true; } S.savedUndo = null; }

/* ================= Preguntas y búsqueda ================= */
const RX_Q = /^(cuanto|cuanta|cuantos|cuantas|cuando|que tengo|que hay|que debo|que pagos|a quien|quien me|quien le|busca|buscar|busco|donde|muestrame|mostrar|ensename|como voy|como van|en que)\b/;
const isQuestion = v => /^\s*¿|\?\s*$/.test(v) || RX_Q.test(L.norm(v).trim());
function periodOf(n) { const d = today(), t = T();
  if (/\bhoy\b/.test(n)) return { a: t, b: t, n: 'hoy' };
  if (/\bayer\b/.test(n)) { const y = L.ymd(L.addDays(d, -1)); return { a: y, b: y, n: 'ayer' }; }
  if (/semana pasada/.test(n)) { const w = L.weekStart(L.addDays(d, -7)); return { a: L.ymd(w), b: L.ymd(L.addDays(w, 6)), n: 'la semana pasada' }; }
  if (/semana/.test(n)) { const w = L.weekStart(d); return { a: L.ymd(w), b: t, n: 'esta semana' }; }
  if (/mes pasado/.test(n)) { const m = L.prevMonth(L.monthOf(t)); return { a: m + '-01', b: m + '-31', n: 'el mes pasado' }; }
  if (/\b(ano|año)\b/.test(n)) return { a: t.slice(0, 4) + '-01-01', b: t, n: 'este año' };
  return { a: L.monthOf(t) + '-01', b: t, n: 'este mes' }; }
function askAnswer(v) { const n = L.norm(v).replace(/[¿?]/g, ' ').replace(/\s+/g, ' ').trim(); const P = periodOf(n);
  const card = (big, label, c) => '<div class="g card ' + c + ' tint" style="margin-top:14px"><div class="lbl">' + esc(label) + '</div><div class="num" style="font-size:32px;margin-top:4px">' + esc(big) + '</div></div>';
  const list = (rows, empty) => rows.length ? '<div class="g card" style="margin-top:10px">' + rows.slice(0, 8).map(r => '<div class="row"><button class="rowb" data-a="edit" data-v="' + r.kind + '" data-id="' + esc(r.id) + '"><span style="font-weight:700;display:block">' + esc(r.t) + '</span><span class="sub">' + esc(r.s) + '</span></button>' + (r.v ? '<span class="amt">' + esc(r.v) + '</span>' : '') + '</div>').join('') + (rows.length > 8 ? '<p class="sub">y ' + (rows.length - 8) + ' más</p>' : '') + '</div>' : '<p class="sub" style="margin:12px 4px">' + esc(empty) + '</p>';
  const mrow = m => ({ kind: 'mov', id: m.id, t: m.concepto || m.cat, s: m.cat + ' · ' + L.shortDate(m.fecha), v: L.money(m.valor) });
  const inP = m => m.fecha >= P.a && m.fecha <= P.b;
  const catHit = CATS.find(c => n.includes(L.norm(c))) || (/\b(almuerzo|comida|mercado|restaurante|domicilio|tinto)\b/.test(n) ? 'Comida' : /\b(uber|taxi|bus|gasolina|transporte|metro|moto)\b/.test(n) ? 'Transporte' : '');
  const word = (n.match(/\ben (?!que\b|el mes|la semana|este|esta|total)([a-zñ]{3,})/) || [])[1];
  // Plata
  const kindM = /(gaste|gastado|gasto|gastos|he gastado|llevo gastado|se me fue|pague|pagado)/.test(n) && !/debo|deben|por pagar|que pagos|cuando pago|tengo que pagar/.test(n) ? 'Gasto' : /(entro|entraron|gane|ganado|recibi|ingres|me pagaron)/.test(n) ? 'Ingreso' : /(ahorr)/.test(n) ? 'Ahorro' : '';
  if (kindM) { let ms = S.movs.filter(m => m.tipo === kindM && inP(m)); let lab = '';
    if (catHit) { ms = ms.filter(m => m.cat === catHit); lab = ' en ' + catHit; } else if (word && kindM === 'Gasto') { const w2 = L.norm(word); const f = ms.filter(m => L.norm(m.concepto || '').includes(w2)); if (f.length) { ms = f; lab = ' en ' + word; } }
    const tot = ms.reduce((a, m) => a + (+m.valor || 0), 0); const by = {}; for (const m of ms) by[m.cat] = (by[m.cat] || 0) + (+m.valor || 0);
    const tops = Object.entries(by).sort((a, z) => z[1] - a[1]).slice(0, 4);
    return { title: (kindM === 'Gasto' ? 'Gastaste' : kindM === 'Ingreso' ? 'Te entró' : 'Ahorraste') + lab, html: card(L.money(tot), (kindM === 'Gasto' ? 'Gastado' : kindM === 'Ingreso' ? 'Entró' : 'Ahorrado') + lab + ' · ' + P.n + ' · ' + ms.length + (ms.length === 1 ? ' registro' : ' registros'), kindM === 'Gasto' ? 'coral' : kindM === 'Ingreso' ? 'menta' : 'cielo') +
      (tops.length > 1 && !lab ? '<div class="g card" style="margin-top:10px">' + tops.map(([c, v]) => '<div class="row" style="min-height:40px"><span>' + esc(c) + '</span><span class="amt">' + esc(L.money(v)) + '</span></div>').join('') + '</div>' : '') + list(ms.map(mrow), 'No hay registros ' + P.n + '.') }; }
  if (/(cuanto debo|a quien le debo|que debo|mis deudas|deudas)/.test(n) || /me deben|quien me debe/.test(n)) { const meD = /me deben|quien me debe/.test(n); const ds = (S.app.deudas || []).filter(d => saldoDeuda(d) > 0 && (meD ? d.dir === 'meDeben' : d.dir === 'debo'));
    const tot = ds.reduce((a, d) => a + saldoDeuda(d), 0); return { title: meD ? 'Te deben' : 'Debes', html: card(L.money(tot), (meD ? 'Te deben' : 'Debes') + ' en total', meD ? 'menta' : 'coral') + list(ds.map(d => ({ kind: 'deuda', id: d.id, t: d.quien, s: 'Faltan ' + L.money(saldoDeuda(d)) + (d.fecha ? ' · ' + dueTxt(d.fecha).toLowerCase() : ''), v: '' })), meD ? 'Nadie te debe.' : 'No debes nada. ¡Bien!') }; }
  if (/(por pagar|que pagos|que tengo que pagar|cuando pago|cuando vence|cuando se paga|pagos)/.test(n)) { let pp = porPagar(); const w = (n.match(/(?:pago|vence|paga|pagar)\s+(?:el |la |los |las )?([a-zñ]{3,})/) || [])[1];
    if (w && /cuando/.test(n)) { const f = pp.filter(p => L.norm(p.nombre).includes(w)); if (f.length) pp = f; }
    const tot = pp.reduce((a, p) => a + p.valor, 0); return { title: 'Por pagar', html: card(pp.length ? dueTxt(pp[0].fecha) + ': ' + pp[0].nombre : 'Nada pendiente', pp.length ? 'Lo próximo' + (tot ? ' · total ' + L.money(tot) : '') : 'Por pagar', 'ambar') + list(pp.map(p => ({ kind: p.k, id: p.id, t: p.nombre, s: dueTxt(p.fecha) + ' · ' + L.shortDate(p.fecha), v: p.valor ? L.money(p.valor) : '' })), 'No tienes pagos pendientes.') }; }
  if (/(cuanta plata tengo|cuanto tengo|cuanta plata me queda en total|cuanto dinero tengo|cual es mi saldo|mi saldo|cuanta plata hay|cuanto hay en)/.test(n)) { const pl = L.plata(S.app, S.movs);
    return { title: 'Tu plata', html: pl ? card(L.money(pl.total), 'Tienes hoy · +' + L.money(pl.ing) + ' entró y −' + L.money(pl.gas) + ' gastado desde el ' + L.shortDate(L.ymd(new Date(pl.at))), pl.total < 0 ? 'coral' : 'menta') + '<button class="btn gl" style="width:100%;margin-top:10px" data-a="saldoSheet">Corregir</button>' : '<p style="margin:14px 2px 0">Aún no sé cuánta plata tienes. Dime, por ejemplo, «tengo 500 mil» o «tengo 200 mil en Nequi», y desde ahí la llevo al día.</p><button class="btn pri" style="width:100%;margin-top:12px" data-a="saldoSheet">Decirle cuánto tengo</button>' }; }
  if (/(me queda|disponible|cuanto puedo gastar|como voy)/.test(n)) { const b = L.budget(S.app, S.movs, today()); return { title: 'Cómo vas', html: card(b.semanal ? L.money(b.dispSemana) : L.money(b.hoy), b.semanal ? 'Te queda libre esta semana' : 'Gastado hoy', b.semanal && b.dispSemana < 0 ? 'coral' : 'menta') + '<a class="btn gl" style="width:100%;margin-top:10px" href="#plata" data-a="goHash" data-v="plata">Ver Plata</a>' }; }
  // Agenda
  if (/(que tengo|que hay|mi agenda|pendientes|que me toca|planes)/.test(n)) { const d = today(); let a = T(), b = T(), nm = 'hoy';
    if (/manana/.test(n)) { a = b = L.ymd(L.addDays(d, 1)); nm = 'mañana'; } else if (/semana/.test(n)) { b = L.ymd(L.addDays(d, 7)); nm = 'estos 7 días'; }
    const rows = [];
    for (const k of S.app.tasks) if (!k.hecho && k.fecha && k.fecha >= a && k.fecha <= b) rows.push({ kind: 'task', id: k.id, t: k.texto, s: 'Tarea · ' + L.shortDate(k.fecha) + (k.hora ? ' · ' + k.hora : ''), v: '', o: k.fecha + (k.hora || '') });
    for (const r of S.rems || []) { const f = L.ymd(new Date(r.at)); if (!r.hecho && f >= a && f <= b) rows.push({ kind: 'rem', id: r.id, t: '⏰ ' + r.texto, s: cap(fmtAt(r.at)), v: '', o: f + hm(new Date(r.at)) }); }
    for (const p of porPagar()) if (p.fecha >= a && p.fecha <= b) rows.push({ kind: p.k, id: p.id, t: '💸 ' + p.nombre, s: 'Pago · ' + L.shortDate(p.fecha), v: p.valor ? L.money(p.valor) : '', o: p.fecha });
    for (const x of S.shared) if (x.kind === 'plan' && !x.hecho && x.fecha && x.fecha >= a && x.fecha <= b) rows.push({ kind: 'plan', id: x.id, t: '💜 ' + x.texto, s: 'Plan · ' + L.shortDate(x.fecha), v: '', o: x.fecha });
    rows.sort((x, z) => x.o.localeCompare(z.o));
    return { title: 'Lo que tienes ' + nm, html: card(rows.length ? rows.length + (rows.length === 1 ? ' cosa' : ' cosas') : 'Libre', 'Para ' + nm, 'cielo') + list(rows, 'Nada agendado para ' + nm + '.') }; }
  // Búsqueda general
  const q = n.replace(RX_Q, '').replace(/\b(el|la|los|las|de|del|mi|mis|a|un|una|que|por|para)\b/g, ' ').trim();
  const words = q.split(/\s+/).filter(w => w.length > 2); if (!words.length) return null;
  const hits = dataRows().filter(r => { const h = L.norm((r.t || '') + ' ' + (r.s || '')); return words.every(w => h.includes(w)); });
  return { title: 'Buscar «' + q + '»', html: card(hits.length ? hits.length + (hits.length === 1 ? ' resultado' : ' resultados') : 'Sin resultados', 'Busqué en todo lo tuyo', 'lila') + list(hits.map(r => ({ kind: r.kind, id: r.id, t: r.t, s: r.s + (r.d ? ' · ' + L.shortDate(r.d) : ''), v: r.v })), 'Prueba con otra palabra.') }; }
function askSheet(v) { const a = askAnswer(v); if (!a) return false;
  openSheet(sheetHead(a.title, '«' + v.replace(/^\s*¿|\?\s*$/g, '') + '»') + a.html + '<p class="sub" style="margin:14px 4px 0">Toca un registro para verlo o editarlo. También puedes preguntar: «¿cuánto gasté en comida esta semana?», «¿qué tengo mañana?», «¿cuánto debo?», «busca arriendo».</p>'); return true; }

/* ================= Personalizar y avisos ================= */
function homeSheet() { const h = S.app.home, sw = (k, label, on) => '<label class="chk"><input type="checkbox" data-f="homeOpt" data-k="' + k + '"' + (on ? ' checked' : '') + '>' + label + '</label>';
  const cols = [['menta', 'Menta'], ['cielo', 'Cielo'], ['lila', 'Lila'], ['coral', 'Coral'], ['ambar', 'Ámbar']];
  openSheet(sheetHead('Personalizar inicio', 'Deja solo lo que te sirve') +
    '<div class="g card" style="margin-top:14px">' + sw('msg', 'Proverbio del día (burbujita y avisos)', S.app.msg.on) + sw('hoy', 'Ideas de «Hoy» en Avisos', h.hoy !== false) + sw('rec', 'Recordatorios en Avisos', h.rec !== false) + sw('estrellas', 'Estrellitas suaves', h.estrellas !== false) + sw('atajos', 'Botones de abajo (Personalizar y Espacio)', h.atajos !== false) + sw('compacto', 'Modo compacto (cabe más en la pantalla)', !!h.compacto) + sw('rapido', 'Guardar al instante cuando entiendo bien (puedes deshacer)', S.app.prefs.rapido !== false) + '</div>' +
    '<h2>Color principal</h2><div class="pills temas5" role="group" aria-label="Color principal">' + cols.map(([k, n]) => '<button class="pill" data-a="setAccent" data-v="' + k + '" aria-pressed="' + ((h.color || 'menta') === k) + '"><span class="swatch" style="background:rgb(var(--' + k + '))"></span>' + n + '</button>').join('') + '</div>' +
    '<h2>Tus espacios</h2><div class="g card"><p class="sub" style="margin:0 0 10px">Agrega, quita u ordena los cuadros del inicio.</p><button class="btn gl" style="width:100%" data-a="openSettings">Mis espacios y tema</button></div>' +
    '<button class="btn pri" style="width:100%;margin-top:16px" data-a="closeSheet">Listo</button>'); }
/* ================= Siri, widgets y calendario (sin abrir la app) ================= */
// La llave se crea en el servidor (solo se guarda su huella); el texto se queda en este celular para poder copiarlo.
const LLAVE_LS = 'da-llave';
function llave() { try { const j = JSON.parse(localStorage.getItem(LLAVE_LS) || 'null'); return j && j.uid === S.uid && (j.key || j.cal) ? j : null; } catch (e) { return null; } }
const apiUrl = (p, k) => location.origin + '/api/' + p + '?k=' + k;
async function newLlave() { const r = await window.SD_CLOUD.makeKey(); const j = { uid: S.uid, key: r.key, cal: r.cal, at: Date.now() }; try { localStorage.setItem(LLAVE_LS, JSON.stringify(j)); } catch (e) {} return j; }
let WIDGET_TPL = '';
const widgetCode = k => WIDGET_TPL ? WIDGET_TPL.split('__LLAVE__').join(k.cal).split('__ORIGEN__').join(location.origin) : '';
async function siriSheet() {
  if (!WIDGET_TPL && typeof fetch === 'function') fetch('/widget/scriptable.js', { cache: 'no-store' }).then(r => r.ok ? r.text() : '').then(t => { WIDGET_TPL = t; }).catch(() => {});
  if (S.mode !== 'db' || !window.SD_CLOUD) { toast('Entra con tu cuenta para usar Siri y el calendario.'); return; }
  const k = llave(); let otra = false;
  if (!k) { try { otra = !!(await window.SD_CLOUD.keyInfo()); } catch (e) {} }
  const step = (t) => '<li style="margin-bottom:6px">' + t + '</li>';
  const copyB = (v, label) => '<span style="display:block;margin-top:6px"><button class="btn gl sm" data-a="siriCopy" data-v="' + v + '">' + ic('doc') + label + '</button></span>';
  const head = sheetHead('Siri, widgets y calendario', 'Usa Daily App sin abrirla');
  if (!k) { openSheet(head + '<div class="g card cielo tint" style="margin-top:14px"><b style="font-size:17px;display:block">Anota y consulta desde fuera de la app</b>' +
    '<ul class="sub" style="margin:8px 0 0;padding-left:20px;line-height:1.6"><li>«Oye Siri, apunta esto» → «gasté 20 mil en almuerzo»</li><li>«Oye Siri, mi día» → te lee pagos, recordatorios y tareas</li><li>Un botón en tu pantalla de inicio (widget)</li><li>Tus pagos y recordatorios en el calendario del celular</li></ul>' +
    '<p class="sub" style="margin:10px 0 0">Para eso creas una <b>llave personal</b>: un código que deja a Siri y al calendario entrar solo a tu Daily App.' + (otra ? ' Ya tienes una llave creada en otro celular: si creas una aquí, la anterior deja de servir y toca cambiarla en esos atajos.' : '') + '</p>' +
    (otra ? '<button class="btn pri" style="width:100%;margin-top:12px" data-a="siriCal">Activar widget y calendario aquí</button><p class="sub" style="margin:8px 0 0">Tu atajo de Siri sigue funcionando igual.</p>' +
      '<button class="btn tx sm" style="width:100%;margin-top:8px" data-a="siriKey">Crear llave completa nueva (toca cambiarla en tus atajos)</button>'
      : '<button class="btn pri" style="width:100%;margin-top:12px" data-a="siriKey">Crear mi llave</button>') + '</div>'); return; }
  const mask = k.key ? k.key.slice(0, 6) + '…' + k.key.slice(-4) : '';
  openSheet(head +
    (k.key ? (
    '<div class="g card cielo tint" style="margin-top:14px"><b style="font-size:17px;display:block">iPhone: Siri y widget</b>' +
    '<p class="sub" style="margin:6px 0 10px">Se arma una sola vez en la app <b>Atajos</b> (ya viene en el iPhone). Luego dices <b>«Oye Siri, apunta esto»</b>, Siri te pregunta «¿Qué anoto?» y le respondes hablando.</p>' +
    '<details open><summary><b>1. Atajo «Apunta esto»</b></summary><ol class="sub" style="margin:8px 0 0;padding-left:20px;line-height:1.5">' +
    step('Abre <b>Atajos</b> y toca <b>+</b>.') +
    step('Busca y agrega <b>Solicitar entrada</b> <i>(Ask for Input)</i>. Toca <b>Solicitar</b> <i>(Prompt)</i> y escribe: <b>¿Qué anoto?</b>') +
    step('Busca y agrega <b>Obtener contenido de URL</b> <i>(Get Contents of URL)</i>. Toca la palabra azul <b>URL</b> y pega tu enlace (si ahí aparece «Entrada proporcionada» o «Provided Input», bórrala primero):' + copyB('anotar', 'Copiar enlace')) +
    step('Toca la flechita <b>›</b> de esa acción: <b>Método</b> <i>(Method)</i> → POST · <b>Cuerpo de la solicitud</b> <i>(Request Body)</i> → JSON · <b>Agregar nuevo campo</b> <i>(Add new field)</i> → Texto <i>(Text)</i>. Clave <i>(Key)</i>: <b>texto</b>. Valor <i>(Value)</i>: toca el campo y elige <b>Entrada proporcionada</b> <i>(Provided Input)</i> arriba del teclado.') +
    step('Busca y agrega <b>Mostrar resultado</b> <i>(Show Result)</i>: así Siri te dice qué guardó.') +
    step('Arriba, ponle de nombre <b>Apunta esto</b> y toca <b>OK</b>.') +
    step('Tócalo una vez para probar y, si pregunta, toca <b>Permitir siempre</b>. Desde ahí: <b>«Oye Siri, apunta esto»</b>.') + '</ol></details>' +
    '<details style="margin-top:8px"><summary><b>2. Atajo «Mi día»</b></summary><ol class="sub" style="margin:8px 0 0;padding-left:20px;line-height:1.5">' +
    step('Nuevo atajo → agrega <b>Obtener contenido de URL</b> y pega tu enlace de resumen:' + copyB('hoy', 'Copiar enlace')) + step('Agrega <b>Mostrar resultado</b>.') + step('Ponle de nombre <b>Mi día</b>, tócalo una vez y luego di «Oye Siri, mi día».') + '</ol></details>' +
    '<details style="margin-top:8px"><summary><b>3. Ponlo en tu pantalla de inicio</b></summary><ul class="sub" style="margin:8px 0 0;padding-left:20px;line-height:1.5">' +
    step('<b>Widget:</b> mantén presionado el fondo de la pantalla de inicio → <b>Editar</b> → <b>Agregar widget</b> → <b>Atajos</b> → tamaño mediano.') +
    step('<b>Tocar atrás:</b> Ajustes → Accesibilidad → Tocar → <b>Tocar atrás</b> → Doble toque → Apunta esto.') +
    step('¿Alguien ya armó el atajo? Que te lo comparta; al abrirlo cambia solo lo que va después de <b>k=</b> por tu llave.') + '</ul></details>' +
    '<a class="btn gl" style="width:100%;margin-top:12px" href="shortcuts://">Abrir Atajos</a></div>') : '<div class="g card cielo tint" style="margin-top:14px"><b style="font-size:17px;display:block">iPhone: Siri</b><p class="sub" style="margin:6px 0 0">Tu atajo de Siri ya tiene su llave y sigue funcionando. Si necesitas armarlo en otro iPhone, crea una llave completa nueva abajo (y cambia el enlace en tus atajos).</p></div>') +
    '<div class="g card ambar tint" style="margin-top:12px"><b style="font-size:17px;display:block">iPhone: tu racha 🔥 en la pantalla de inicio</b>' +
    '<p class="sub" style="margin:6px 0 10px">Un widget con tu fueguito, tu número de racha y lo de hoy. Al tocarlo abre Daily App (necesita el atajo <b>Abrir Daily App</b>: en Atajos, nuevo atajo con la acción <b>URL</b> = <b>webapp://</b> y luego <b>Abrir URL</b>).</p>' +
    '<ol class="sub" style="margin:0;padding-left:20px;line-height:1.5">' +
    step('Instala <b>Scriptable</b> (gratis): <a href="https://apps.apple.com/app/id1405459188" target="_blank" rel="noopener">abrir App Store</a>.') +
    step('Copia tu código (ya trae tu llave de solo lectura):' + '<span style="display:block;margin-top:6px"><button class="btn pri sm" data-a="siriWidget">' + ic('doc') + 'Copiar código del widget</button></span>') +
    step('Abre Scriptable → toca <b>+</b> (arriba a la derecha) → mantén presionado → <b>Paste</b>. Arriba toca <b>Untitled Script</b>, ponle <b>Daily App</b> y toca <b>Done</b>.') +
    step('Mantén presionado el fondo de tu pantalla de inicio → <b>Edit</b> → <b>Add Widget</b> → <b>Scriptable</b> → tamaño pequeño o mediano → <b>Add Widget</b>.') +
    step('Mantén presionado el widget nuevo → <b>Edit Widget</b> → en <b>Script</b> elige <b>Daily App</b>. ¡Listo!') + '</ol>' +
    '<p class="sub" style="margin:8px 0 0">El iPhone lo actualiza solo más o menos cada 30–60 minutos.</p></div>' +
    '<div class="g card menta tint" style="margin-top:12px"><b style="font-size:17px;display:block">Calendario del celular</b>' +
    '<p class="sub" style="margin:6px 0 10px">Tus pagos, recordatorios, tareas y planes aparecen solos en tu calendario y en su widget. Se actualiza cada pocas horas; para avisos a la hora usa los recordatorios.</p>' +
    '<a class="btn pri" style="width:100%" href="' + esc(apiUrl('cal', k.cal).replace(/^https?:/, 'webcal:')) + '">Agregar al Calendario del iPhone</a>' +
    '<p class="sub" style="margin:10px 0 6px"><b>Android / Google Calendar:</b> desde un computador entra a calendar.google.com → Otros calendarios → + → <b>Desde URL</b> y pega este enlace. En el celular también sirve la app gratuita ICSx⁵.</p>' + copyB('cal', 'Copiar enlace del calendario') + '</div>' +
    '<div class="g card" style="margin-top:12px"><b style="display:block">Android: widget</b><p class="sub" style="margin:6px 0 0">El widget de Daily App para la pantalla de inicio llega en la próxima versión de la app. Mientras tanto, mantén presionado el ícono de Daily App para ir directo a Recordatorios o Plata.</p></div>' +
    '<div class="g card" style="margin-top:12px"><b style="display:block">' + (k.key ? 'Tu llave: ' + esc(mask) : 'Llave de solo lectura activa') + '</b><p class="sub" style="margin:6px 0 10px">' + (k.key ? 'Deja anotar y leer tu Daily App. No la publiques. El enlace del calendario es aparte y solo sirve para ver.' : 'Este celular tiene la llave del widget y el calendario (solo sirve para ver).') + '</p>' +
    '<div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn gl sm" data-a="siriRotate">Cambiar llave</button><button class="btn tx sm" style="color:var(--coral-t)" data-a="siriDrop">Quitar llave</button></div></div>' +
    '<button class="btn pri" style="width:100%;margin-top:16px" data-a="closeSheet">Listo</button>'); }
function notifSheet() { const nf = S.app.notif, st = pushState();
  const sw = (k, label, sub, on) => '<label class="chk" style="align-items:flex-start"><input type="checkbox" data-f="notifOpt" data-k="' + k + '"' + (on ? ' checked' : '') + '><span><b style="display:block">' + label + '</b><span class="sub">' + sub + '</span></span></label>';
  openSheet(sheetHead('Notificaciones', 'Solo lo útil, sin molestar') + (st === 'on' ? '' : pushCard()) +
    '<div class="g card" style="margin-top:14px"><label class="chk" style="align-items:flex-start"><input type="checkbox" checked disabled><span><b style="display:block">Tus recordatorios</b><span class="sub">A la hora exacta que pusiste. Siempre.</span></span></label>' +
    sw('resumen', 'Buenos días con tu día', 'Un aviso con tus pagos, recordatorios, tareas y cuánto te queda libre. Solo si hay algo.', nf.resumen !== false) +
    (nf.resumen !== false ? '<label class="f" style="margin:0 0 10px">Hora del resumen<select data-f="notifHoraK" data-k="resumenHora">' + opt(['06:00', '06:30', '07:00', '07:30', '08:00', '08:30', '09:00'].map(h => [h, h.replace(/^0/, '') + ' a. m.']), nf.resumenHora || '07:00') + '</select></label>' : sw('pagos', 'Pagos y deudas que vencen', 'Un solo aviso a las 8 a. m. el día antes y el mismo día.', nf.pagos !== false)) +
    sw('cierre', '¿Gastaste algo hoy?', 'Por la noche, solo si ese día no anotaste nada. Un toque y lo dictas.', nf.cierre !== false) +
    (nf.cierre !== false ? '<label class="f" style="margin:0 0 10px">Hora del aviso de la noche<select data-f="notifHoraK" data-k="cierreHora">' + opt([['19:00', '7 p. m.'], ['19:30', '7:30 p. m.'], ['20:00', '8 p. m.'], ['20:30', '8:30 p. m.']], nf.cierreHora || '20:00') + '</select></label>' : '') +
    sw('verso', 'Versículo cada mañana', S.app.versoFijo ? 'Tu versículo fijado (' + S.app.versoFijo.ref + ').' : 'La palabra del día. Puedes fijar uno desde el inicio.', !!nf.verso) +
    (nf.verso ? '<label class="f" style="margin-top:6px">Hora del versículo<select data-f="notifHora">' + opt(['06:00', '06:30', '07:00', '07:30', '08:00', '09:00'].map(h => [h, h.replace(/^0/, '') + ' a. m.']), nf.versoHora || '07:00') + '</select></label>' : '') +
    '</div><p class="sub" style="margin:10px 4px 0">Entre las 9 p. m. y las 7 a. m. no te mandamos nada, salvo los recordatorios que tú pusiste a esa hora.</p>' +
    (S.mode === 'db' ? '<button class="btn gl" style="width:100%;margin-top:12px" data-a="siriSheet">' + ic('mic') + 'Siri, widgets y calendario</button>' : '') +
    (st === 'on' ? '<button class="btn gl" style="width:100%;margin-top:12px" data-a="pushTest">Mandar un aviso de prueba</button>' : '') +
    '<button class="btn pri" style="width:100%;margin-top:12px" data-a="closeSheet">Listo</button>'); }

function saveEdit() {
  const e = S.edit; if (!e) return; const x = e.draft;
  if (e.kind === 'mov') { const i = S.movs.findIndex(z => z.id === e.id); if (i < 0) return; x.valor = num(x.valor); if (!x.valor) { toast('Pon un valor mayor a 0.'); return; } x.bolsillo = x.tipo === 'Ahorro' ? 'Ahorro' : x.tipo === 'Ingreso' ? '' : L.BOLSILLO[x.cat] || 'Libre'; if (x.tipo !== 'Gasto') x.compartido = false; S.movs[i] = x; put('movs', x); if (S.mode === 'db') syncSharedGasto(x); logEv('Editaste ' + x.concepto); }
  else if (e.kind === 'rem') { const i = S.rems.findIndex(z => z.id === e.id); if (i < 0) return; const at = fromLocalDT(x.atLocal); if (isNaN(at)) { toast('Elige el día y la hora.'); return; } if (at !== S.rems[i].at && at > Date.now()) x.hecho = false; x.at = at; delete x.atLocal; x.texto = String(x.texto || '').trim() || 'Recordatorio'; if (x.hecho && !x.hechoAt) x.hechoAt = Date.now(); S.rems[i] = x; put('rem', x); logEv('Editaste el recordatorio ' + x.texto); }
  else if (e.kind === 'pago' || e.kind === 'fijo' || e.kind === 'deuda') { const k = e.kind === 'pago' ? 'pagos' : e.kind === 'fijo' ? 'fijos' : 'deudas'; const i = (S.app[k] || []).findIndex(z => z.id === e.id); if (i < 0) return;
    if (e.kind === 'deuda') { x.total = num(x.total); x.cuota = num(x.cuota || 0); x.quien = String(x.quien || '').trim() || 'Alguien'; if (!x.total) { toast('Pon el valor de la deuda.'); return; } }
    else { x.valor = num(x.valor || 0); x.nombre = String(x.nombre || '').trim() || 'Pago'; if (e.kind === 'fijo') x.dia = Math.min(31, Math.max(1, num(x.dia) || 1)); else if (!x.fecha) { toast('Pon la fecha.'); return; } }
    S.app[k][i] = x; logEv('Editaste ' + (x.nombre || x.quien)); }
  else if (e.kind === 'task') { const i = S.app.tasks.findIndex(z => z.id === e.id); if (i >= 0) { S.app.tasks[i] = x; logEv('Editaste la tarea ' + x.texto); } }
  else if (e.kind === 'plan' || e.kind === 'sgasto') { if (x.valor !== undefined) x.valor = num(x.valor); const i = S.shared.findIndex(z => z.id === e.id); if (i >= 0) { S.shared[i] = x; put('shared', x); logEv('Editaste ' + (x.texto || x.concepto)); } }
  else if (e.kind === 'rec' || e.kind === 'daily') { const i = S.recs.findIndex(z => z.id === e.id); if (i >= 0) { if (x.k === 'daily') { const v = parseFloat(String(x.v).replace(',', '.')); x.v = isNaN(v) ? x.v : v; } else if (x.v !== undefined) x.v = num(x.v); S.recs[i] = x; put('recs', x); logEv('Editaste ' + (x.t || 'un registro')); } }
  else if (e.kind === 'hab') { for (const k of ['agua', 'pasos', 'min']) x[k] = num(x[k]); x.km = parseFloat(String(x.km || 0).replace(',', '.')) || 0; S.app.habits[e.id] = x; logEv('Editaste el movimiento del ' + L.shortDate(e.id)); }
  S.edit = null; saveApp(); closeSheet(); render(); toast('Cambios guardados');
}
function delEdit() {
  const e = S.edit; if (!e) return; let undo;
  if (e.kind === 'mov') { const m = S.movs.find(z => z.id === e.id); S.movs = S.movs.filter(z => z.id !== e.id); del('movs', e.id); if (S.mode === 'db') syncSharedGasto(Object.assign({}, m, { compartido: false }));
    const ab = []; for (const d of S.app.deudas || []) for (const a of d.abonos || []) if (a.mov === m.id) ab.push([d, a]); for (const [d, a] of ab) d.abonos = d.abonos.filter(z => z !== a);
    undo = () => { S.movs.unshift(m); put('movs', m); if (S.mode === 'db') syncSharedGasto(m); for (const [d, a] of ab) d.abonos = (d.abonos || []).concat([a]); }; logEv('Borraste ' + m.concepto + (m.sheet === 'ok' ? ' (en la hoja sigue)' : '')); }
  else if (e.kind === 'rem') { const r = findRem(e.id); S.rems = S.rems.filter(z => z.id !== e.id); del('rem', e.id); undo = () => { S.rems.push(r); put('rem', r); }; logEv('Borraste el recordatorio ' + r.texto); }
  else if (e.kind === 'pago' || e.kind === 'fijo' || e.kind === 'deuda') { const k = e.kind === 'pago' ? 'pagos' : e.kind === 'fijo' ? 'fijos' : 'deudas'; const x = S.app[k].find(z => z.id === e.id); S.app[k] = S.app[k].filter(z => z.id !== e.id); undo = () => S.app[k].push(x); logEv('Borraste ' + (x.nombre || 'la deuda con ' + x.quien)); }
  else if (e.kind === 'task') { const k = S.app.tasks.find(z => z.id === e.id); S.app.tasks = S.app.tasks.filter(z => z.id !== e.id); undo = () => S.app.tasks.push(k); logEv('Borraste la tarea ' + k.texto); }
  else if (e.kind === 'plan' || e.kind === 'sgasto') { const x = S.shared.find(z => z.id === e.id); S.shared = S.shared.filter(z => z.id !== e.id); del('shared', e.id); undo = () => { S.shared.push(x); put('shared', x); }; logEv('Borraste ' + (x.texto || x.concepto)); }
  else if (e.kind === 'rec' || e.kind === 'daily') { const r = S.recs.find(z => z.id === e.id); const extra = (r.k === 'habit' || r.k === 'med') ? S.recs.filter(z => z.id.startsWith(r.sp + '_' + r.b + '_' + r.id + '_')) : []; S.recs = S.recs.filter(z => z !== r && !extra.includes(z)); del('recs', r.id); for (const z of extra) del('recs', z.id); undo = () => { for (const z of [r].concat(extra)) { S.recs.push(z); put('recs', z); } }; logEv('Borraste ' + (r.t || 'un registro')); }
  else if (e.kind === 'hab') { const h = S.app.habits[e.id]; delete S.app.habits[e.id]; undo = () => { S.app.habits[e.id] = h; }; logEv('Borraste el movimiento del ' + L.shortDate(e.id)); }
  S.edit = null; saveApp(); closeSheet(); render(); toast('Borrado', 'Deshacer', () => { undo && undo(); saveApp(); render(); logEv('Recuperaste un registro'); });
}
function backup() { return { app: 'Daily App', v: 2, exportado: new Date().toISOString(), data: { app: S.app, movs: S.movs, recs: S.recs, log: S.log, shared: S.shared } }; }
async function importText(text) {
  let j; try { j = JSON.parse(text); } catch (e) { toast('El archivo no es un respaldo válido.'); return; }
  const d = j && j.data; if (!d || !d.app || !Array.isArray(d.movs)) { toast('El archivo no es un respaldo de esta app.'); return; }
  const haveM = new Set(S.movs.map(x => x.id)), haveR = new Set(S.recs.map(x => x.id)), haveT = new Set(S.app.tasks.map(x => x.id));
  const nm = d.movs.filter(x => x && x.id && !haveM.has(x.id) && x.fecha && x.tipo), nr = (d.recs || []).filter(x => x && x.id && !haveR.has(x.id)), nt = (d.app.tasks || []).filter(x => x && x.id && !haveT.has(x.id));
  S.imp = { nm, nr, nt, app: d.app };
  openSheet(sheetHead('Importar respaldo', j.exportado ? 'Del ' + L.shortDate(String(j.exportado).slice(0, 10)) : '') + '<div class="g card" style="margin-top:14px"><p style="margin:0">Se van a sumar <strong>' + nm.length + '</strong> movimientos, <strong>' + nt.length + '</strong> tareas y <strong>' + nr.length + '</strong> registros de espacios que no tienes. No se borra nada.</p></div><button class="btn pri" style="width:100%;margin-top:14px" data-a="doImport">Importar</button>');
}
async function doImport() { const x = S.imp; if (!x) return; closeSheet(); toast('Importando…');
  for (const m of x.nm) { S.movs.push(m); await put('movs', m); } for (const r of x.nr) { S.recs.push(r); await put('recs', r); }
  S.app.tasks = S.app.tasks.concat(x.nt);
  for (const [dd, h] of Object.entries(x.app.habits || {})) if (!S.app.habits[dd]) S.app.habits[dd] = h;
  for (const k of ['metas', 'fijos', 'pagos', 'deudas']) { S.app[k] = S.app[k] || []; const have = new Set(S.app[k].map(z => z.id)); S.app[k] = S.app[k].concat((x.app[k] || []).filter(z => z && z.id && !have.has(z.id))); }
  const haveSp = new Set(ownSpaces().map(z => z.tpl)); if (Array.isArray(x.app.spaces)) S.app.spaces = ownSpaces().concat(x.app.spaces.filter(z => z && z.tpl && !haveSp.has(z.tpl))).slice(0, MAX_SP);
  logEv('Importaste ' + (x.nm.length + x.nt.length + x.nr.length) + ' registros'); S.imp = null; saveApp(); render(); toast('Importación lista'); }

// ===== Ronda 5 «Orden» (20 dic): nombre bonito, 2 widgets con +, 4 vasitos, tu día por horas, línea de ánimo, plata en orden y tu muñeco =====
// Nombre: nunca el correo. Apodo > nombre del perfil > nombre sacado del correo (danielperez@… → Daniel).
const NOMBRES = ('daniel,david,juan,jose,maria,laura,ana,andres,carlos,camila,sofia,valentina,santiago,sebastian,alejandro,alejandra,natalia,paula,diana,andrea,luis,jorge,felipe,mateo,nicolas,samuel,diego,manuel,manuela,miguel,pedro,pablo,julian,juliana,julio,kevin,brayan,cristian,daniela,isabella,mariana,gabriela,carolina,catalina,sara,lucas,lucia,martin,emilio,esteban,fernando,gustavo,hector,ivan,jaime,javier,jhon,john,jonathan,leonardo,mauricio,oscar,ricardo,roberto,sergio,tomas,victor,wilson,jessica,angela,adriana,beatriz,claudia,elena,gloria,liliana,lina,lorena,luisa,marcela,monica,patricia,sandra,tatiana,veronica,ximena,alexander,alex,steven,edwin,fabian,german,gregorio,alejo,thiago,emiliano,emanuel,simon,joaquin,agustin,benjamin,rafael,raul,ruben,alberto,antonio,francisco,eduardo,arturo,enrique,gonzalo,hugo,mario,angel,carla,rosa,marta,susana,silvia,teresa,yuliana,karen,karina,ingrid,viviana,vanessa,melissa,estefania,valeria,vicente,cesar,camilo,stiven,yeison,johan,juanita,josefina').split(',');
const capi = s => s ? s.charAt(0).toUpperCase() + s.slice(1).toLowerCase() : '';
function nombreDe(raw) { let s = String(raw || '').trim(); if (!s) return '';
  if (s.includes('@')) s = s.split('@')[0];
  const sin = L.norm ? L.norm(s) : s.toLowerCase();
  const partes = sin.split(/[^a-zñ]+/).filter(x => x.length >= 2); if (!partes.length) return '';
  const p = partes[0], orig = s.split(/[^A-Za-zÁÉÍÓÚáéíóúÑñÜü]+/).filter(x => x.length >= 2)[0] || p;
  if (NOMBRES.includes(p)) return capi(orig.length === p.length ? orig : p);
  const pre = NOMBRES.filter(n => n.length >= 4 && p.startsWith(n)).sort((a, z) => z.length - a.length)[0]; if (pre) return capi(pre);
  if (partes.length > 1 && p.length <= 12 || p.length <= 9 && !raw.includes('@')) return capi(orig);
  return ''; }
const apodo = () => String((S.app.game || {}).apodo || '').trim();
function nombreBonito() { return apodo() || nombreDe((S.app.name || S.myName || '').split(' ')[0]) || nombreDe(window.SD_CLOUD && SD_CLOUD.email ? SD_CLOUD.email() : ''); }

// Widgets de arriba: vacíos con «+» la primera vez; toque largo en cualquiera abre «¿Qué quieres ver aquí?».
function widVacio(k) { return '<button class="g wid vacio" data-a="cuadroSheet" data-v="' + k + '" data-lp="' + k + '" aria-label="Elegir qué ver en el cuadro ' + ladoTx[k] + '"><span class="mas" aria-hidden="true">+</span><span class="sub">Elige qué ver aquí</span></button>'; }
function slidesAgenda() { const now = Date.now(), t = T(), hhmm = hm2(today()), out = [];
  const plan = planDeHoy().filter(x => !x.hecho && x.hora && x.hora >= hhmm).sort((a, z) => a.hora.localeCompare(z.hora));
  plan.forEach(x => out.push({ at: x.hora, tx: 'A las ' + horaTx(x.hora) + ' tienes ' + x.texto }));
  (S.rems || []).filter(r => !r.hecho && r.at > now - 36e5 && L.ymd(new Date(r.at)) === t).forEach(r => out.push({ at: hm2(new Date(r.at)), tx: (r.at <= now ? 'Ya es hora: ' : 'A las ' + hm(new Date(r.at)) + ': ') + r.texto }));
  S.app.tasks.filter(x => !x.hecho && x.fecha === t && x.top !== t && x.hora && x.hora >= hhmm).forEach(x => out.push({ at: x.hora, tx: 'A las ' + horaTx(x.hora) + ' tienes ' + x.texto }));
  const pend = planDeHoy().filter(x => !x.hecho).length + (S.rems || []).filter(r => !r.hecho && L.ymd(new Date(r.at)) === t).length;
  out.sort((a, z) => a.at.localeCompare(z.at));
  const sl = out.slice(0, 6).map(x => '<a class="sl" href="#agenda"><span class="wt"><span class="wic coral">' + ic('bell') + '</span>Recuerda</span><p class="sl-t">' + esc(x.tx) + '</p><span class="sub">' + pend + (pend === 1 ? ' pendiente hoy' : ' pendientes hoy') + '</span></a>');
  if (!sl.length) sl.push('<a class="sl" href="#agenda"><span class="wt"><span class="wic menta">' + ic('check') + '</span>Recuerda</span><p class="sl-t">' + (planDeHoy().length ? 'No te queda nada con hora hoy.' : 'Aún no tienes nada con hora hoy.') + '</p><span class="sub">Toca para ver tu agenda</span></a>');
  return sl; }
const hm2 = d => String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
function widAnimo(k) { const dias = []; for (let i = 6; i >= 0; i--) dias.push(L.ymd(L.addDays(today(), -i)));
  const y = v => v ? (8 + (v - 1) * 19) + '%' : '';
  return '<a class="g wid animo-w" href="#' + (emoSp() ? 'sp-' + emoSp().id : '') + '" data-lp="' + k + '" aria-label="Ánimo de la semana: punto ámbar al empezar el día, azul al terminar"><span class="wt"><span class="wic ambar">' + ic('spark') + '</span>Tu semana</span><span class="sem">' + dias.map(d => { const h = hab(d); return '<span>' + (h.ini ? '<i class="a" style="bottom:' + y(h.ini) + '"></i>' : '') + (h.fin ? '<i class="b" style="bottom:' + y(h.fin) + '"></i>' : '') + '</span>'; }).join('') + '</span><span class="sub">Ámbar al empezar, azul al terminar</span></a>'; }

// Los 4 vasitos: solo título y número, el número corto («770 mil»).
function corto(s) { s = String(s || ''); if (/\$|\d\.\d{3}/.test(s)) { const n = +s.replace(/[^\d-]/g, '') || 0, a = Math.abs(n);
    return a >= 1e6 ? (n / 1e6).toFixed(1).replace('.', ',').replace(',0', '') + ' M' : a >= 1e3 ? Math.round(n / 1e3) + ' mil' : String(n); }
  return s.replace(/\s*(pasos|agua)$/, ''); }
function vasitos(sps) { return '<div class="vasos" data-lp="home" role="group" aria-label="Tus espacios. Déjalo apretado para cambiarlos.">' + sps.slice(0, 4).map(sp => { const t = document.createElement('template'); t.innerHTML = tileOf(sp); const a = t.content.firstElementChild; const n = a.querySelector('.num'); if (n) n.textContent = corto(n.textContent); return a.outerHTML; }).join('') + '</div>'; }

// Tu día: línea de horas. Cada actividad con desde/hasta o un momento, y si es «sí o sí» o «quiero».
const MOMENTO = { 'En la mañana': '08:00', 'Al mediodía': '12:00', 'Después de almorzar': '13:30', 'En la tarde': '15:00', 'Al llegar a casa': '18:30', 'En la noche': '20:00' };
const ordenDia = x => x.hora || MOMENTO[x.cuando] || '23:59';
const planOrden = () => planDeHoy().slice().sort((a, z) => ordenDia(a).localeCompare(ordenDia(z)));
function diaCard() { const p = planOrden(), hechas = p.filter(x => x.hecho).length, ahora = hm2(today());
  if (!p.length) return '<div class="g card dia-c"><div class="sec"><span class="sec-t">Tu día</span><span class="sub">Aún sin plan</span></div><button class="btn pri sm" data-a="planSheet" style="width:100%;margin-top:8px">Planear mi día</button></div>';
  const prox = p.findIndex(x => !x.hecho && ordenDia(x) >= ahora); const desde = Math.max(0, Math.min(p.length - 4, (prox < 0 ? p.length : prox) - 1));
  return '<div class="g card dia-c plan"><div class="sec"><span class="sec-t">Tu día</span><span class="sec-v">' + hechas + ' de ' + p.length + '</span><button class="btn tx sm" data-a="planSheet">Editar</button></div><ul class="linea">' +
    p.slice(desde, desde + 4).map((x, i) => '<li class="' + (x.hecho ? 'ok' : desde + i === prox ? 'ahora' : '') + '"><label class="plan-r"><span class="plan-c">' + esc(x.hora ? horaTx(x.hora) : x.cuando || 'Hoy') + '</span><span class="plan-x' + (x.hecho ? ' done' : '') + '"><i class="pd-' + (PRIO[x.tipo] ? x.tipo : 'quiero') + '"></i>' + esc(x.texto) + '</span><input type="checkbox" data-f="taskDone" data-id="' + esc(x.id) + '"' + (x.hecho ? ' checked' : '') + ' aria-label="Cumplí: ' + esc(x.texto) + '"></label></li>').join('') + '</ul>' +
    (p.length > 4 ? '<button class="btn tx sm" data-a="planSheet" style="margin-top:2px">Ver las ' + p.length + '</button>' : '') + '</div>'; }
const PLAN = { tab: 'dia', n: 0 };
const minDe = h => { const [a, b] = String(h).split(':').map(Number); return (a || 0) * 60 + (b || 0); };
const hDe = m => String(Math.floor(m / 60) % 24).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');
const HORAS_PLAN = [['', 'Sin hora']].concat(['En la mañana', 'Al mediodía', 'En la tarde', 'En la noche'].map(c => ['m:' + c, c]), Array.from({ length: 38 }, (_, k) => { const h = hDe(5 * 60 + k * 30); return [h, horaTx(h)]; }));
const MOM_PLAN = [['m:En la mañana', 'Mañana'], ['m:En la tarde', 'Tarde'], ['m:En la noche', 'Noche']];
const DURA_RAPIDA = [[30, '30 min'], [60, '1 h'], [120, '2 h']];
const DURA_PLAN = [[15, '15 min'], [30, '30 min'], [45, '45 min'], [60, '1 hora'], [90, '1 h 30'], [120, '2 horas'], [180, '3 horas'], [240, '4 horas'], [480, 'Todo el día']];
const semKey = d => { const x = new Date(d.getFullYear(), d.getMonth(), d.getDate()); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return 'S' + L.ymd(x); };
const objKey = tab => { const d = today(); return tab === 'semana' ? semKey(d) : tab === 'mes' ? 'M' + T().slice(0, 7) : 'A' + d.getFullYear(); };
const OBJ_TX = { semana: ['Esta semana', 'Lo que quieres lograr de lunes a domingo'], mes: ['Este mes', 'Tus objetivos de ' + L.MESES[new Date().getMonth()]], ano: ['Este año', 'Lo grande de ' + new Date().getFullYear()] };
function planSheet(keep) { const tab = PLAN.tab, t = T();
  const tabs = '<div class="tabs" role="tablist" aria-label="Plan">' + [['dia', 'Día'], ['semana', 'Semana'], ['mes', 'Mes'], ['ano', 'Año']].map(([k, n]) => '<button class="tab" role="tab" data-a="planTab" data-v="' + k + '" aria-selected="' + (tab === k) + '">' + n + '</button>').join('') + '</div>';
  if (tab !== 'dia') { const ob = ((S.app.objetivos || {})[objKey(tab)] || []), n = Math.max(3, ob.length + 1);
    openSheet(sheetHead('Planea tu ' + (tab === 'ano' ? 'año' : tab), OBJ_TX[tab][1]) + tabs + '<form data-form="objPlan" class="stack" style="margin-top:12px"><input type="hidden" name="tab" value="' + tab + '">' +
      Array.from({ length: Math.min(8, n) }, (_, i) => { const o = ob[i]; return '<div class="g card obj-f"><label class="chk"><input type="checkbox" name="ok' + i + '"' + (o && o.hecho ? ' checked' : '') + ' aria-label="Cumplido"></label><label class="f" style="flex:1">' + (i + 1) + '. Objetivo<input name="ob' + i + '" value="' + esc(o ? o.t : '') + '" maxlength="80" placeholder="' + ['Ir al gimnasio 4 veces', 'Ahorrar 200 mil', 'Leer un libro'][i % 3] + '"></label></div>'; }).join('') +
      '<p class="sub" style="margin:0 2px">Lo pones una vez y lo marcas cuando lo cumplas. No hay que anotarlo todos los días.</p><button class="btn pri">Guardar</button></form>'); return; }
  if (!planOrden().length) { wzNuevo(); return; }
  openSheet(sheetHead('Planea tu día', L.longDate(today()) + ' · ' + planOrden().length + (planOrden().length === 1 ? ' cosa' : ' cosas')) + tabs + planLista()); }
function leerFilas() { const f = $('#sheet form[data-form=planDia]'); if (!f) return null; const fd = new FormData(f), n = +fd.get('n') || 0, out = [];
  for (let i = 0; i < n; i++) { const tx = String(fd.get('tx' + i) || '').trim(); if (!tx) continue; out.push({ tx, mo: String(fd.get('mo' + i) || ''), hx: String(fd.get('hx' + i) || ''), du: +fd.get('du' + i) || 0, ti: String(fd.get('ti' + i) || 'quiero'), id: String(fd.get('id' + i) || '') }); }
  return out; }
function planGuia() { openSheet(sheetHead('¿Cómo planear mi día?', '4 pasos, 2 minutos') + '<div class="stack" style="margin-top:14px">' +
  [['Lo que tienes que hacer sí o sí', 'Trabajo, citas, pagos. Anótalo primero.'], ['Lo que quieres hacer', 'Gimnasio, leer, ver a alguien.'], ['¿A qué hora y cuánto tiempo tienes?', 'Ponle hora a cada cosa. Deja 15 minutos entre una y otra.'], ['¿Y si sale algo imprevisto?', 'Mira qué es lo más importante. Mueve lo de «quiero», nunca lo de «sí o sí».']]
    .map(([b, s], i) => '<div class="g card paso"><span class="paso-n">' + (i + 1) + '</span><span class="fila-col"><b>' + b + '</b><span class="sub">' + s + '</span></span></div>').join('') +
  '<div class="g card"><b>Ejemplo.</b> <span class="sub">Sí o sí: trabajo de 8 a 12 y pagar el internet. Quiero: gimnasio de 6 a 7 p. m. Si a las 5 te piden algo urgente, el gimnasio pasa a mañana a las 7 a. m.</span></div>' +
  '<button class="btn pri" data-a="planSheet">Ya entendí, planear</button></div>'); }
// La primera vez que abres la app en el día, sale «Planea tu día» (una vez; se apaga en Personalizar).
function planPop() { if (window.DA_SIN_POP || S.app.prefs.planPop === false || planDeHoy().length || lsGet('da-plan-pop') === T() || route() !== '' && route() !== 'home') return;
  setTimeout(function intento() { if ($('#entrada')) { setTimeout(intento, 700); return; } if ($('#shade').classList.contains('open') || planDeHoy().length || lsGet('da-plan-pop') === T() || route() !== '' && route() !== 'home') return; lsSet('da-plan-pop', T()); PLAN.tab = 'dia'; PLAN.n = 0; planSheet(); }, 900); }

// Ánimo: una línea fina con 5 caritas. Al empezar y al terminar el día; si terminas triste, una nota opcional.
const CARAS = [[1, '😞', 'Muy mal'], [2, '🙁', 'Mal'], [3, '😐', 'Normal'], [4, '🙂', 'Bien'], [5, '😄', 'Muy bien']];
const CARA_A_ANIMO = { 1: 'triste', 2: 'triste', 3: 'normal', 4: 'bien', 5: 'feliz' };
function animoLinea() { const h = hab(T()), tarde = today().getHours() >= 18, cual = !h.ini ? 'i' : tarde && !h.fin ? 'f' : h.fin ? 'f' : 'i', v = cual === 'i' ? h.ini : h.fin;
  const tx = !h.ini ? '¿Cómo empiezas el día?' : tarde && !h.fin ? '¿Cómo terminas el día?' : h.fin ? 'Terminaste así' : 'Empezaste así';
  return '<div class="animo-l" role="group" aria-label="' + tx + '"><span class="sub">' + tx + (h.ini && cual === 'f' ? ' <span aria-label="empezaste ' + esc(CARAS[h.ini - 1][2]) + '">· empezaste ' + CARAS[h.ini - 1][1] + '</span>' : '') + '</span><span class="caras">' +
    CARAS.map(([n, e, nm]) => '<button data-a="cara" data-v="' + cual + n + '" aria-label="' + nm + '" aria-pressed="' + (v === n) + '">' + e + '</button>').join('') + '</span></div>'; }
function notaSheet() { const h = hab(T()); openSheet(sheetHead('¿Qué pasó hoy?', 'Si quieres, cuéntalo. Solo lo ves tú.') + '<form data-form="animoNota" class="stack" style="margin-top:14px"><label class="f">¿Qué pasó hoy para sentirte así?<textarea name="nota" rows="4" maxlength="400" placeholder="Escribe lo que quieras">' + esc(h.finNota || '') + '</textarea></label><button class="btn pri">Guardar</button><button type="button" class="btn tx" data-a="closeSheet">Ahora no</button></form>'); }

// Plata como orden: entró, fijos, gastado, te queda, cuánto por día y los fijos con su fecha.
function plataOrden(b) { const d = today(), mk = L.monthOf(T()), dim = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate(), quedan = dim - d.getDate() + 1;
  const fijos = (S.app.fijos || []), pagos = (S.app.pagos || []).filter(p => (p.fecha || '').slice(0, 7) === mk);
  const totFijos = fijos.reduce((a, f) => a + (+f.valor || 0), 0) + pagos.reduce((a, p) => a + (+p.valor || 0), 0);
  const pendFijos = fijos.filter(f => !(f.pagado || {})[mk]).reduce((a, f) => a + (+f.valor || 0), 0) + pagos.filter(p => !p.hecho).reduce((a, p) => a + (+p.valor || 0), 0);
  const entro = Math.max(b.s.ing, 0), base = entro || b.ref || 0, queda = base - b.s.gas - pendFijos, porDia = quedan > 0 ? Math.max(0, queda) / quedan : 0;
  const filas = fijos.map(f => { const pag = (f.pagado || {})[mk], due = L.ymd(L.nextDue(f, d)), k = daysTo(due), avisa = L.ymd(L.addDays(new Date(due + 'T12:00:00'), -2));
    return '<div class="fijo"><b>' + esc(f.nombre) + '</b><span class="amt">' + esc(L.money(+f.valor || 0)) + '</span><small class="' + (pag ? 'ok' : k <= 2 ? 'pronto' : '') + '">' + (pag ? 'Pagado este mes' : 'Vence el ' + +due.slice(8) + (k > 2 ? ', te aviso el ' + +avisa.slice(8) : k < 0 ? ', ya pasó' : k === 0 ? ', es hoy' : ', ya casi') ) + '</small></div>'; }).join('');
  return { entro, totFijos, gastado: b.s.gas, queda, porDia, quedan,
    html: '<div class="cifras4">' + [['Entró', entro, ''], ['Fijos del mes', totFijos, ''], ['Gastado', b.s.gas, ''], ['Te queda', queda, queda < 0 ? 'coral' : 'menta']].map(([t, v, c]) => '<div class="g card cif"><span class="sub">' + t + '</span><b' + (c ? ' style="color:var(--' + c + '-t)"' : '') + '>' + esc(L.money(v)) + '</b></div>').join('') + '</div>' +
      '<div class="g card dia-tope"><span class="sub">Puedes gastar al día</span><b>' + esc(base ? L.money(porDia) : '—') + '</b></div>' + (!base ? '<button class="btn gl sm" data-a="ingresoSheet" style="margin-top:8px">Poner mi ingreso del mes</button>' : '') +
      '<div class="sec"><span class="sec-t">Gastos fijos</span><button class="btn tx sm" data-a="plRapido" data-v="pago">＋ Agregar</button></div><div class="g card fijos">' + (filas || '<p class="sub" style="margin:4px 0">Anota una vez lo que pagas cada mes (arriendo, internet, servicios, la comida del perro) y te aviso antes de cada fecha. Dicta «pagar internet 90 mil el 22 cada mes».</p>') + '</div>' }; }

// Tu muñeco: nota de 0 a 100 con los últimos 7 días, monedas por cumplir tus planes y la billetera del mes.
const ESTADOS = [[80, 'brillante', 'Brillante', 'menta'], [60, 'bien', 'Bien', 'menta'], [40, 'cansado', 'Cansado', 'ambar'], [20, 'desgastado', 'Desgastado', 'coral'], [0, 'abandonado', 'Abandonado', 'coral']];
const BILLE = { llena: 'Llena', normal: 'Normal', flaca: 'Flaca', pelada: 'Pelada' };
function diaPuntos(d, tope) { const p = S.app.tasks.filter(x => x.top === d), hechas = p.filter(x => x.hecho).length, h = hab(d), at = (S.app.planAt || {})[d];
  const gas = S.movs.filter(m => m.fecha === d && m.tipo === 'Gasto'), g = gas.reduce((a, m) => a + m.valor, 0);
  let pts = 0; if (p.length && at && new Date(at).getHours() < 10) pts += 5; pts += Math.min(8, hechas) * 3; if (h.fin) pts += 2; if (gas.length) pts += 2; if (tope && gas.length && g <= tope) pts += 3;
  return { pts, plan: p.length ? hechas / p.length : 0, tienePlan: !!p.length, plata: tope ? (g <= tope ? 1 : 0) : gas.length ? 1 : 0, cierre: h.fin ? 1 : 0, descanso: !!h.descanso }; }
function juego() { const d = today(), b = L.budget(S.app, S.movs, d), po = plataOrden(b), tope = po.porDia || 0, g = S.app.game || {};
  const dias = []; for (let i = 6; i >= 0; i--) dias.push(diaPuntos(L.ymd(L.addDays(d, -i)), tope));
  const cuentan = dias.filter(x => !x.descanso), n = Math.max(1, cuentan.length);
  const ob = (S.app.objetivos || {})[semKey(d)] || [], metas = ob.length ? ob.filter(o => o.hecho).length / ob.length : HABITOS.filter(([q]) => dias.length && Object.keys(S.app.habits).some(k => (S.app.habits[k] || {})[q])).length / HABITOS.length;
  const nota = Math.round(100 * (0.5 * cuentan.reduce((a, x) => a + x.plan, 0) / n + 0.25 * cuentan.reduce((a, x) => a + x.plata, 0) / n + 0.15 * cuentan.reduce((a, x) => a + x.cierre, 0) / n + 0.1 * metas));
  // Monedas: todo lo ganado desde que empezaste (hasta 60 días atrás), menos lo gastado en la tienda.
  let ganado = 0, racha = 0; for (let i = 59; i >= 0; i--) { const k = L.ymd(L.addDays(d, -i)), x = diaPuntos(k, tope); ganado += x.pts; racha = x.tienePlan ? racha + 1 : 0; if (racha && racha % 7 === 0) ganado += 20; }
  const mk = L.monthOf(T()); ganado += (S.app.fijos || []).filter(f => (f.pagado || {})[mk]).length * 5;
  for (const [k, l] of Object.entries(S.app.objetivos || {})) ganado += l.filter(o => o.hecho).length * (k[0] === 'S' ? 15 : k[0] === 'M' ? 40 : 60);
  const est = ESTADOS.find(e => nota >= e[0]);
  const base = po.entro || b.ref || 0, debido = base * po.quedan / new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate(), r = base ? po.queda / Math.max(1, debido) : 1;
  const bille = !base ? 'normal' : po.queda <= 0 ? 'pelada' : r >= 1.1 ? 'llena' : r >= 0.7 ? 'normal' : 'flaca';
  return { nota, estado: est[1], nombre: est[2], c: est[3], monedas: Math.max(0, ganado - (+g.gastado || 0)), bille, hoy: dias[6] }; }
function msgJuego(j) { const hoy = j.hoy, n = nombreBonito();
  if (j.estado === 'abandonado' || j.estado === 'desgastado') return 'Y otra vez no lo cumpliste. Menos mal Daily App siempre da otra oportunidad: vuelve a empezar y planea mejor tu día.';
  if (j.bille === 'pelada') return 'La billetera quedó pelada. Mañana anota hasta el tinto y mira cuánto puedes gastar al día.';
  if (j.estado === 'cansado') return 'Tu muñeco ya tiene ojeras. Él no descansa hasta que tú cumplas lo que planeas.';
  if (j.bille === 'flaca') return 'La billetera está flaca. Revisa tus fijos y cuánto te queda por día.';
  if (hoy.tienePlan && hoy.plan < 1) return 'Vas ' + Math.round(hoy.plan * 100) + ' % de tu día. Nada mal, pero tú sabes que das para más.';
  return j.estado === 'brillante' ? 'Brillante' + (n ? ', ' + n : '') + '. Así sí. Mañana a repetir.' : 'Vas bien. Planea mañana y tu muñeco sube a brillante.'; }
const TIENDA = [['ropa', 'Ropa', 40], ['zapatos', 'Zapatos', 60], ['joyas', 'Joyas', 90], ['cortes', 'Cortes', 30]];
function avatarSheet() { const j = juego(), g = S.app.game || {}, tag = g.tag || ('@' + (nombreBonito() || 'Jugador') + (S.uid ? String(S.uid).replace(/\D/g, '').slice(0, 2) : ''));
  openSheet(sheetHead(tag, 'Tu muñeco y tus monedas') +
    '<div class="avatar-g" style="margin-top:14px"><div class="esc" role="img" aria-label="Muñeco ' + j.nombre + '"><b>Muñeco · ' + j.nombre.toLowerCase() + '</b><span class="sub">Aquí va tu imagen «' + j.estado + '»</span></div><div class="esc" role="img" aria-label="Billetera ' + BILLE[j.bille] + '"><b>Billetera · ' + BILLE[j.bille].toLowerCase() + '</b><span class="sub">Imagen pendiente</span></div></div>' +
    '<div class="grid2" style="margin-top:10px"><div class="g card"><span class="sub">Esta semana</span><div class="num">' + j.nota + ' <span class="sub">de 100</span></div><div class="bar ' + j.c + '"><i style="width:' + j.nota + '%"></i></div></div><div class="g card"><span class="sub">Monedas</span><div class="num" style="color:var(--ambar-t)">' + j.monedas + '</div><span class="sub">por cumplir planes</span></div></div>' +
    '<div class="g card msg-juego">' + esc(msgJuego(j)) + '</div>' +
    '<h2>Tienda</h2><div class="tienda">' + TIENDA.map(([k, n, p]) => '<button class="g card" disabled aria-label="' + n + ', ' + p + ' monedas, pronto"><b>' + n + '</b><span class="sub">' + p + ' monedas · pronto</span></button>').join('') + '</div>' +
    '<form data-form="gameTag" class="stack" style="margin-top:14px"><div class="fr"><label class="f">Nombre de jugador<input name="tag" maxlength="20" value="' + esc(g.tag || '') + '" placeholder="' + esc(tag) + '"></label><label class="f">¿Cómo te saludo?<input name="apodo" maxlength="20" value="' + esc(g.apodo || '') + '" placeholder="' + esc(nombreBonito() || 'Tu nombre') + '"></label></div><button class="btn gl">Guardar</button></form>' +
    '<details class="g card" style="margin-top:12px"><summary class="sub">¿Cómo se ganan las monedas?</summary><p class="sub" style="margin:8px 0 0">Planear el día antes de las 10 a. m.: +5. Cada actividad cumplida: +3 (hasta 8 al día). Cerrar el día con tu carita: +2. Anotar los gastos del día: +2. No pasarte de lo que puedes gastar: +3. Fijo pagado: +5. Meta de la semana: +15; del mes: +40. 7 días seguidos planeando: +20. Abrir la app no da monedas.</p></details>' +
    '<button class="btn tx" data-a="goDatos" style="width:100%;margin-top:8px">Mis datos y perfil</button>'); }

// Toque largo: en los 2 widgets abre «¿Qué quieres ver aquí?»; en los vasitos abre Personalizar.
let LP_T = null, LP_HECHO = 0, LP_XY = null;
document.addEventListener('pointerdown', e => { const w = e.target.closest && e.target.closest('[data-lp]'); if (!w) return; clearTimeout(LP_T); LP_XY = [e.clientX, e.clientY]; const k = w.dataset.lp;
  LP_T = setTimeout(() => { LP_HECHO = Date.now(); if (navigator.vibrate) try { navigator.vibrate(12); } catch (er) {} if (k === 'home') homeSheet(); else cuadroSheet(k); }, 550); }, { passive: true });
document.addEventListener('pointermove', e => { if (LP_T && LP_XY && Math.hypot(e.clientX - LP_XY[0], e.clientY - LP_XY[1]) > 10) { clearTimeout(LP_T); LP_T = null; } }, { passive: true });
['pointerup', 'pointercancel'].forEach(t => document.addEventListener(t, () => { clearTimeout(LP_T); LP_T = null; }, { passive: true }));
document.addEventListener('click', e => { if (Date.now() - LP_HECHO < 700 && e.target.closest && e.target.closest('[data-lp]')) { e.preventDefault(); e.stopPropagation(); } }, true);
document.addEventListener('contextmenu', e => { if (e.target.closest && e.target.closest('[data-lp]')) e.preventDefault(); });

// Burbujas (20 dic): mientras usas la app, de vez en cuando salta una burbujita con el proverbio del día o lo próximo de tu agenda.
// Pocas (máximo 3 al día, con 20 min entre una y otra), se van solas en 7 s, nunca mientras escribes ni con una ventana abierta.
const BURB = { inicio: Date.now(), t: null };
function burbujaSig() { const t = T(), vistas = (lsGet('da-burb-v-' + t) || '').split('|'), now = Date.now(), out = [];
  if (S.app.msg.on !== false && S.app.msg.visto !== t) { const v = verse(); out.push({ id: 'verso', ic: 'sun', c: 'ambar', t: 'Proverbio del día', tx: v[0] + ' · ' + v[1], a: 'openMsg' }); }
  const hhmm = hm2(today()), en = m => { const d = new Date(today().getTime() + m * 6e4); return hm2(d); };
  planDeHoy().filter(x => !x.hecho && x.hora && x.hora >= hhmm && x.hora <= en(60)).forEach(x => out.push({ id: 'p' + x.id, ic: 'bell', c: 'coral', t: 'Recuerda', tx: 'A las ' + horaTx(x.hora) + ' tienes ' + x.texto, h: '#agenda' }));
  (S.rems || []).filter(r => !r.hecho && r.at > now && r.at - now < 2 * 36e5).sort((a, z) => a.at - z.at).forEach(r => out.push({ id: 'r' + r.id, ic: 'bell', c: 'coral', t: 'Recordatorio', tx: 'A las ' + hm(new Date(r.at)) + ': ' + r.texto, h: '#recordatorios' }));
  return out.find(x => !vistas.includes(x.id)); }
function burbujaTick() { const t = T(), n = +(lsGet('da-burb-n-' + t) || 0), ult = +(lsGet('da-burb-ult') || 0);
  if (window.DA_SIN_BURBUJA || S.app.prefs.burbujas === false || !S.app || document.hidden || n >= 3 || Date.now() - BURB.inicio < 25e3 || Date.now() - ult < 20 * 6e4) return;
  if ($('#shade').classList.contains('open') || (typeof typingIn === 'function' && typingIn()) || $('#burbuja')) return;
  const x = burbujaSig(); if (!x) return;
  lsSet('da-burb-n-' + t, String(n + 1)); lsSet('da-burb-ult', String(Date.now())); lsSet('da-burb-v-' + t, ((lsGet('da-burb-v-' + t) || '') + '|' + x.id).slice(-600));
  const el = document.createElement('div'); el.id = 'burbuja'; el.className = 'g burbuja ' + x.c; el.setAttribute('role', 'status');
  el.innerHTML = '<button class="burb-b" data-burb="1"><span class="mini ' + x.c + '">' + ic(x.ic) + '</span><span class="fila-col"><b>' + esc(x.t) + '</b><span class="sub">' + esc(x.tx) + '</span></span></button><button class="x-mini" data-burbx="1" aria-label="Cerrar">×</button>';
  document.body.appendChild(el); requestAnimationFrame(() => el.classList.add('on'));
  const fuera = () => { clearTimeout(BURB.t); el.classList.remove('on'); setTimeout(() => el.remove(), 220); };
  BURB.t = setTimeout(fuera, 7000);
  el.addEventListener('click', e => { if (e.target.closest('[data-burbx]')) { fuera(); return; } if (e.target.closest('[data-burb]')) { fuera(); if (x.a && A[x.a]) A[x.a](); else if (x.h) location.hash = x.h.slice(1); } }); }
setInterval(burbujaTick, 30e3);
window.DA_BURBUJA = () => { BURB.inicio = 0; burbujaTick(); };

// Campanita de avisos: lo que antes vivía en los 2 cuadros de arriba (proverbio, recordatorios, avisos, metas) queda aquí, para verlo cuando quieras.
function avisosN() { const now = Date.now(); return avisos().length + (S.rems || []).filter(r => !r.hecho && r.at <= now).length; }
function avisosSheet() { const v = verse(), sl = [];
  if (S.app.msg.on !== false) sl.push('<button class="sl" data-a="openMsg"><span class="wt"><span class="wic ambar">' + ic('sun') + '</span>' + (S.app.versoFijo ? 'Tu versículo' : 'Proverbio del día') + '</span><p class="sl-t">' + esc(v[0]) + '</p><span class="sub">' + esc(v[1]) + '</span></button>');
  // Sin repetidos: los hábitos (agua, moverse, leer) van una sola vez, en «Tus metas hoy».
  const metas = slidesMetas(true), habG = metas.filter(x => x.indexOf('aria-label="Hábitos de hoy"') > -1);
  const resto = slidesAgenda().filter(x => x.indexOf('Toca para ver tu agenda') < 0).concat(avisos().map(slideAviso), metas.filter(x => habG.indexOf(x) < 0))
    .filter(x => !/data-a="(addAgua|habTog)"/.test(x)), visto = new Set();
  const all = sl.concat(habG, resto.filter(x => { const k = x.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim(); if (visto.has(k)) return false; visto.add(k); return true; }));
  openSheet(sheetHead('Avisos', 'Lo de hoy, para cuando quieras verlo') + '<div class="avisos-l stack" style="margin-top:14px">' + all.join('') + '</div>'); }

document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('#sheet .avisos-l [data-a=habTog], #sheet .avisos-l [data-a=addAgua]'); if (!b) return;
  setTimeout(() => { const t = $('#sheetTitle'); if (t && t.textContent === 'Avisos' && $('#shade').classList.contains('open')) { const sc = $('#sheet').scrollTop; avisosSheet(); $('#sheet').scrollTop = sc; } }, 40); });

document.addEventListener('keydown', e => { if (e.target && e.target.id === 'plNuevo' && e.key === 'Enter') { e.preventDefault(); A.planAdd(); } });
document.addEventListener('change', e => { const s = e.target; if (s && s.matches && s.matches('.pl-hora select')) { const r = s.closest('.pl-r'); s.parentNode.classList.toggle('on', !!s.value); if (s.value && r) r.querySelectorAll('input[name^=mo]').forEach(x => { x.checked = false; }); }
  else if (s && s.matches && s.matches('.pl-r input[name^=mo]')) { const r = s.closest('.pl-r'), h = r && r.querySelector('.pl-hora select'); if (h) { h.value = ''; h.parentNode.classList.remove('on'); } } });
/* ===================== Ronda 6: paso a paso, gimnasio, carita y Gota ===================== */
const qsa = s => Array.from(document.querySelectorAll(s));
// Planea tu día en 4 pasos: prioridad → qué → hora → aviso. Un paso por pantalla, título grande y una línea de ayuda.
const PRIO = { si: ['Sí o sí', 'Tiene que pasar hoy', 'rojo'], hay: ['Hay que', 'Importante, pero se puede mover', 'ama'], quiero: ['Quiero', 'Si me alcanza el tiempo', 'ver'] };
const SVG6 = {
  atras: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M15 18 9 12l6-6"/></svg>',
  x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>',
  alarma: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="13" r="7"/><path d="M12 10v3l2 2M5 4 2 7M19 4l3 3"/></svg>',
  mensaje: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
  cal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
  no: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14"/></svg>',
  enviar: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#0B0C10" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>' };
const AVISOS6 = { alarma: ['Alarma', 'Suena 10 minutos antes'], mensaje: ['Mensaje', 'Te escribo como en un chat'], cal: ['Calendario', 'Lo pongo en tu calendario'], no: ['No hace falta', 'Solo queda en tu día'] };
const WZ = { paso: 1, tipo: '', tx: '', hx: '', aviso: 'mensaje', id: '' };
const wzNav = (paso, total, accion) => '<div class="wz-nav"><button type="button" class="wz-atras" data-a="' + accion + '" aria-label="' + (paso === 1 ? 'Cerrar' : 'Atrás') + '">' + (paso === 1 ? SVG6.x : SVG6.atras) + '</button><div class="wz-prog" role="progressbar" aria-label="Paso ' + paso + ' de ' + total + '" aria-valuemin="1" aria-valuemax="' + total + '" aria-valuenow="' + paso + '">' + Array.from({ length: total }, (_, i) => '<i' + (i < paso ? ' class="on"' : '') + '></i>').join('') + '</div></div><div class="wz-paso">' + ({ wzAtras: 'Planea tu día · ', pwAtras: (PW.tipo || 'Plata') + ' · ', gymAtras: 'Gimnasio · ' }[accion] || '') + 'Paso ' + paso + ' de ' + total + '</div>';
const wzTit = (t, ayuda) => '<h3 id="sheetTitle" class="wz-tit">' + esc(t) + '</h3>' + (ayuda ? '<p class="wz-ayuda">' + esc(ayuda) + '</p>' : '');
const wzChip = (tipo, tx) => '<span class="wz-chip">' + (tipo ? '<i class="pd-' + tipo + '"></i>' : '') + esc(tx) + '</span>';
function wzAbrir(html) { openSheet('<div class="wz">' + html + '</div>'); $('#sheet').scrollTop = 0; }
function sugHora() { const d = today(), m = d.getHours() * 60 + d.getMinutes(), r = Math.min(23 * 60 + 30, Math.ceil((m + 1) / 30) * 30); return hDe(r); }
function wzPaso() { const p = WZ.paso, pr = PRIO[WZ.tipo] || PRIO.quiero;
  if (p === 1) return wzAbrir(wzNav(1, 4, 'wzAtras') + wzTit('¿Qué tan importante es?', 'Elige uno. Después me dices qué es.') + '<div class="wz-prio">' + Object.entries(PRIO).map(([k, [n, s, c]]) => '<button type="button" class="wz-pr ' + c + '" data-a="wzPrio" data-v="' + k + '" aria-pressed="' + (WZ.tipo === k) + '"><i></i><b>' + n + '</b><span>' + s + '</span></button>').join('') + '</div>');
  if (p === 2) { const sug = [...new Set(S.app.tasks.slice().reverse().map(x => String(x.texto || '').trim()))].filter(x => x && x.length <= 26 && L.norm(x) !== L.norm(WZ.tx) && !planOrden().some(z => L.norm(z.texto || '') === L.norm(x))).slice(0, 4);
    wzAbrir(wzNav(2, 4, 'wzAtras') + wzChip(WZ.tipo, pr[0]) + wzTit('¿Qué vas a hacer?', 'Una frase corta basta.') + '<form data-form="wzTx" class="wz-f"><input id="wzTx" name="tx" class="wz-campo" maxlength="80" value="' + esc(WZ.tx) + '" placeholder="Ej.: ir al gimnasio" enterkeyhint="next" autocomplete="off" aria-label="¿Qué vas a hacer?">' +
      (sug.length ? '<div class="wz-sug">' + sug.map(s => '<button type="button" data-a="wzSug" data-v="' + esc(s) + '">' + esc(s) + '</button>').join('') + '</div>' : '') + '<p class="sub wz-msg" id="wzMsg" role="alert"></p><span class="wz-esp"></span><button class="btn pri wz-sig">Siguiente</button></form>');
    setTimeout(() => { const i = $('#wzTx'); if (i) i.focus({ preventScroll: true }); }, 60); return; }
  if (p === 3) { wzAbrir(wzNav(3, 4, 'wzAtras') + wzChip(WZ.tipo, WZ.tx) + wzTit('¿A qué hora?', 'Desliza o toca la hora.') + ruedaHora(WZ.hx || sugHora()) + '<span class="wz-esp"></span><button type="button" class="btn tx" data-a="wzHora" data-v="">No tiene hora fija</button><button type="button" class="btn pri wz-sig" data-a="wzHora" data-v="rueda">Siguiente</button>'); ruedaIni(); return; }
  const ops = WZ.hx ? ['alarma', 'mensaje', 'cal', 'no'] : ['cal', 'no'];
  if (!ops.includes(WZ.aviso)) WZ.aviso = WZ.hx ? 'mensaje' : 'no';
  wzAbrir(wzNav(4, 4, 'wzAtras') + wzChip(WZ.tipo, WZ.tx + (WZ.hx ? ' · ' + horaTx(WZ.hx) : '')) + wzTit('¿Te aviso?', WZ.hx ? 'Te aviso 10 minutos antes.' : 'Sin hora, queda en tu día para cuando puedas.') +
    '<div class="wz-op" role="radiogroup" aria-label="Cómo te aviso">' + ops.map(k => '<button type="button" role="radio" class="wz-o" data-a="wzAviso" data-v="' + k + '" aria-checked="' + (WZ.aviso === k) + '"><span class="wz-ic">' + SVG6[k] + '</span><b>' + AVISOS6[k][0] + '</b><span>' + (k === 'cal' && !WZ.hx ? 'Todo el día en tu calendario' : AVISOS6[k][1]) + '</span></button>').join('') + '</div>' +
    '<span class="wz-esp"></span><button type="button" class="btn pri wz-sig" data-a="wzFin">' + (WZ.id ? 'Guardar cambios' : 'Listo, agregar') + '</button>'); }
// Rueda de hora: 3 columnas que se deslizan (hora, minutos, a. m./p. m.); tocar un número también lo elige.
const RD = 44;
function ruedaHora(hx) { const [H, M] = String(hx || '07:00').split(':').map(Number), h12 = ((H + 11) % 12) + 1, ap = H >= 12 ? 1 : 0, mi = M >= 30 ? 1 : 0;
  const col = (k, arr, sel, lab) => '<div class="rd-col" data-k="' + k + '" data-sel="' + sel + '" role="listbox" aria-label="' + lab + '"><div class="rd-pad"></div>' + arr.map((x, i) => '<button type="button" class="rd-it" role="option" data-i="' + i + '" aria-selected="' + (i === sel) + '">' + x + '</button>').join('') + '<div class="rd-pad"></div></div>';
  return '<div class="rueda">' + col('h', Array.from({ length: 12 }, (_, i) => i + 1), h12 - 1, 'Hora') + col('m', ['00', '30'], mi, 'Minutos') + col('a', ['a. m.', 'p. m.'], ap, 'Mañana o tarde') + '</div><input type="hidden" id="wzH" value="' + hDe((H % 24) * 60 + (mi ? 30 : 0)) + '">'; }
function ruedaLeer(root) { const sel = k => +((root.querySelector('.rd-col[data-k=' + k + ']') || {}).dataset || {}).sel || 0;
  const h12 = sel('h') + 1, H = (h12 % 12) + (sel('a') ? 12 : 0); const v = hDe(H * 60 + sel('m') * 30); const i = root.querySelector('#wzH'); if (i) i.value = v; return v; }
function ruedaPoner(col, i, suave) { const n = col.querySelectorAll('.rd-it').length; i = Math.max(0, Math.min(n - 1, i)); col.dataset.sel = i; col.querySelectorAll('.rd-it').forEach((b, k) => b.setAttribute('aria-selected', String(k === i)));
  try { col.scrollTo({ top: i * RD, behavior: suave ? 'smooth' : 'auto' }); } catch (e) { col.scrollTop = i * RD; } ruedaLeer(col.closest('.wz') || document); }
function ruedaIni() { setTimeout(() => qsa('#sheet .rd-col').forEach(c => ruedaPoner(c, +c.dataset.sel || 0)), 30); }
let RD_T = 0;
document.addEventListener('scroll', e => { const c = e.target; if (!c || !c.classList || !c.classList.contains('rd-col')) return; clearTimeout(RD_T);
  RD_T = setTimeout(() => { const i = Math.round(c.scrollTop / RD); if (i !== +c.dataset.sel) { c.dataset.sel = i; c.querySelectorAll('.rd-it').forEach((b, k) => b.setAttribute('aria-selected', String(k === i))); ruedaLeer(c.closest('.wz') || document); } }, 90); }, true);
document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('.rd-it'); if (!b) return; ruedaPoner(b.closest('.rd-col'), +b.dataset.i, true); });
function wzNuevo() { Object.assign(WZ, { paso: 1, tipo: '', tx: '', hx: '', aviso: 'mensaje', id: '' }); wzPaso(); }
function wzGuardar() { const t = T(), tx = WZ.tx.trim(); if (!tx) { WZ.paso = 2; wzPaso(); return; }
  let tk = null; setApp(a => { const was = WZ.id && a.tasks.find(z => z.id === WZ.id);
    if (was) { Object.assign(was, { texto: tx, hora: WZ.hx, hasta: '', tipo: WZ.tipo || 'quiero', aviso: WZ.aviso, top: t, fecha: was.fecha || t, cuando: '' }); tk = was; }
    else { tk = { id: uidGen('t'), texto: tx, fecha: t, hora: WZ.hx, hasta: '', dura: 0, tipo: WZ.tipo || 'quiero', aviso: WZ.aviso, hecho: false, top: t, cuando: '' }; a.tasks.push(tk); } });
  const msg = avisoDe(tk); logEv((WZ.id ? 'Cambiaste ' : 'Agregaste a tu día: ') + tx); WZ.id = ''; PLAN.tab = 'dia'; planSheet(); toast(msg || 'Agregado a tu día'); }
// Aviso: mensaje y alarma llegan como recordatorio 10 min antes; calendario descarga el evento para tu calendario.
function avisoDe(tk) { if (!tk) return ''; S.rems = (S.rems || []).filter(r => { if (r.task === tk.id && !r.hecho) { del('rem', r.id); return false; } return true; });
  if (tk.aviso === 'cal') { icsDe(tk); return 'Abre el archivo para ponerlo en tu calendario'; }
  if (!tk.hora || !['mensaje', 'alarma'].includes(tk.aviso)) return '';
  const [h, m] = tk.hora.split(':').map(Number), d = L.fromYmd(tk.fecha || T()); d.setHours(h, m - 10, 0, 0);
  if (d.getTime() <= Date.now()) return 'Agregado. Ya es casi la hora, no alcanzo a avisarte';
  const r = addRem((tk.aviso === 'alarma' ? '⏰ ' : '') + tk.texto + ' a las ' + horaTx(tk.hora), d.getTime()); r.task = tk.id; if (tk.aviso === 'alarma') r.sonar = true; put('rem', r);
  return 'Te aviso a las ' + horaTx(hDe(h * 60 + m - 10)); }
function icsDe(tk) { try { const f = (tk.fecha || T()).replace(/-/g, ''), hh = (tk.hora || '').replace(':', '');
    const fin = tk.hora ? hDe(minDe(tk.hora) + (tk.dura || 60)).replace(':', '') : '';
    const ev = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Daily App//ES', 'BEGIN:VEVENT', 'UID:' + tk.id + '@dailyapp', 'DTSTAMP:' + new Date().toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z',
      tk.hora ? 'DTSTART:' + f + 'T' + hh + '00' : 'DTSTART;VALUE=DATE:' + f, tk.hora ? 'DTEND:' + f + 'T' + fin + '00' : '', 'SUMMARY:' + String(tk.texto).replace(/[\r\n,;]/g, ' '),
      tk.hora ? 'BEGIN:VALARM\r\nTRIGGER:-PT10M\r\nACTION:DISPLAY\r\nDESCRIPTION:' + String(tk.texto).replace(/[\r\n,;]/g, ' ') + '\r\nEND:VALARM' : '', 'END:VEVENT', 'END:VCALENDAR'].filter(Boolean).join('\r\n');
    const u = URL.createObjectURL(new Blob([ev], { type: 'text/calendar' })), a = document.createElement('a'); a.href = u; a.download = 'daily-' + L.norm(tk.texto).replace(/[^a-z0-9]+/g, '-').slice(0, 30) + '.ics'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000); } catch (e) {} }
// Tu día (lo que planeaste) como lista; cada fila abre los mismos pasos para cambiarla.
function planLista() { const t = T(), p = planOrden(), pend = S.app.tasks.filter(x => !x.hecho && x.top !== t && (!x.fecha || x.fecha <= t)).slice(0, 4);
  return '<div class="pl6">' + p.map(x => { const ti = PRIO[x.tipo] ? x.tipo : 'quiero', av = x.aviso && x.aviso !== 'no' && AVISOS6[x.aviso] ? ' · ' + AVISOS6[x.aviso][0].toLowerCase() : '';
    return '<div class="pl6-r"><button type="button" class="pl6-b" data-a="wzEditar" data-id="' + esc(x.id) + '"><i class="pd-' + ti + '"></i><span><b class="' + (x.hecho ? 'done' : '') + '">' + esc(x.texto) + '</b><small>' + esc(PRIO[ti][0] + av) + '</small></span><em>' + esc(x.hora ? horaTx(x.hora) : x.cuando || 'Sin hora') + '</em></button><button type="button" class="pl-x" data-a="planQuitar6" data-id="' + esc(x.id) + '" aria-label="Quitar ' + esc(x.texto) + '">×</button></div>'; }).join('') + '</div>' +
    (pend.length ? '<div class="traer"><span class="sub">De tus pendientes:</span>' + pend.map(x => '<button type="button" class="chip" data-a="planTraer" data-id="' + esc(x.id) + '">' + esc(x.texto) + '</button>').join('') + '</div>' : '') +
    '<div class="stack" style="margin-top:14px"><button type="button" class="btn gl" data-a="wzNuevo">＋ Agregar otra cosa</button><button type="button" class="btn pri" data-a="planListo">Listo, este es mi día</button><button type="button" class="btn tx" data-a="planGuia">¿Cómo planear mi día?</button></div>'; }

// Plata paso a paso: ¿cuánto? → ¿en qué? → ¿cuándo?
const PW = { paso: 1, tipo: 'Gasto', valor: 0, concepto: '', cat: 'Otros', fecha: '' };
const PW_TX = { Gasto: ['¿Cuánto gastaste?', '¿En qué fue?'], Ingreso: ['¿Cuánto te entró?', '¿De dónde vino?'], Ahorro: ['¿Cuánto ahorraste?', '¿Para qué es?'] };
function pwAbrir(tipo) { Object.assign(PW, { paso: 1, tipo, valor: 0, concepto: tipo === 'Ahorro' ? 'Ahorro' : '', cat: tipo === 'Ingreso' ? CATS_ING[0] : tipo === 'Ahorro' ? 'Ahorro' : 'Otros', fecha: T() }); pwPaso(); }
function pwPaso() { const p = PW.paso, tx = PW_TX[PW.tipo] || PW_TX.Gasto, chip = PW.valor ? wzChip('', PW.tipo + ' · ' + L.money(PW.valor) + (p === 3 && PW.concepto ? ' · ' + PW.concepto : '')) : '';
  if (p === 1) { wzAbrir(wzNav(1, 3, 'pwAtras') + wzTit(tx[0], 'Escribe solo el número.') + '<form data-form="pwValor" class="wz-f"><div class="wz-plata"><span aria-hidden="true">$</span><input id="pwV" name="v" class="wz-campo" inputmode="numeric" autocomplete="off" value="' + (PW.valor ? esc(String(PW.valor)) : '') + '" placeholder="20.000" aria-label="' + esc(tx[0]) + '"></div><p class="sub wz-msg" id="wzMsg" role="alert"></p><span class="wz-esp"></span><button class="btn pri wz-sig">Siguiente</button></form>');
    setTimeout(() => { const i = $('#pwV'); if (i) i.focus({ preventScroll: true }); }, 60); return; }
  if (p === 2) { const cats = PW.tipo === 'Ingreso' ? CATS_ING : PW.tipo === 'Ahorro' ? [] : CATS;
    wzAbrir(wzNav(2, 3, 'pwAtras') + chip + wzTit(tx[1], cats.length ? 'Una palabra y su grupo.' : 'Opcional.') + '<form data-form="pwQue" class="wz-f"><input id="pwC" name="c" class="wz-campo" maxlength="60" value="' + esc(PW.concepto) + '" placeholder="' + (PW.tipo === 'Ingreso' ? 'Ej.: sueldo' : PW.tipo === 'Ahorro' ? 'Ej.: viaje' : 'Ej.: almuerzo') + '" autocomplete="off" aria-label="' + esc(tx[1]) + '">' +
      (cats.length ? '<div class="wz-cats' + (cats.length === 3 ? ' tres' : '') + '" role="radiogroup" aria-label="Grupo">' + cats.map(c => '<label class="wz-cat"><input type="radio" name="cat" value="' + esc(c) + '"' + (PW.cat === c ? ' checked' : '') + '><span>' + esc(c) + '</span></label>').join('') + '</div>' : '') + '<span class="wz-esp"></span><button class="btn pri wz-sig">Siguiente</button></form>'); return; }
  const ay = L.ymd(L.addDays(today(), -1));
  wzAbrir(wzNav(3, 3, 'pwAtras') + chip + wzTit('¿Cuándo fue?', '') + '<div class="wz-cats tres" role="radiogroup" aria-label="Cuándo">' + [[T(), 'Hoy'], [ay, 'Ayer']].map(([v, n]) => '<button type="button" role="radio" class="wz-cat b" data-a="pwFecha" data-v="' + v + '" aria-checked="' + (PW.fecha === v) + '"><span>' + n + '</span></button>').join('') +
    '<label class="wz-cat b otra"><span class="sr">Otro día</span><input type="date" id="pwF" max="' + T() + '" value="' + (PW.fecha !== T() && PW.fecha !== ay ? esc(PW.fecha) : '') + '" aria-label="Otro día"></label></div><span class="wz-esp"></span><button type="button" class="btn pri wz-sig" data-a="pwFin">Guardar</button>'); }

// Gimnasio: aquí no hay prioridad, el entreno se hace. ¿Día o semana? → ¿qué te toca? → ¿a qué hora? → ¿cómo te aviso?
const RUT6 = ['Pecho', 'Espalda', 'Pierna', 'Superior', 'Inferior', 'Descanso'];
const DIAS6 = [[1, 'Lunes'], [2, 'Martes'], [3, 'Miércoles'], [4, 'Jueves'], [5, 'Viernes'], [6, 'Sábado'], [0, 'Domingo']];
const GW = { paso: 1, modo: 'semana', dias: {}, sel: 1, hoyR: '', hx: '06:00', aviso: 'mensaje' };
function gymAbrir() { const g = S.app.gym || {}; Object.assign(GW, { paso: 1, modo: 'semana', dias: Object.assign({ 1: 'Pecho', 2: 'Espalda', 3: 'Pierna', 4: 'Superior', 5: 'Inferior', 6: 'Descanso', 0: 'Descanso' }, g.dias || {}), sel: 1, hoyR: '', hx: g.hx || '06:00', aviso: g.aviso || 'mensaje' }); gymPaso(); }
function gymPaso() { const p = GW.paso;
  if (p === 1) return wzAbrir(wzNav(1, 4, 'gymAtras') + wzTit('¿Planeas el día o la semana?', 'Con la semana lista, cada día solo confirmas.') + '<div class="wz-prio"><button type="button" class="wz-pr cor" data-a="gymModo" data-v="semana"><i></i><b>La semana</b><span class="tag6">Recomendado</span></button><button type="button" class="wz-pr gris" data-a="gymModo" data-v="hoy"><i></i><b>Solo hoy</b><span>Para un día suelto</span></button></div>');
  if (p === 2) { if (GW.modo === 'hoy') return wzAbrir(wzNav(2, 4, 'gymAtras') + wzTit('¿Qué te toca hoy?', 'Toca uno.') + '<div class="wz-cats tres g6">' + RUT6.filter(r => r !== 'Descanso').map(r => '<button type="button" class="wz-cat b" data-a="gymRut" data-v="' + r + '" aria-pressed="' + (GW.hoyR === r) + '"><span>' + r + '</span></button>').join('') + '</div><span class="wz-esp"></span><button type="button" class="btn pri wz-sig" data-a="gymSig">Siguiente</button>');
    return wzAbrir(wzNav(2, 4, 'gymAtras') + wzTit('¿Qué te toca cada día?', 'Toca un día y elige abajo.') + '<div class="gym-dias">' + DIAS6.map(([k, n]) => '<button type="button" class="gym-d" data-a="gymDia" data-v="' + k + '" aria-pressed="' + (GW.sel === k) + '"><b>' + n + '</b><span>' + esc(GW.dias[k] || 'Descanso') + '</span></button>').join('') + '</div>' +
      '<div class="wz-cats tres g6" role="group" aria-label="Rutina del ' + esc(DIAS6.find(d => d[0] === GW.sel)[1]) + '">' + RUT6.map(r => '<button type="button" class="wz-cat b" data-a="gymRut" data-v="' + r + '" aria-pressed="' + (GW.dias[GW.sel] === r) + '"><span>' + r + '</span></button>').join('') + '</div><span class="wz-esp"></span><button type="button" class="btn pri wz-sig" data-a="gymSig">Siguiente</button>'); }
  if (p === 3) { wzAbrir(wzNav(3, 4, 'gymAtras') + wzChip('', GW.modo === 'hoy' ? 'Hoy · ' + GW.hoyR : gymDiasN(GW.dias) + ' días de entreno') + wzTit('¿A qué hora entrenas?', GW.modo === 'hoy' ? '' : 'La misma hora todos los días.') + ruedaHora(GW.hx) + '<span class="wz-esp"></span><button type="button" class="btn pri wz-sig" data-a="gymHora">Siguiente</button>'); ruedaIni(); return; }
  wzAbrir(wzNav(4, 4, 'gymAtras') + wzChip('', (GW.modo === 'hoy' ? GW.hoyR : gymDiasN(GW.dias) + ' días') + ' · ' + horaTx(GW.hx)) + wzTit('¿Cómo te aviso?', 'A la hora te escribo y respondes con un toque.') +
    '<div class="wz-op" role="radiogroup" aria-label="Cómo te aviso">' + ['mensaje', 'alarma', 'no'].map(k => '<button type="button" role="radio" class="wz-o" data-a="gymAviso" data-v="' + k + '" aria-checked="' + (GW.aviso === k) + '"><span class="wz-ic">' + SVG6[k] + '</span><b>' + AVISOS6[k][0] + '</b><span>' + (k === 'mensaje' ? 'Con botones para responder' : k === 'alarma' ? 'Suena a la hora' : 'Lo veo en la app') + '</span></button>').join('') + '</div><span class="wz-esp"></span><button type="button" class="btn pri wz-sig" data-a="gymFin">' + (GW.modo === 'hoy' ? 'Guardar' : 'Guardar mi semana') + '</button>'); }
const gymDiasN = dias => Object.values(dias || {}).filter(r => r && r !== 'Descanso').length;
function gymHoy() { const g = S.app.gym; if (!g) return null; const t = T();
  if (g.hoy && g.hoy.fecha === t) return { r: g.hoy.r, hx: g.hoy.hx || g.hx };
  const r = (g.dias || {})[today().getDay()]; return r && r !== 'Descanso' ? { r, hx: g.hx } : null; }
const gymRes = () => ((S.app.gym || {}).res || {})[T()];
function gymSemana() { const g = S.app.gym || {}, d = today(), lun = L.addDays(d, -((d.getDay() + 6) % 7)); let plan = 0, hechos = 0;
  for (let i = 0; i < 7; i++) { const x = L.addDays(lun, i), k = L.ymd(x), r = g.hoy && g.hoy.fecha === k ? g.hoy.r : (g.dias || {})[x.getDay()], h = S.app.habits[k] || {}; if (r && r !== 'Descanso') plan++; if (h.entreno) hechos++; }
  return { plan, hechos: Math.min(hechos, Math.max(plan, hechos)) }; }
function gymAvisoHoy() { const g = S.app.gym, gh = gymHoy(); if (!g || !gh || g.aviso === 'no' || gymRes()) return;
  const t = T(); if ((S.rems || []).some(r => r.gym === t && !r.hecho)) return; const [h, m] = gh.hx.split(':').map(Number), d = today(); d.setHours(h, m, 0, 0); if (d.getTime() <= Date.now()) return;
  const r = addRem((g.aviso === 'alarma' ? '⏰ ' : '') + 'Hoy te toca ' + gh.r.toLowerCase() + ' a las ' + horaTx(gh.hx), d.getTime()); r.gym = t; if (g.aviso === 'alarma') r.sonar = true; put('rem', r); }
// La tarjeta tipo chat: «Daniel, son las 6:00. Hoy te toca pecho. ¿Cómo vas?» con 3 botones.
function gymCard(siempre) { const gh = gymHoy(); if (!gh) return ''; const res = gymRes(), ahora = Date.now(), [h, m] = gh.hx.split(':').map(Number), d = today(); d.setHours(h, m, 0, 0);
  const apl = res && typeof res === 'object' && res.apl; if (!siempre && (res && !apl || ahora < d.getTime() - 30 * 6e4 || apl && ahora < apl)) return '';
  const nm = myFirst(), ya = ahora >= d.getTime(), sem = gymSemana();
  if (res === 'si') return '<div class="g card gym-c ok"><span class="sub">Gimnasio · hoy</span><p class="gym-tx">¡Eso! Cumpliste con ' + esc(gh.r.toLowerCase()) + '. Van ' + sem.hechos + ' de ' + sem.plan + ' entrenos esta semana.</p></div>';
  if (res === 'no') return '<div class="g card gym-c"><span class="sub">Gimnasio · hoy</span><p class="gym-tx">Hoy no se pudo. Mañana seguimos.</p><button class="btn tx sm" data-a="gymDeshacer">Cambiar</button></div>';
  return '<div class="g card gym-c"><span class="sub">Gimnasio · ' + esc(horaTx(gh.hx)) + '</span><p class="gym-tx">' + (ya || apl ? esc((nm ? nm + ', son' : 'Son') + ' las ' + horaTx(hm2(new Date(apl || d.getTime())))).replace(/\.$/, '') + '. Hoy te toca ' + esc(gh.r.toLowerCase()) + '. ¿Cómo vas?' : 'Hoy te toca ' + esc(gh.r.toLowerCase()) + ' a las ' + esc(horaTx(gh.hx)) + '.') + '</p>' +
    '<div class="gym-acc"><button class="btn pri sm" data-a="gymSi">Ya estoy allá</button><button class="btn gl sm" data-a="gymAplazo">Lo aplazo 30 min</button><button class="btn gl sm" data-a="gymNo">Hoy no</button></div></div>'; }
function gymMarcar(v) { const t = T(); setApp(a => { a.gym = Object.assign({}, a.gym); a.gym.res = Object.assign({}, a.gym.res, { [t]: v }); const ks = Object.keys(a.gym.res).sort(); while (ks.length > 60) delete a.gym.res[ks.shift()]; });
  if (v === 'si') { habSet(t, h => { h.entreno = true; }); } S.rems = (S.rems || []).filter(r => { if (r.gym === t && !r.hecho) { del('rem', r.id); return false; } return true; }); }

// Carita: un circulito a la derecha del saludo. Al tocarlo sale una barra vertical de caritas; la elegida brilla durante el día.
const caraHoy = () => { const h = hab(T()); return h.ahora || (today().getHours() >= 18 && h.fin) || h.ini || 0; };
function caraBtn() { const h = hab(T()), v = caraHoy(); if (!v) return '<button class="cara6" data-a="caraAbrir" aria-label="¿Cómo te sientes? Toca para elegir"><span aria-hidden="true">🙂</span><i aria-hidden="true">?</i></button>';
  const desde = h.caraAt || Date.now(), b = Math.min(1, Math.max(0, (Date.now() - desde) / (10 * 36e5))) * .7 + .3;
  return '<button class="cara6 on" style="--b:' + b.toFixed(2) + '" data-a="caraAbrir" aria-label="Te sientes ' + esc(CARAS[v - 1][2].toLowerCase()) + '. Toca para cambiar"><span aria-hidden="true">' + CARAS[v - 1][1] + '</span></button>'; }
function caraAbrir() { caraCerrar(); const v = caraHoy() || 3, orden = [5, 4, 3, 2, 1], b = $('.cara6'), r = b ? b.getBoundingClientRect() : { top: 80, right: innerWidth - 16, bottom: 120 };
  const el = document.createElement('div'); el.id = 'caraCapa'; el.className = 'cara-capa';
  el.innerHTML = '<div class="cara-fondo" data-a="caraCerrar"></div><div class="cara-bar" role="dialog" aria-label="¿Cómo te sientes?" style="top:' + Math.max(8, Math.round(r.top - 2 * 60)) + 'px;right:' + Math.max(8, Math.round(document.body.getBoundingClientRect().right - r.right - 10)) + 'px"><div class="cara-col" data-sel="' + orden.indexOf(v) + '"><div class="cara-pad"></div>' + orden.map(n => '<button class="cara-it" data-a="caraSel" data-v="' + n + '" aria-label="' + CARAS[n - 1][2] + '" aria-pressed="' + (n === v) + '">' + CARAS[n - 1][1] + '</button>').join('') + '<div class="cara-pad"></div></div><small>¿Cómo te sientes?</small></div>';
  document.body.appendChild(el); const c = el.querySelector('.cara-col'); c.scrollTop = orden.indexOf(v) * 60; setTimeout(() => { c.scrollTop = orden.indexOf(v) * 60; const s = el.querySelector('[aria-pressed=true]'); if (s) s.focus({ preventScroll: true }); }, 20); }
function caraCerrar() { const el = $('#caraCapa'); if (el) el.remove(); const p = $('#caraPreg'); if (p) p.remove(); }
function caraSel(n) { if (!CARAS[n - 1]) return; const tarde = today().getHours() >= 18, h0 = hab(T());
  habSet(T(), h => { h.ahora = n; h.caraAt = Date.now(); if (!h.ini && !tarde) { h.ini = n; h.animo = CARA_A_ANIMO[n]; } if (tarde) h.fin = n; });
  { const e = emoSp(); if (e) setDaily(e.id, blkOf(e, 'mood').id, T(), CARA_A_ANIMO[n]); }
  caraCerrar(); logEv('Cómo te sientes: ' + CARAS[n - 1][2]); render(); if (tarde && n <= 2) notaSheet(); else toast(CARAS[n - 1][1] + ' Anotado'); }
// De vez en cuando (máx. 2 al día, 3 h después) pregunta si sigues igual. Se va sola si no respondes.
function caraPregTick() { if (window.DA_SIN_BURBUJA || !S.app || route() !== '' && route() !== 'home') return; const h = hab(T()), t = T(), n = +(lsGet('da-cara-n-' + t) || 0), ult = +(lsGet('da-cara-ult') || 0);
  if (!h.ahora || n >= 2 || Date.now() - (h.caraAt || 0) < 3 * 36e5 || Date.now() - ult < 3 * 36e5 || $('#shade').classList.contains('open') || $('#caraPreg') || $('#caraCapa') || document.activeElement && /INPUT|TEXTAREA/.test(document.activeElement.tagName)) return;
  caraPregar(); lsSet('da-cara-n-' + t, String(n + 1)); lsSet('da-cara-ult', String(Date.now())); }
function caraPregar() { const b = $('.cara6'); if (!b) return; const r = b.getBoundingClientRect(), el = document.createElement('div'); el.id = 'caraPreg'; el.className = 'cara-preg'; el.style.top = Math.round(r.bottom + 10) + 'px'; el.style.right = Math.max(8, Math.round(document.body.getBoundingClientRect().right - r.right)) + 'px';
  el.innerHTML = '<p>¿Sigues así o cambió algo?</p><div class="gym-acc"><button class="btn gl sm" data-a="caraPreg" data-v="1">Mejor</button><button class="btn gl sm" data-a="caraPreg" data-v="0">Igual</button><button class="btn gl sm" data-a="caraPreg" data-v="-1">Peor</button></div>';
  document.body.appendChild(el); setTimeout(() => { if (el.parentNode) el.remove(); }, 15e3); }
setInterval(caraPregTick, 60e3);
window.DA_CARA_PREG = () => caraPregar();

// Gota: tu compañero en el chat. Por ahora responde con frases de ejemplo y anota lo que dices (plata, entreno, agua, cómo te sientes).
const GOTA_UNDO = {};
const CRISIS = /(suicid|matarme|quitarme la vida|no quiero vivir|hacerme dano|cortarme|me quiero morir|quiero morirme|acabar con todo|no vale la pena vivir)/;
const SENTIR = [[/(feliz|contento|contenta|muy bien|genial|super bien|excelente)/, 5], [/(\bbien\b|tranquil|relajad)/, 4], [/(normal|mas o menos|regular|meh)/, 3], [/(cansad|agotad|sin energia|con sueno)/, 3], [/(triste|mal\b|aburrid|sol[oa]\b|desanimad)/, 2], [/(estresad|ansios|preocupad|abrumad|bravo|enojad|rabia)/, 2]];
const GOTA_OK = ['¡Bien ahí! Ya lo anoté.', 'Listo, anotado.', 'Hecho. Quedó guardado.'];
const gotaHola = () => 'Hola' + (myFirst() ? ', ' + myFirst() : '') + '. ¿Cómo va el día?';
function vGota() { const ms = (S.app.gota || []).slice(-40), lista = ms.length ? ms : [{ de: 'g', tx: gotaHola() }];
  return '<div class="top"><a class="ib g" href="#" aria-label="Volver al inicio">' + ic('back') + '</a><span class="gota-q"><span class="ava6" aria-hidden="true">G</span><span><b>Gota</b><small>Tu compañero · modo prueba, aún sin IA</small></span></span><span style="width:44px"></span></div>' +
    '<div class="gota-chat" id="gotaChat" aria-live="polite">' + lista.map(m => '<div class="bu6 ' + (m.de === 'yo' ? 'yo' : 'ia') + '">' + esc(m.tx) + '</div>' + (m.ayuda ? '<div class="g card gota-ayuda"><b>Si estás en peligro ahora</b><span class="sub">Llama al 123 (emergencias en Colombia). En Bogotá también está la Línea 106. Busca hoy a alguien de confianza y cuéntale.</span><a class="btn pri sm" href="tel:123">Llamar al 123</a></div>' : '') + (m.cards || []).map(c => '<div class="tarj6"><span class="ok">✓</span><span>' + esc(c.tx) + '</span>' + (c.u && GOTA_UNDO[c.u] ? '<button class="btn tx sm" data-a="gotaDeshacer" data-v="' + esc(c.u) + '">Deshacer</button>' : c.deshecho ? '<span class="sub">deshecho</span>' : '') + '</div>').join('')).join('') + '</div>' +
    '<div class="cap gota-cap"><form data-form="gotaMsg" class="g gota-f" autocomplete="off"><label class="sr" for="gotaIn">Escríbele a Gota</label><input id="gotaIn" name="m" maxlength="400" placeholder="Cuéntame en pocas palabras…" enterkeyhint="send" autocapitalize="sentences"><button class="btn pri send" aria-label="Enviar">' + SVG6.enviar + '</button></form></div>'; }
function gotaPartes(tx) { const util = it => it && (it.kind === 'mov' && +it.valor > 0 || it.kind === 'habit' || it.kind === 'saldo');
  let todo = []; try { todo = L.parse(tx, today()).filter(util); } catch (e) {}
  const trozos = tx.split(/\s*(?:,|;|\.\s|\sy\s|\stambién\s)\s*/i).map(s => s.trim()).filter(s => s.length > 1);
  if (trozos.length > 1) { let partes = []; for (const s of trozos) { try { partes = partes.concat(L.parse(s, today()).filter(util)); } catch (e) {} } if (partes.length > todo.length) todo = partes; }
  return todo; }
async function gotaResponde(tx) { const n = L.norm(tx), out = { de: 'g', tx: '', cards: [] };
  if (CRISIS.test(n)) { out.tx = 'Gracias por contármelo. Tu vida importa y mereces ayuda ahora mismo. No tienes que pasar por esto sin compañía.'; out.ayuda = true; return out; }
  const items = gotaPartes(tx); let anoto = false;
  if (items.length) { S.pend = items; S.pendSilencio = true; await savePend(); const r = S.pendSilencio; S.pendSilencio = null;
    if (r && r.made && items.some(it => it.kind === 'habit' && it.entreno && (!it.fecha || it.fecha === T())) && gymHoy() && !gymRes()) gymMarcar('si');
    if (r && r.made) { anoto = true; const u = 'u' + Date.now().toString(36); GOTA_UNDO[u] = r.undo; r.lines.forEach((l, i) => { const it = items[i], mv = it && it.kind === 'mov' && +it.valor > 0;
      const tx = mv ? (it.tipo === 'Gasto' ? '−' : '+') + L.money(+it.valor) + (it.cat && it.cat !== 'Otros' ? ' · ' + it.cat : it.concepto ? ' · ' + it.concepto : '') + (it.fecha && it.fecha !== T() ? ' (' + L.longDate(L.fromYmd(it.fecha)) + ')' : '')
        : it && it.kind === 'habit' ? [it.entreno ? 'entreno de hoy' : '', it.agua ? it.agua + (it.agua === 1 ? ' vaso' : ' vasos') + ' de agua' : '', it.pasos ? it.pasos + ' pasos' : '', it.km ? it.km + ' km' : ''].filter(Boolean).join(', ') || 'Movimiento'
        : l.t.replace(/^[^\wÁÉÍÓÚáéíóúñ$+−-]+\s*/, '') + (l.s && !/^Actualizado/.test(l.s) ? ' · ' + l.s : '');
      out.cards.push({ tx: 'Anoté ' + tx, u: i === 0 ? u : '' }); }); } }
  let sent = 0; for (const [re, v] of SENTIR) if (re.test(n)) { sent = v; break; }
  if (sent && /(me siento|estoy|ando|sigo|me encuentro|hoy)/.test(n)) { const tarde = today().getHours() >= 18; habSet(T(), h => { h.ahora = sent; h.caraAt = Date.now(); if (!h.ini && !tarde) { h.ini = sent; h.animo = CARA_A_ANIMO[sent]; } if (tarde) h.fin = sent; }); out.cards.push({ tx: 'Anoté cómo te sientes: ' + CARAS[sent - 1][1] }); }
  const partes = [];
  if (anoto) partes.push(GOTA_OK[(S.app.gota || []).length % GOTA_OK.length]);
  if (sent) partes.push(/cansad|agotad|sueno/.test(n) ? (anoto ? 'Descansa un rato.' : 'Normal después de un día así.') + ' ¿Dormiste bien anoche?' : sent <= 2 ? (/(estresad|ansios|preocupad|abrumad)/.test(n) ? 'Respira un momento. ¿Qué es lo que más te pesa hoy?' : 'Lo siento. ¿Quieres contarme qué pasó?') : sent >= 4 ? '¡Qué bueno! ¿Qué te tiene así?' : '¿Algo que te ayude a que mejore?');
  if (!partes.length) { if (/(cuanto me queda|cuanta plata|cuanto tengo|cuanto puedo gastar)/.test(n)) { const o = plataOrden(L.budget(S.app, S.movs, today())); partes.push(o.entro || o.queda ? 'Te quedan ' + L.money(o.queda) + ' este mes. Puedes gastar ' + L.money(o.porDia) + ' al día.' : 'Aún no sé cuánto te entró este mes. Dime «me pagaron» y el valor.'); }
    else if (/(que tengo hoy|mi dia|que me toca|mi plan)/.test(n)) { const p = planOrden().filter(x => !x.hecho); partes.push(p.length ? 'Hoy: ' + p.slice(0, 4).map(x => x.texto + (x.hora ? ' ' + horaTx(x.hora) : '')).join(', ') + '.' : 'Hoy no tienes nada planeado. ¿Planeamos tu día?'); }
    else if (/^(hola|buenas|buenos dias|buenas tardes|buenas noches|hey|que mas|q mas)\b/.test(n)) partes.push('Hola' + (myFirst() ? ', ' + myFirst() : '') + '. ¿Cómo vas?');
    else if (/(gracias|grax|te quiero|eres lo maximo)/.test(n)) partes.push('Con gusto. Aquí estoy.');
    else if (/(consejo|que hago|ayudame|no se que hacer)/.test(n)) partes.push('Empieza por lo más pequeño de tu día. Una cosa a la vez.');
    else partes.push('Te leo. Si quieres que anote algo, dímelo con el valor o la hora.'); }
  out.tx = partes.join(' '); return out; }
function gotaBajar() { setTimeout(() => { const c = $('#gotaChat'); if (c) { const u = c.lastElementChild; if (u && u.scrollIntoView) u.scrollIntoView({ block: 'end' }); } }, 30); }

const A = {
  openSettings: settingsSheet, closeSheet, openSug: sugSheet, review: reviewSheet, openMsg: msgSheet, onboard: () => { S.need = null; onboardSheet(); }, addSpaceSheet,
  pairSheet, feedbackSheet, passSheet, saldoSheet, ideasSheet, ideaSheet, planSheet: () => { PLAN.tab = 'dia'; PLAN.n = 0; planSheet(); }, planGuia, avatarSheet, avisosSheet,
  planTab: (id, v) => { const k = leerFilas(); PLAN.tab = v; planSheet(v === 'dia' ? k : null); },
  planAdd: () => { const q = $('#plNuevo'), tx = q ? q.value.trim().slice(0, 80) : ''; if (!tx) { if (q) q.focus(); return; } const k = leerFilas() || []; if (k.length >= 12) return;
    k.push({ tx, mo: '', hx: '', du: 0, ti: k.length ? 'quiero' : 'si', id: '' }); planSheet(k); },
  planQuitar: (id, v) => { const k = leerFilas() || [], n = +v; const f = $('#sheet form[data-form=planDia]'), tx = f && f.querySelector('[name=tx' + n + ']'); const i = k.findIndex(x => tx && x.tx === tx.value.trim()); if (i >= 0) k.splice(i, 1); planSheet(k); },
  cara: (id, v) => { const cual = String(v).charAt(0), n = +String(v).slice(1); if (!CARAS[n - 1]) return;
    habSet(T(), h => { if (cual === 'f') { h.fin = n; } else { h.ini = n; h.animo = CARA_A_ANIMO[n]; } });
    if (cual === 'i') { const e = emoSp(); if (e) setDaily(e.id, blkOf(e, 'mood').id, T(), CARA_A_ANIMO[n]); }
    logEv((cual === 'f' ? 'Terminaste el día: ' : 'Empezaste el día: ') + CARAS[n - 1][2]);
    if (cual === 'f' && n <= 2) notaSheet(); else toast(CARAS[n - 1][1] + ' Anotado'); },
  animoHoy: (id, v) => { if (!ANIMO[v]) return; const e = emoSp(); S.animoEdit = false; if (e) { setDaily(e.id, blkOf(e, 'mood').id, T(), v); render(); } else habSet(T(), h => { h.animo = v; }); logEv('Ánimo de hoy: ' + ANIMO[v][2]); toast(ANIMO[v][1] + ' Anotado: ' + ANIMO[v][2].toLowerCase()); },
  animoCambiar: () => { S.animoEdit = true; render(); },
  planTraer: id => { const t = T(); setApp(a => { const x = a.tasks.find(z => z.id === id); if (x) { x.top = t; if (!x.tipo) x.tipo = 'quiero'; } }); planSheet(); },
  wzAtras: () => { if (WZ.paso <= 1) { if (planOrden().length) planSheet(); else closeSheet(); return; } WZ.paso--; wzPaso(); },
  wzPrio: (id, v) => { if (!PRIO[v]) return; WZ.tipo = v; WZ.paso = 2; wzPaso(); },
  wzSug: (id, v) => { WZ.tx = String(v || '').slice(0, 80); WZ.paso = 3; wzPaso(); },
  wzHora: (id, v) => { WZ.hx = v === 'rueda' ? (($('#wzH') || {}).value || '') : ''; WZ.paso = 4; wzPaso(); },
  wzAviso: (id, v) => { if (!AVISOS6[v]) return; WZ.aviso = v; qsa('#sheet .wz-o').forEach(b => b.setAttribute('aria-checked', String(b.dataset.v === v))); },
  wzFin: () => wzGuardar(),
  wzNuevo: () => wzNuevo(),
  wzEditar: id => { const x = S.app.tasks.find(z => z.id === id); if (!x) return; Object.assign(WZ, { paso: 1, tipo: PRIO[x.tipo] ? x.tipo : 'quiero', tx: x.texto, hx: x.hora || '', aviso: x.aviso || (x.hora ? 'mensaje' : 'no'), id: x.id }); wzPaso(); },
  planQuitar6: id => { setApp(a => { const x = a.tasks.find(z => z.id === id); if (x) x.top = ''; }); S.rems = (S.rems || []).filter(r => { if (r.task === id && !r.hecho) { del('rem', r.id); return false; } return true; }); planSheet(); },
  planListo: () => { const t = T(); setApp(a => { a.planAt = Object.assign({}, a.planAt); if (!a.planAt[t]) a.planAt[t] = Date.now(); const ks = Object.keys(a.planAt).sort(); while (ks.length > 90) delete a.planAt[ks.shift()]; }); logEv('Planeaste tu día'); closeSheet(); render(); toast('Tu día quedó planeado'); },
  pwAtras: () => { if (PW.paso <= 1) { closeSheet(); return; } PW.paso--; pwPaso(); },
  pwFecha: (id, v) => { PW.fecha = v; const f = $('#pwF'); if (f) f.value = ''; qsa('#sheet [data-a=pwFecha]').forEach(b => b.setAttribute('aria-checked', String(b.dataset.v === v))); },
  pwFin: () => { const f = $('#pwF'); if (f && f.value) PW.fecha = f.value; S.pend = [{ kind: 'mov', tipo: PW.tipo, valor: PW.valor, concepto: PW.concepto || (PW.tipo === 'Gasto' ? PW.cat : PW.tipo), cat: PW.cat, medio: '', fecha: PW.fecha || T() }]; savePend(); },
  gymAbrir: () => gymAbrir(),
  gymAtras: () => { if (GW.paso <= 1) { closeSheet(); return; } GW.paso = GW.paso === 3 && GW.modo === 'hoy' ? 2 : GW.paso - 1; gymPaso(); },
  gymModo: (id, v) => { GW.modo = v === 'hoy' ? 'hoy' : 'semana'; GW.paso = 2; gymPaso(); },
  gymDia: (id, v) => { GW.sel = +v; gymPaso(); },
  gymRut: (id, v) => { if (!RUT6.includes(v)) return; if (GW.modo === 'hoy') GW.hoyR = v; else { GW.dias[GW.sel] = v; const i = DIAS6.findIndex(d => d[0] === GW.sel); if (i < 6) GW.sel = DIAS6[i + 1][0]; } gymPaso(); },
  gymSig: () => { if (GW.modo === 'hoy' && !GW.hoyR) { toast('Toca qué te toca hoy'); return; } if (GW.modo === 'semana' && !gymDiasN(GW.dias)) { toast('Elige al menos un día de entreno'); return; } GW.paso = 3; gymPaso(); },
  gymHora: () => { GW.hx = (($('#wzH') || {}).value) || GW.hx; GW.paso = 4; gymPaso(); },
  gymAviso: (id, v) => { if (!['mensaje', 'alarma', 'no'].includes(v)) return; GW.aviso = v; qsa('#sheet .wz-o').forEach(b => b.setAttribute('aria-checked', String(b.dataset.v === v))); },
  gymFin: () => { const t = T(); setApp(a => { const g = Object.assign({}, a.gym); if (GW.modo === 'hoy') g.hoy = { fecha: t, r: GW.hoyR, hx: GW.hx }; else { g.dias = Object.assign({}, GW.dias); g.hx = GW.hx; g.hoy = null; } if (!g.hx) g.hx = GW.hx; g.aviso = GW.aviso; a.gym = g; });
    S.rems = (S.rems || []).filter(r => { if (r.gym === t && !r.hecho) { del('rem', r.id); return false; } return true; }); gymAvisoHoy(); logEv(GW.modo === 'hoy' ? 'Planeaste el gimnasio de hoy' : 'Planeaste tu semana de entreno'); closeSheet(); render(); toast(GW.modo === 'hoy' ? 'Listo, hoy te toca ' + GW.hoyR.toLowerCase() : 'Tu semana de entreno quedó lista'); },
  gymSi: () => { gymMarcar('si'); const w = gymSemana(); logEv('Fuiste al gimnasio'); render(); toast('¡Eso! Van ' + w.hechos + ' de ' + w.plan + ' entrenos esta semana'); },
  gymNo: () => { gymMarcar('no'); render(); toast('Hoy no. Mañana seguimos'); },
  gymAplazo: () => { const t = T(), at = Date.now() + 30 * 6e4; setApp(a => { a.gym = Object.assign({}, a.gym); a.gym.res = Object.assign({}, a.gym.res, { [t]: { apl: at } }); }); const gh = gymHoy();
    if (gh && (S.app.gym.aviso || 'mensaje') !== 'no') { const r = addRem('Hoy te toca ' + gh.r.toLowerCase() + ' (lo aplazaste)', at); r.gym = t; put('rem', r); } render(); toast('Te escribo de nuevo a las ' + horaTx(hm2(new Date(at)))); },
  gymDeshacer: () => { const t = T(); setApp(a => { if (a.gym && a.gym.res) { a.gym = Object.assign({}, a.gym); a.gym.res = Object.assign({}, a.gym.res); delete a.gym.res[t]; } }); render(); },
  caraAbrir: () => caraAbrir(), caraCerrar: () => caraCerrar(), caraSel: (id, v) => caraSel(+v),
  caraPreg: (id, v) => { const n = caraHoy() || 3, d = +v; caraCerrar(); if (d) caraSel(Math.max(1, Math.min(5, n + d))); else { habSet(T(), h => { h.caraAt = Date.now(); }); toast('Bien, sigues igual'); } },
  gotaDeshacer: (id, v) => { const f = GOTA_UNDO[v]; if (!f) return; delete GOTA_UNDO[v]; f(); setApp(a => { (a.gota || []).forEach(m => (m.cards || []).forEach(c => { if (c.u === v) { c.u = ''; c.deshecho = true; } })); }); toast('Deshecho'); gotaBajar(); },
  retomarNo: () => { lsSet('da-ret-no', T()); render(); },
  retomarSi: () => { lsSet('da-ret-no', T()); if (!planDeHoy().length) { render(); PLAN.tab = 'dia'; planSheet(); } else { habSet(T(), h => { h.agua = (h.agua || 0) + 1; }); toast('Un vaso de agua: ya volviste'); } },
  payNow: (id, v) => payNow(v, id),
  remIn: (id, v, b) => { const x = S.pend[+b.dataset.i]; if (!x) return; x.at = Date.now() + (+v) * 60000; x.atLocal = ''; x.auto = false; confirmSheet(); },
  remQuick: (id, v) => { const i = $('#remTxt'); const t = i ? i.value.trim() : ''; if (!t) { toast('Escribe primero qué te recuerdo.'); i && i.focus(); return; } remSaved(addRem(t, Date.now() + (+v) * 60000)); },
  remDone: id => remDone(id), remSnooze: (id, v) => remSnooze(id, v),
  remUndo: id => { const r = findRem(id); if (!r) return; r.hecho = false; delete r.hechoAt; if (r.at < Date.now()) r.at = Date.now() + 10 * 60000; put('rem', r); render(); toast('Reabierto: te aviso ' + fmtAt(r.at)); },
  remClearDone: () => { const gone = S.rems.filter(r => r.hecho); S.rems = S.rems.filter(r => !r.hecho); for (const r of gone) del('rem', r.id); render(); toast(gone.length + (gone.length === 1 ? ' recordatorio borrado' : ' recordatorios borrados'), 'Deshacer', () => { for (const r of gone) { S.rems.push(r); put('rem', r); } render(); }); },
  pushOn: () => enablePush(), pushTest: () => pushTest(),
  savedUndo: () => { const u = S.savedUndo; savedHide(); if (u) { u(); toast('Cancelado. No se guardó nada.'); } }, savedClose: () => savedHide(),
  plRapido: (id, v) => { const t = T(), k = v || 'gasto'; if (k === 'gasto' || k === 'ingreso' || k === 'ahorro') { pwAbrir(k === 'ingreso' ? 'Ingreso' : k === 'ahorro' ? 'Ahorro' : 'Gasto'); return; }
    const x = k === 'ingreso' ? { kind: 'mov', tipo: 'Ingreso', valor: '', concepto: '', cat: CATS_ING[0], medio: '', fecha: t } : k === 'ahorro' ? { kind: 'mov', tipo: 'Ahorro', valor: '', concepto: 'Ahorro', cat: 'Ahorro', medio: '', fecha: t }
      : k === 'deuda' ? { kind: 'deuda', dir: 'debo', quien: '', valor: '', fecha: '', cuota: '' } : k === 'pago' ? { kind: 'pago', nombre: '', valor: '', fecha: t, cat: 'Otros' } : { kind: 'mov', tipo: 'Gasto', valor: '', concepto: '', cat: 'Otros', medio: '', fecha: t };
    S.pend = [x]; confirmSheet(); setTimeout(() => { const i = $('#sheet [data-k=valor]'); if (i) i.focus(); }, 60); },
  plTab: (id, v) => { closeSheet(); PL.tab = v || 'resumen'; if (route() !== 'plata') location.hash = 'plata'; else render(); },
  plDia: (id, v) => { PL.dia = v; PL.q = ''; render({ force: true }); },
  delDeuda: id => { const x = (S.app.deudas || []).find(z => z.id === id); if (!x) return; S.app.deudas = S.app.deudas.filter(z => z.id !== id); saveApp(); logEv('Borraste la deuda con ' + x.quien); render();
    toast('Borré la deuda con ' + x.quien, 'Deshacer', () => { S.app.deudas.push(x); saveApp(); render(); }); },
  dictar: (id, v) => { closeSheet(); const i = $('#capIn'); if (!i || i.disabled) return; i.value = v || ''; i.focus(); try { i.setSelectionRange(i.value.length, i.value.length); } catch (e) {} const m = $('#micBtn'); if (m && !m.hidden) { m.classList.add('pulse'); setTimeout(() => m.classList.remove('pulse'), 4200); } },
  cuadroSheet: (id, v) => cuadroSheet(v),
  setCuadro: (id, v) => { const [k, t] = String(v).split(':'); if (!ladoTx[k]) return; closeSheet(); setApp(a => { a.home.cards = Object.assign({}, a.home.cards, { [k]: t }); if (t === 'insp') a.msg.on = true; }); toast(t === 'vacio' ? 'Listo, quedó vacío.' : 'Listo, quedó fijo hasta que lo cambies.'); },
  homeSheet: () => homeSheet(), notifSheet: () => notifSheet(), siriSheet: () => siriSheet(),
  siriKey: async () => { try { await newLlave(); toast('Llave creada'); siriSheet(); } catch (e) { toast('No se pudo crear la llave. Revisa tu conexión.'); } },
  siriRotate: async () => { try { await newLlave(); toast('Llave nueva lista. Cambia el enlace en tus atajos y calendario.'); siriSheet(); } catch (e) { toast('No se pudo cambiar la llave. Revisa tu conexión.'); } },
  siriDrop: async () => { try { await window.SD_CLOUD.dropKey(); try { localStorage.removeItem(LLAVE_LS); } catch (e) {} toast('Llave quitada: tus atajos y el calendario dejan de funcionar.'); siriSheet(); } catch (e) { toast('No se pudo quitar. Revisa tu conexión.'); } },
  siriCal: async () => { try { const cal = await window.SD_CLOUD.makeCalKey(); if (!cal) { toast('No encontré tu llave. Crea una nueva.'); return; } try { localStorage.setItem(LLAVE_LS, JSON.stringify({ uid: S.uid, key: '', cal, at: Date.now() })); } catch (e) {} toast('Listo: widget y calendario activados'); siriSheet(); } catch (e) { toast('No se pudo. Revisa tu conexión.'); } },
  siriWidget: async () => { const k = llave(); if (!k) return; const code = widgetCode(k); if (!code) { toast('Un segundo… vuelve a tocar'); return; }
    try { await navigator.clipboard.writeText(code); toast('Código copiado. Ahora ábrelo en Scriptable'); } catch (e) { toast('No se pudo copiar. Intenta otra vez'); } },
  siriCopy: async (id, v) => { const k = llave(); if (!k) return; const u = v === 'cal' ? apiUrl('cal', k.cal) : apiUrl(v === 'hoy' ? 'hoy' : 'anotar', k.key); try { await navigator.clipboard.writeText(u); toast('Enlace copiado'); } catch (e) { toast(u); } },
  pushNudge: () => { savedHide(); enablePush(); },
  rachaSheet: () => rachaSheet(),
  celebraOk: () => celebraClose(),
  celebraRacha: () => { CELEB = []; celebraClose(); rachaSheet(); },
  catFix: (id, v) => { const m = S.movs.find(z => z.id === id); if (!m || !CATS.includes(v)) return; const old = m.cat || 'Otros';
    m.cat = v; if (!m.concepto || m.concepto === old || L.norm(m.concepto) === 'otros') m.concepto = v; if (m.tipo === 'Gasto') m.bolsillo = L.BOLSILLO[v] || 'Libre'; put('movs', m);
    const q = document.querySelector('[data-catq="' + id + '"]'); if (q) { q.outerHTML = '<p class="sub" style="margin:10px 0 0">✓ Quedó en <b>' + esc(v) + '</b></p>'; clearTimeout(SAVED_T); SAVED_T = setTimeout(savedHide, 3500); }
    if ($('#sheet [data-clasif]')) clasifSheet(); else if (!q) toast('Quedó en ' + v); render(); },
  ingresoSi: (id, v) => { const n = +v; if (!(n > 0)) return; setApp(a => { a.ingresoMensual = n; }); const q = document.querySelector('#savedPop .ingq'); if (q) q.outerHTML = '<p class="sub" style="margin:10px 0 0">✓ Tu ingreso del mes: <b>' + esc(L.money(n)) + '</b>. Ya te digo cuánto puedes gastar.</p>'; render(); },
  ingresoNo: () => { lsSet('da-ing-no', '1'); const q = document.querySelector('#savedPop .ingq'); if (q) q.remove(); if ($('#shade').classList.contains('open')) closeSheet(); render(); },
  ingresoSheet: () => { savedHide(); ingresoSheet(); },
  clasifSheet: () => clasifSheet(),
  parejaSheet: () => parejaSheet(),
  parejaNo: () => { lsSet('da-par-no', '1'); closeSheet(); render(); },
  parejaJoin: async (id, v) => { const m = $('#joinMsg'); if (m) m.textContent = 'Uniendo…'; try { localStorage.removeItem('da-pareja'); } catch (e) {} try { await window.SD_CLOUD.join(v); } catch (e) { if (m) m.textContent = e.message; } },
  parejaJoinNo: () => { try { localStorage.removeItem('da-pareja'); } catch (e) {} closeSheet(); },
  setAccent: (id, v) => { setApp(a => { a.home.color = v; }); applyLook(); homeSheet(); },
  versoFijar: () => { const v = VERSOS[dayIdx() % VERSOS.length]; setApp(a => { a.versoFijo = { t: v[0], ref: v[1], nota: v[2] }; }); closeSheet(); render(); toast('📌 Versículo fijado en tu inicio'); },
  versoSoltar: () => { setApp(a => { a.versoFijo = null; }); closeSheet(); render(); toast('Vuelve la palabra de cada día'); },
  goHash: (id, v) => { closeSheet(); location.hash = v || ''; },
  installSheet: () => installSheet(), installChrome: () => installSheet(true), shareApp: () => shareApp(),
  copyLink: async () => { const u = location.origin + '/descargar'; try { await navigator.clipboard.writeText(u); toast('Enlace copiado: pégalo en Safari'); } catch (e) { toast(u); } },
  installNo: () => { lsSet('da-inst-no', '1'); closeSheet(); render(); toast('Lo encuentras luego en Cómo usar Daily App'); },
  tryPhrase: (id, v) => { closeSheet(); const i = $('#capIn'); if (!i || i.disabled) return; i.value = v; $('#capForm').requestSubmit(); },
  vStart: () => { VPREF.guia = true; vSave(); closeSheet(); kbStart(); },
  vHelp: () => { kbStop(); micGuide(); }, vOff: () => kbStop(),
  vHold: () => { kbTyped = true; clearTimeout(kbTimer); vbarKb('typing'); $('#capIn').focus(); },
  vDone: () => stopMic(),
  abonoAsk: id => abonoSheet(id),
  cfKind: (id, v, b) => { const i = +b.dataset.i, x = S.pend[i]; if (!x || x.kind === v) return; const name = x.concepto || x.nombre || x.quien || x.texto || ''; const val = x.valor || ''; const f = x.fecha || '';
    S.pend[i] = v === 'mov' ? { kind: 'mov', tipo: x.dir === 'meDeben' ? 'Ingreso' : 'Gasto', valor: val, concepto: name, cat: x.cat && CATS.includes(x.cat) ? x.cat : 'Otros', medio: '', fecha: f && f <= T() ? f : T(), compartido: false }
      : v === 'pago' ? { kind: 'pago', nombre: name, valor: val, fecha: f && f >= T() ? f : '', repetir: false, cat: x.cat && CATS.includes(x.cat) ? x.cat : 'Otros' }
      : { kind: 'deuda', dir: x.tipo === 'Ingreso' ? 'meDeben' : 'debo', quien: name, valor: val, fecha: f && f >= T() ? f : '', cuota: '' };
    confirmSheet(); },
  cfDir: (id, v, b) => { const x = S.pend[+b.dataset.i]; if (x) { x.dir = v; confirmSheet(); } },
  sheetInfo: (id, v) => { toast(v === 'couple' ? 'La hoja de pareja aparece cuando los dos estén unidos.' : 'Preparando tu hoja… intenta de nuevo en unos segundos.'); refreshSheets(); },
  rotateLink: async () => { try { await window.SD_CLOUD.rotateLink(); await refreshSheets(); settingsSheet(); toast('Listo: el enlace anterior ya no funciona'); logEv('Cambiaste el enlace de tu hoja'); } catch (e) { toast(e.message); } },
  newCodeAsk: () => { const b = $('#codeBox'); if (b) b.innerHTML = '<p style="margin:0;font-size:14px">Se crea un código nuevo y el anterior deja de servir.</p><button class="btn gl" data-a="newCode">Crear código nuevo</button>'; },
  newCode: async () => { try { const c = await window.SD_CLOUD.newRecoveryCode(); const b = $('#codeBox'); if (b) b.innerHTML = codeCard(c); logEv('Creaste un código de recuperación nuevo'); } catch (e) { toast(e.message); } },
  copyCode: async (id, v) => { try { await navigator.clipboard.writeText(v); toast('Código copiado'); } catch (e) { toast('Anótalo: ' + v); } },
  hideShared: id => { setApp(a => { a.hiddenShared = (a.hiddenShared || []).concat([id]); }); closeSheet(); if (route() === 'sp-' + id) location.hash = ''; toast('Quitado de tu inicio'); },
  showShared: id => { setApp(a => { a.hiddenShared = (a.hiddenShared || []).filter(x => x !== id); }); pairSheet(); },
  shareCode: async () => { const C = window.SD_CLOUD.couple(); const tx = parejaMsg(C.code);
    try { if (navigator.share) { await navigator.share({ title: 'Daily App', text: tx }); return; } } catch (e) { if (e && e.name === 'AbortError') return; }
    try { await navigator.clipboard.writeText(tx); toast('Código copiado'); } catch (e) { toast('Tu código es ' + C.code); } },
  leaveAsk: () => { const b = $('#leaveBox'); if (b) b.innerHTML = '<p style="margin:0;font-size:14px">Dejarán de ver juntos los planes y cuentas. Lo compartido se queda en el espacio de tu pareja.</p><button class="btn gl" style="color:var(--coral-t)" data-a="leave">Sí, dejar de compartir</button>'; },
  leave: async () => { try { for (const sp of ownSpaces().filter(x => isShared(x.id))) await unshareSpace(sp, true); await window.SD_CLOUD.leave(); } catch (e) { toast(e.message); } },
  signOut: async () => { if (window.SD_CLOUD) { await dropMyPush(); window.SD_CLOUD.signOut(); } },
  goPlata: () => { closeSheet(); location.hash = 'plata'; }, goAgenda: () => { closeSheet(); location.hash = 'agenda'; },
  goDatos: (id, v) => { closeSheet(); if (v) S.qf = v; location.hash = 'datos'; },
  goSp: id => { closeSheet(); location.hash = 'sp-' + id; },
  dismissNotice: () => { S.notice = ''; render(); },
  syncRetry: async () => { toast('Reintentando…'); try { await window.SD_CLOUD.retry(); } catch (e) {} const st = window.SD_CLOUD.status(); toast(st.pending ? 'Todavía quedan ' + st.pending + ' sin subir. Lo intento otra vez solo.' : 'Listo: todo quedó en la nube.'); render(); },
  spTab: (id, v) => { SPT[id] = v; render(); },
  setMood: (id, v, b) => { const sp = b.dataset.sp, bb = b.dataset.b, cur = dailyVal(sp, bb, T()); setDaily(sp, bb, T(), cur === v ? null : v); render(); if (cur !== v) { logEv('Ánimo de hoy: ' + ANIMO[v][2]); toast('Gracias por contarme. Hoy: ' + ANIMO[v][1] + ' ' + ANIMO[v][2]); } },
  medTog: (id, v) => { const [sp, b, m, h] = String(v).split('|'), on = !S.recs.some(z => z.id === medDoseId(sp, b, m, h, T())), med = S.recs.find(z => z.id === m); medMarcar(sp, b, m, h, on); if (on) logEv('Tomaste ' + (med ? med.t : 'tu pastilla')); render(); if (on) toast((med ? med.t : 'Pastilla') + ' de las ' + horaTx(h) + ' ✓'); },
  rutSi: id => rutMarcar(id, 1), rutNo: id => rutMarcar(id, 0), rutDeshacer: id => rutMarcar(id, null),
  rutinaSheet: id => { RUT = null; rutinaSheet(id); },
  rutDep: (id, v) => { RUT.dep = v; for (const k of Object.keys(RUT.dias)) if (!(RUTINAS[v] || RUTINAS._).includes(RUT.dias[k])) RUT.dias[k] = ''; rutinaSheet(RUT.sp); },
  rutDiaTog: (id, v) => { if (v in RUT.dias) delete RUT.dias[v]; else RUT.dias[v] = ''; rutinaSheet(RUT.sp); },
  rutCopiar: (id, v) => { for (const k of Object.keys(RUT.dias)) if (!RUT.dias[k]) RUT.dias[k] = RUT.dias[v]; rutinaSheet(RUT.sp); },
  rutGuardar: () => { const sp = ownSpaces().find(x => x.id === RUT.sp); if (!sp) return; sp.rut = { dep: RUT.dep, dias: Object.assign({}, RUT.dias) }; logEv('Configuraste tu rutina de ' + RUT.dep); RUT = null; saveApp(); closeSheet(); render(); toast('Rutina guardada. Cada día te pregunto si cumpliste.'); },
  toggleNeed: (id, v) => { S.need.has(v) ? S.need.delete(v) : S.need.add(v); onboardSheet(); },
  applyNeeds: () => { const picked = NEEDS.filter(([k]) => S.need.has(k)).map(([k]) => k).slice(0, MAX_SP);
    const keep = ownSpaces().filter(x => picked.includes(x.tpl)); S.app.spaces = keep; for (const k of picked) if (!keep.some(x => x.tpl === k)) createSpace(k);
    S.app.spaces.sort((a, z) => picked.indexOf(a.tpl) - picked.indexOf(z.tpl)); S.app.onboarded = true; logEv('Armaste tus espacios: ' + picked.map(k => (CORE[k] || TPL[k]).nombre).join(', ')); saveApp(); closeSheet(); render(); toast('Listo: ' + picked.length + ' espacios'); },
  addSpace: (id, v) => { if (spaces().length >= MAX_SP) { toast('Máximo ' + MAX_SP + ' espacios.'); return; } const sp = createSpace(v); saveApp(); closeSheet(); location.hash = isCore(sp) ? sp.tpl : 'sp-' + sp.id; render(); toast('Espacio ' + spDef(sp).nombre + ' creado'); },
  dismissSp: (id, v) => { setApp(a => { a.dismissedSp = (a.dismissedSp || []).concat([v]); }); sugSheet(); },
  spUp: id => { const a = ownSpaces(); const i = a.findIndex(x => x.id === id); if (i > 0) { [a[i - 1], a[i]] = [a[i], a[i - 1]]; saveApp(); render(); settingsSheet(); } },
  spSettings: spSettingsSheet,
  spHide: id => { setApp(a => { a.spaces = a.spaces.filter(x => x.id !== id); }); logEv('Quitaste un espacio del inicio'); closeSheet(); location.hash = ''; toast('Espacio quitado. Sus datos siguen en Mis datos.'); },
  spDelAsk: id => { const b = $('#spDelBox'); if (b) b.innerHTML = '<p style="margin:0;font-size:14px">Esto borra el espacio y todo lo registrado en él. No se puede deshacer.</p><button class="btn gl" style="color:var(--coral-t)" data-a="spDel" data-id="' + esc(id) + '">Sí, borrar</button>'; },
  spDel: async id => { const rs = S.recs.filter(r => r.sp === id); S.recs = S.recs.filter(r => r.sp !== id); setApp(a => { a.spaces = a.spaces.filter(x => x.id !== id); }); closeSheet(); location.hash = ''; for (const r of rs) await del('recs', r.id); logEv('Borraste un espacio y ' + rs.length + ' registros'); toast('Espacio borrado'); },
  setTheme: (id, v) => { setApp(a => { a.theme = v; }); applyTheme(); settingsSheet(); },
  addAgua: () => { habSet(T(), h => { h.agua = (h.agua || 0) + 1; }); if ($('#shade').classList.contains('open')) sugSheet(); },
  subAgua: () => habSet(T(), h => { h.agua = Math.max(0, (h.agua || 0) - 1); }),
  pkOn: async () => { const P = PKC(); if (!P) return; const m = $('#pkMsg'); if (m) { m.style.color = ''; m.textContent = 'Mirando tu cara…'; }
    const r = await P.register(); lsPut('da-pk-ofrecer', null);
    if (r.ok) { toast('Listo, Face ID activado en este celular'); if ($('#shade').classList.contains('open')) settingsSheet(); else render(); }
    else if (m) { m.style.color = 'var(--coral-t)'; m.textContent = r.msg; } else toast(r.msg); },
  pkLater: () => { lsPut('da-pk-ofrecer', null); render(); },
  habTog: (id, v) => { if (!['entreno', 'medita', 'leer'].includes(v)) return; habSet(T(), h => { h[v] = !h[v]; }); const n = { entreno: 'Ejercicio', medita: 'Meditar', leer: 'Leer' }[v]; logEv(n + (hab(T())[v] ? ' hecho hoy' : ' desmarcado')); },
  toggleEntreno: () => { habSet(T(), h => { h.entreno = !h.entreno; }); logEv(hab(T()).entreno ? 'Entreno hecho' : 'Desmarcaste el entreno'); },
  setMovMeta: (id, v) => setApp(a => { a.movMeta = v; }),
  setAgua: (id, v) => { setApp(a => { a.aguaMeta = +v; }); logEv('Meta de agua: ' + v); reviewSheet(); },
  setPasos: (id, v) => { setApp(a => { a.pasosMeta = +v; }); logEv('Meta de pasos: ' + v); reviewSheet(); },
  paidFijo: id => { payNow('fijo', id); },
  paidFijoOld: id => { const mk = L.monthOf(T()); const f = S.app.fijos.find(z => z.id === id); if (!f) return; setApp(a => { const g = a.fijos.find(z => z.id === id); g.pagado = Object.assign({}, g.pagado, { [mk]: true }); }); logEv('Pagaste ' + f.nombre);
    if ($('#shade').classList.contains('open')) sugSheet();
    toast(f.nombre + ' pagado', 'Registrar el gasto', () => { S.pend = [{ kind: 'mov', tipo: 'Gasto', valor: f.valor, concepto: f.nombre, cat: /arriendo|administra/i.test(f.nombre) ? 'Hogar' : /moto|soat|gasolina/i.test(f.nombre) ? 'Transporte' : 'Servicios', medio: '', fecha: T(), compartido: false }]; confirmSheet(); }); },
  delFijo: id => { const f = S.app.fijos.find(z => z.id === id); setApp(a => { a.fijos = a.fijos.filter(z => z.id !== id); }); toast('Pago quitado', 'Deshacer', () => setApp(a => { a.fijos.push(f); })); },
  delMeta: id => { const m = S.app.metas.find(z => z.id === id); setApp(a => { a.metas = a.metas.filter(z => z.id !== id); }); toast('Meta quitada', 'Deshacer', () => setApp(a => { a.metas.push(m); })); },
  aportar: id => { S.pend = [{ kind: 'mov', tipo: 'Ahorro', valor: '', concepto: 'Aporte a ' + ((S.app.metas.find(z => z.id === id) || {}).nombre || 'meta'), cat: 'Ahorro', medio: '', fecha: T(), metaId: id }]; confirmSheet(); },
  saldar: () => { const open = S.shared.filter(x => x.kind === 'gasto' && !x.saldado); for (const x of open) { x.saldado = true; put('shared', x); } logEv('Saldaste las cuentas de pareja'); render(); toast('Cuentas saldadas', 'Deshacer', () => { for (const x of open) { x.saldado = false; put('shared', x); } render(); }); },
  metaParejaSheet: () => openSheet(sheetHead('Meta juntos') + '<form data-form="metaPareja" class="stack" style="margin-top:14px"><label class="f">Meta<input name="nombre" required placeholder="Viaje juntos"></label><label class="f">Valor<input name="objetivo" inputmode="numeric" required placeholder="5000000"></label><button class="btn pri">Crear meta</button></form>'),
  aportarPareja: () => { const m = S.shared.find(x => x.kind === 'meta'); if (m) openSheet(sheetHead('Aportar a ' + m.nombre) + '<form data-form="aporteP" class="stack" style="margin-top:14px"><label class="f">Valor<input name="valor" inputmode="numeric" required placeholder="50000"></label><button class="btn pri">Aportar</button></form>'); },
  rmPend: (id, v, b) => { S.pend.splice(+b.dataset.i, 1); if (!S.pend.length) closeSheet(); else confirmSheet(); },
  savePend, saveEdit, delEdit, doImport,
  edit: (id, v) => editSheet(v, id),
  sendPend: () => sendToSheet(S.movs.filter(x => x.sheet === 'pend')),
  qf: (id, v) => { S.qf = v; render(); },
  setDaily: (id, v, b) => { setDaily(b.dataset.sp, b.dataset.b, T(), +v); logEv('Registro: ' + v); render(); },
  incDaily: (id, v, b) => { const cur = dailyVal(b.dataset.sp, b.dataset.b, T()) || 0; setDaily(b.dataset.sp, b.dataset.b, T(), Math.max(0, cur + +v)); render(); },
  clearDone: (id, v, b) => { const rs = recsOf(b.dataset.sp, b.dataset.b, 'item').filter(x => x.h); S.recs = S.recs.filter(x => !rs.includes(x)); for (const r of rs) del('recs', r.id); render(); toast(rs.length + ' quitados', 'Deshacer', () => { for (const r of rs) { S.recs.push(r); put('recs', r); } render(); }); },
  renew: id => { const r = S.recs.find(x => x.id === id); if (!r) return; const base = r.d ? L.fromYmd(r.d) : today(); const n = /aceite/i.test(r.t) ? new Date(base.getFullYear(), base.getMonth() + 3, base.getDate()) : /desparasit/i.test(r.t) ? new Date(base.getFullYear(), base.getMonth() + 6, base.getDate()) : /pasaporte/i.test(L.norm(r.t)) ? new Date(base.getFullYear() + 10, base.getMonth(), base.getDate()) : new Date(base.getFullYear() + 1, base.getMonth(), base.getDate());
    r.d = L.ymd(n); r.h = false; put('recs', r); logEv('Renovaste ' + r.t + ' hasta ' + L.shortDate(r.d)); render(); toast(r.t + ': próxima fecha ' + L.shortDate(r.d) + ' de ' + r.d.slice(0, 4)); },
  exportCsv: async () => { if (!DL) return; const q = s => '"' + String(s ?? '').replace(/"/g, '""') + '"';
    const csv = '﻿' + ['Fecha,Concepto,Tipo,Categoría,Bolsillo,Medio,Valor,Compartido'].concat([...S.movs].sort((a, z) => a.fecha.localeCompare(z.fecha)).map(m => [m.fecha, q(m.concepto), m.tipo, q(m.cat), m.bolsillo || '', q(m.medio), m.valor, m.compartido ? 'Sí' : 'No'].join(','))).join('\n');
    try { await DL.save({ filename: 'movimientos-' + T() + '.csv', data: csv }); toast('Archivo listo'); logEv('Exportaste los movimientos'); } catch (e) { if (e && e.code !== 'declined') toast(e.code === 'host_unavailable' ? 'Esta app no puede guardar archivos. Ábrela en un navegador.' : 'No se pudo exportar.'); } },
  exportJson: async () => { if (!DL) return; try { await DL.save({ filename: 'respaldo-daily-use-' + T() + '.json', data: JSON.stringify(backup(), null, 1) }); toast('Respaldo descargado'); logEv('Descargaste un respaldo'); } catch (e) { if (e && e.code !== 'declined') toast(e.code === 'host_unavailable' ? 'Esta app no puede guardar archivos. Ábrela en un navegador.' : 'No se pudo descargar.'); } },
  wipeAsk: () => { const b = $('#wipeBox'); if (b) b.innerHTML = '<p style="margin:0;font-size:14px">Esto borra tus movimientos, tareas, espacios, hábitos, historial y ajustes. No se puede deshacer. Descarga un respaldo antes si lo quieres guardar.</p><button class="btn gl" style="color:var(--coral-t)" data-a="wipe">Sí, borrar todo</button>'; },
  wipe: async () => { const m = S.movs.map(x => x.id), r = S.recs.map(x => x.id); S.movs = []; S.recs = []; S.log = []; S.app = DEF(); closeSheet(); location.hash = ''; render();
    if (S.mode === 'db') { for (const id of m) await del('movs', id); for (const id of r) await del('recs', id); try { await DB.doc('data/users/' + S.uid + '/app').delete(); await DB.doc('data/users/' + S.uid + '/log').delete(); } catch (e) {} } else saveLocal(); toast('Datos borrados'); onboardSheet(); }
};
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (!b || b.disabled) return; e.preventDefault(); const f = A[b.dataset.a]; if (f) f(b.dataset.id, b.dataset.v, b, e); });

const F = {
  cf: el => { const x = S.pend[+el.dataset.i]; if (!x) return; const k = el.dataset.k; x[k] = el.type === 'checkbox' ? el.checked : el.value; if (k === 'atLocal') { const v = fromLocalDT(el.value); if (!isNaN(v)) x.at = v; }
    if (k === 'tipo') { x.cat = x.tipo === 'Ingreso' ? 'Otros ingresos' : x.tipo === 'Ahorro' ? 'Ahorro' : 'Otros'; confirmSheet(); }
    if (k === 'dest') { if (x.dest === 'mov') { S.pend[+el.dataset.i] = { kind: 'mov', tipo: 'Gasto', valor: L.firstNum(x.texto) >= 100 ? L.firstNum(x.texto) : '', concepto: x.texto, cat: 'Otros', medio: '', fecha: x.fecha || T(), compartido: false }; } confirmSheet(); } },
  ed: el => { if (S.edit) { S.edit.draft[el.dataset.k] = el.value; if (el.dataset.k === 'tipo') { const d = S.edit.draft; d.cat = d.tipo === 'Ingreso' ? 'Otros ingresos' : d.tipo === 'Ahorro' ? 'Ahorro' : 'Otros'; } } },
  habNum: el => habSet(T(), h => { const k = el.dataset.k; h[k] = k === 'km' ? (parseFloat(el.value.replace(',', '.')) || 0) : num(el.value); }),
  habTxt: el => habSet(T(), h => { h[el.dataset.k] = el.value.slice(0, 80); }),
  pasoDone: el => { habSet(T(), h => { h.paso = el.checked; }); if (el.checked) logEv('Paso de mejora hecho'); },
  taskDone: el => { setApp(a => { const k = a.tasks.find(z => z.id === el.dataset.id); if (k) { k.hecho = el.checked; if (el.checked) logEv('Cumpliste: ' + k.texto); } }); },
  planDone: el => { const x = S.shared.find(z => z.id === el.dataset.id); if (x) { x.hecho = el.checked; put('shared', x); render(); } },
  recDone: el => { const r = S.recs.find(z => z.id === el.dataset.id); if (r) { r.h = el.checked; r.at2 = Date.now(); put('recs', r); if (el.checked) logEv('Hecho: ' + r.t); render(); } },
  rutDia: el => { if (!RUT) return; RUT.dias[el.dataset.v] = el.value; rutinaSheet(RUT.sp); },
  yes: el => { const id = el.dataset.sp + '_' + el.dataset.b + '_' + el.dataset.id + '_' + T(); if (el.checked) { const r = { id, sp: el.dataset.sp, b: el.dataset.b, k: 'yes', d: T(), at: Date.now() }; S.recs.push(r); put('recs', r); } else { S.recs = S.recs.filter(z => z.id !== id); del('recs', id); } render(); },
  daily: el => { const sp = findSp(el.dataset.sp); const b = sp && TPL[sp.tpl].blocks.find(z => z.id === el.dataset.b); const v = b && b.input === 'time' ? el.value : (el.value.trim() === '' ? null : parseFloat(el.value.replace(',', '.'))); setDaily(el.dataset.sp, el.dataset.b, T(), v); render(); },
  notaPareja: el => { let x = S.shared.find(z => z.kind === 'nota'); if (!x) { x = { id: 'nota', kind: 'nota', texto: '' }; S.shared.push(x); } x.texto = el.value.slice(0, 2000); x.by = S.uid || 'yo'; x.at = Date.now(); put('shared', x); },
  set: el => { S.app[el.dataset.k] = el.value.slice(0, 40); saveApp(); render(); if (el.dataset.k === 'name' && window.SD_CLOUD) window.SD_CLOUD.setName(el.value).catch(() => {}); },
  setNum: el => { const v = num(el.value); if (el.dataset.k !== 'ingresoMensual' && !v) return; S.app[el.dataset.k] = v; saveApp(); render(); },
  setPlan: el => { S.app.plan[el.dataset.k] = Math.min(100, num(el.value)); saveApp(); render(); const m = $('#planMsg'); if (m) m.textContent = planMsg(); },
  setTope: el => { S.app.topes[el.dataset.k] = num(el.value); saveApp(); render(); },
  msgOn: el => { S.app.msg.on = el.checked; saveApp(); render(); },
  sheetOn: el => { S.app.sheet.on = el.checked; saveApp(); render(); },
  sheetId: el => { const v = el.value.trim(); const m = v.match(/\/d\/([A-Za-z0-9_-]{20,})/); S.app.sheet.id = m ? m[1] : v.replace(/[^A-Za-z0-9_-]/g, ''); el.value = S.app.sheet.id; saveApp(); render(); },
  spName: el => { const sp = ownSpaces().find(x => x.id === el.dataset.id); if (sp) { sp.nombre = el.value.trim().slice(0, 30) || undefined; saveApp(); if (isShared(sp.id)) put('shared', { id: 'space_' + sp.id, kind: 'space', sp: { id: sp.id, tpl: sp.tpl, nombre: sp.nombre || '' }, by: S.uid }); render(); } },
  spShare: el => { const sp = ownSpaces().find(x => x.id === el.dataset.id); if (!sp) return; if (el.checked) shareSpace(sp); else unshareSpace(sp); },
  plDiaIn: el => { PL.dia = el.value || T(); PL.q = ''; render({ force: true }); },
  homeOpt: el => { const k = el.dataset.k, on = el.checked; setApp(a => { if (k === 'msg') a.msg.on = on; else if (k === 'rapido') a.prefs.rapido = on; else a.home[k] = on; }); applyLook(); render(); },
  notifOpt: el => { const k = el.dataset.k; setApp(a => { a.notif[k] = el.checked; }); if (k === 'verso' || k === 'resumen' || k === 'cierre') notifSheet(); },
  notifHora: el => { setApp(a => { a.notif.versoHora = el.value; }); },
  notifHoraK: el => { const k = el.dataset.k; if (k === 'resumenHora' || k === 'cierreHora') setApp(a => { a.notif[k] = el.value; }); },
  vAuto: el => { VPREF.auto = el.checked; vSave(); },
  edChk: el => { if (S.edit) S.edit.draft[el.dataset.k] = el.checked; },
  import: el => { const f = el.files && el.files[0]; if (!f) return; const rd = new FileReader(); rd.onload = () => importText(String(rd.result || '')); rd.readAsText(f); el.value = ''; }
};
document.addEventListener('change', e => { const el = e.target.closest('[data-f]'); if (el && F[el.dataset.f]) F[el.dataset.f](el, e); if (RENDER_LATER && el && el.tagName === 'SELECT') render({ force: true }); });
document.addEventListener('input', e => { const el = e.target.closest('[data-f]'); if (!el) return;
  if (el.dataset.f === 'cf' && el.type !== 'checkbox' && el.tagName !== 'SELECT') { const x = S.pend[+el.dataset.i]; if (x) x[el.dataset.k] = el.value; }
  if (el.dataset.f === 'ed' && S.edit) S.edit.draft[el.dataset.k] = el.value;
  if (el.dataset.f === 'plQ') { PL.q = el.value; clearTimeout(F._pt); F._pt = setTimeout(() => { const b = $('#plList'); if (b) b.innerHTML = plLista(PL.dia || T()); }, 200); return; }
  if (el.dataset.f === 'q') { S.q = el.value; clearTimeout(F._qt); F._qt = setTimeout(qRefresh, 200); } });

const FORMS = {
  planDia: fd => { const t = T(), filas = leerFilas() || [], nuevo = ($('#plNuevo') || {}).value;
    if (nuevo && nuevo.trim()) filas.push({ tx: nuevo.trim().slice(0, 80), mo: '', hx: '', du: 0, ti: filas.length ? 'quiero' : 'si', id: '' });
    if (!filas.length && !planDeHoy().length) { const m = $('#planMsg'); if (m) m.textContent = 'Escribe al menos una cosa que vas a hacer hoy.'; const q = $('#plNuevo'); if (q) q.focus(); return; }
    setApp(a => { const vivos = new Set();
      for (const r of filas) { const cu = !r.hx && r.mo.startsWith('m:') ? r.mo.slice(2) : '', ho = r.hx, ha = ho && r.du ? hDe(Math.min(minDe(ho) + r.du, 23 * 60 + 59)) : '';
        const was = r.id && a.tasks.find(z => z.id === r.id);
        if (was) { Object.assign(was, { texto: r.tx, cuando: cu, hora: ho, hasta: ha, dura: r.du, tipo: r.ti, top: t, fecha: was.fecha || t }); vivos.add(was.id); }
        else { const id = uidGen('t'); a.tasks.push({ id, texto: r.tx, fecha: t, hora: ho, hasta: ha, dura: r.du, tipo: r.ti, hecho: false, top: t, cuando: cu }); vivos.add(id); } }
      for (const x of a.tasks) if (x.top === t && !vivos.has(x.id)) x.top = '';
      a.planAt = Object.assign({}, a.planAt); if (!a.planAt[t]) a.planAt[t] = Date.now(); const ks = Object.keys(a.planAt).sort(); while (ks.length > 90) delete a.planAt[ks.shift()]; });
    logEv('Planeaste tu día'); closeSheet(); render(); toast('Tu día quedó planeado'); },
  wzTx: fd => { const tx = String(fd.get('tx') || '').trim().slice(0, 80); if (!tx) { const m = $('#wzMsg'); if (m) m.textContent = 'Escribe qué vas a hacer.'; return; } WZ.tx = tx; WZ.paso = 3; wzPaso(); },
  pwValor: fd => { const v = num(fd.get('v')); if (!v || v <= 0) { const m = $('#wzMsg'); if (m) m.textContent = 'Escribe cuánto fue, por ejemplo 20000.'; return; } PW.valor = v; PW.paso = 2; pwPaso(); },
  pwQue: fd => { PW.concepto = String(fd.get('c') || '').trim().slice(0, 60); const c = String(fd.get('cat') || ''); if (c) PW.cat = c; PW.paso = 3; pwPaso(); },
  gotaMsg: async fd => { const tx = String(fd.get('m') || '').trim().slice(0, 400); if (!tx) return; const i = $('#gotaIn'); if (i) i.value = '';
    S.app.gota = ((S.app.gota || []).length ? S.app.gota : [{ de: 'g', tx: gotaHola(), at: Date.now() }]).concat([{ de: 'yo', tx, at: Date.now() }]); render(); const r = await gotaResponde(tx); r.at = Date.now();
    setApp(a => { a.gota = (a.gota || []).concat([r]).slice(-80); }); gotaBajar(); setTimeout(() => { const j = $('#gotaIn'); if (j && !('ontouchstart' in window)) j.focus({ preventScroll: true }); }, 60); },
  objPlan: fd => { const tab = String(fd.get('tab')), key = objKey(tab), out = [];
    for (let i = 0; i < 8; i++) { const tx = String(fd.get('ob' + i) || '').trim().slice(0, 80); if (tx) out.push({ t: tx, hecho: fd.get('ok' + i) === 'on' }); }
    setApp(a => { a.objetivos = Object.assign({}, a.objetivos, { [key]: out }); }); logEv('Planeaste ' + OBJ_TX[tab][0].toLowerCase()); toast('Guardado'); planSheet(); },
  animoNota: fd => { const nota = String(fd.get('nota') || '').trim().slice(0, 400); habSet(T(), h => { h.finNota = nota; }); closeSheet(); toast(nota ? 'Guardado. Mañana es otro día.' : 'Listo'); },
  gameTag: fd => { const tag = String(fd.get('tag') || '').trim().replace(/\s+/g, '').slice(0, 20), ap = String(fd.get('apodo') || '').trim().slice(0, 20);
    setApp(a => { a.game = Object.assign({}, a.game, { tag: tag ? (tag[0] === '@' ? tag : '@' + tag) : '', apodo: ap }); }); toast('Guardado'); avatarSheet(); },
  task: fd => { const raw = String(fd.get('texto')); let it = L.parseOne(raw, today()); if (!it || it.kind !== 'task') it = L.parseOne('recuérdame ' + raw, today());
    const k = { id: uidGen('t'), texto: it && it.kind === 'task' ? it.texto : raw.trim(), fecha: it && it.kind === 'task' ? it.fecha : '', hora: it && it.kind === 'task' ? it.hora : '', hecho: false }; setApp(a => { a.tasks.push(k); }); logEv('Tarea: ' + k.texto); toast('Tarea agregada'); },
  fijo: fd => { const f = { id: uidGen('f'), nombre: String(fd.get('nombre')).trim().slice(0, 40), valor: num(fd.get('valor')), dia: Math.min(31, Math.max(1, num(fd.get('dia')))), pagado: {} }; setApp(a => { a.fijos.push(f); }); logEv('Pago fijo: ' + f.nombre); },
  meta: fd => { const m = { id: uidGen('g'), nombre: String(fd.get('nombre')).trim().slice(0, 40), objetivo: num(fd.get('objetivo')), ahorrado: 0, fecha: fd.get('fecha') || '' }; setApp(a => { a.metas.push(m); }); logEv('Meta: ' + m.nombre); },
  plan: fd => { const p = { id: uidGen('p'), kind: 'plan', texto: String(fd.get('texto')).trim().slice(0, 80), fecha: fd.get('fecha') || '', hora: '', hecho: false, by: S.uid || 'yo', at: Date.now() }; S.shared.push(p); put('shared', p); logEv('Plan: ' + p.texto); render(); },
  metaPareja: fd => { const m = { id: 'meta', kind: 'meta', nombre: String(fd.get('nombre')).trim().slice(0, 40), objetivo: num(fd.get('objetivo')), ahorrado: 0, by: S.uid || 'yo', at: Date.now() }; S.shared.push(m); put('shared', m); closeSheet(); render(); },
  aporteP: fd => { const m = S.shared.find(x => x.kind === 'meta'); const v = num(fd.get('valor')); if (m && v) { m.ahorrado = (+m.ahorrado || 0) + v; put('shared', m); logEv('Aporte a ' + m.nombre + ' ' + L.money(v)); } closeSheet(); render(); toast('Aporte de ' + L.money(v) + ' sumado'); },
  recItem: (fd, f) => { addRec(f.dataset.sp, f.dataset.b, 'item', { t: String(fd.get('t')).trim().slice(0, 200), d: '', h: false }); logEv('Agregaste ' + fd.get('t')); render({ force: true }); const n = document.querySelector('form[data-form=recItem][data-b="' + f.dataset.b + '"] input'); if (n) n.focus(); },
  recDue: (fd, f) => { addRec(f.dataset.sp, f.dataset.b, 'item', { t: String(fd.get('t')).trim().slice(0, 120), d: fd.get('d') || '', v: num(fd.get('v') || 0), h: false }); logEv('Agregaste ' + fd.get('t')); render(); },
  recHabit: (fd, f) => { addRec(f.dataset.sp, f.dataset.b, 'habit', { t: String(fd.get('t')).trim().slice(0, 60) }); logEv('Nuevo hábito: ' + fd.get('t')); render(); },
  newPass: async fd => { const m = $('#passMsg'); if (fd.get('p1') !== fd.get('p2')) { m.textContent = 'No coinciden.'; return; } m.textContent = 'Guardando…'; try { await window.SD_CLOUD.changePassword(fd.get('p1')); closeSheet(); toast('Contraseña cambiada'); logEv('Cambiaste tu contraseña'); } catch (e) { m.textContent = e.message; } },
  remNew: fd => { const i = $('#remTxt'); const t = i ? i.value.trim() : ''; if (!t) { toast('Escribe primero qué te recuerdo.'); i && i.focus(); return; } const at = fromLocalDT(fd.get('cuando')); if (isNaN(at)) { toast('Elige el día y la hora.'); return; } remSaved(addRem(t, at)); },
  pagoNew: fd => { const nombre = String(fd.get('nombre')).trim().slice(0, 50), fecha = fd.get('fecha'), valor = num(fd.get('valor') || 0);
    if (fd.get('repetir')) setApp(a => { a.fijos.push({ id: uidGen('f'), nombre, valor, dia: +fecha.slice(8), pagado: {}, cat: L.catGuess(nombre) }); }); else setApp(a => { a.pagos.push({ id: uidGen('pp'), nombre, valor, fecha, cat: L.catGuess(nombre), hecho: false }); });
    logEv('Por pagar: ' + nombre); toast('Pago agendado'); },
  deudaNew: fd => { const d = { id: uidGen('d'), dir: fd.get('dir'), quien: String(fd.get('quien')).trim().slice(0, 40), total: num(fd.get('valor')), fecha: fd.get('fecha') || '', cuota: num(fd.get('cuota') || 0), abonos: [], at: Date.now() };
    if (!d.total) { toast('Pon el valor de la deuda'); return; } setApp(a => { a.deudas.push(d); }); logEv((d.dir === 'debo' ? 'Deuda con ' : 'Te debe ') + d.quien); toast('Deuda agregada'); },
  abono: (fd, f) => { const d = (S.app.deudas || []).find(z => z.id === f.dataset.id); if (!d) return; const v = Math.min(num(fd.get('valor')), saldoDeuda(d)); if (!v) { toast('Pon un valor'); return; }
    const r = abonar(d, v, fd.get('fecha'), fd.get('medio')); logEv((d.dir === 'debo' ? 'Abonaste a ' : 'Te abonó ') + d.quien + ' ' + L.money(v)); saveApp(); closeSheet(); render();
    toast(saldoDeuda(d) ? 'Abono de ' + L.money(v) + ' · faltan ' + L.money(saldoDeuda(d)) : '¡Deuda saldada!', 'Deshacer', () => { d.abonos = d.abonos.filter(z => z.id !== r.a.id); S.movs = S.movs.filter(z => z.id !== r.m.id); del('movs', r.m.id); saveApp(); render(); }); },
  ideaResp: async (fd, form) => { const id = form && form.getAttribute('data-id'); const t = String(fd.get('t') || '').trim(); const m = $('#irMsg'); if (!t) { if (m) m.textContent = 'Escribe tu respuesta'; return; }
    if (m) m.textContent = 'Enviando…'; try { await window.SD_CLOUD.responderIdea(id, t); await cargarIdeas(true); ideaSheet(id, id); toast('Respuesta enviada. Seguimos con tu idea'); logEv('Respondiste sobre tu idea'); } catch (e) { if (m) m.textContent = 'No se pudo enviar. Revisa tu conexión e intenta de nuevo.'; } },
  saldo: fd => { const n = parseIngreso(String(fd.get('valor') || '')); if (!(n >= 0) || String(fd.get('valor') || '').trim() === '') { toast('Escribe cuánto tienes, por ejemplo 500 mil'); return; } const cu = String(fd.get('cuenta') || '');
    const prev = S.app.saldo ? JSON.parse(JSON.stringify(S.app.saldo)) : null; setApp(a => { a.saldo = L.setSaldo(a, S.movs, n, cu, Date.now()); }); closeSheet(); savedHide(); render(); logEv('Tu plata: ' + L.money(n) + (cu ? ' en ' + cu : ''));
    const pl = L.plata(S.app, S.movs); toast('Tu plata: ' + L.money(pl ? pl.total : n), 'Deshacer', () => { setApp(a => { a.saldo = prev; }); render(); }); },
  ingreso: fd => { const n = parseIngreso(String(fd.get('v') || '')); if (!(n >= 1000)) { toast('Escribe un valor, por ejemplo 2 millones'); return; } setApp(a => { a.ingresoMensual = n; }); closeSheet(); toast('Listo: te entran ' + L.money(n) + ' al mes'); render(); },
  joinCode: async fd => { const m = $('#joinMsg'); if (m) m.textContent = 'Uniendo…'; try { await window.SD_CLOUD.join(fd.get('code')); } catch (e) { if (m) m.textContent = e.message; } },
  feedback: async fd => { const m = $('#fbMsg'); if (m) m.textContent = 'Enviando…'; try { await window.SD_CLOUD.feedback(fd.get('t'), { vista: route() || 'inicio', espacios: spaces().map(x => x.tpl), ua: navigator.userAgent.slice(0, 120) }); logEv('Enviaste un comentario'); S.ideas = null; ideasSheet(); toast('¡Gracias! Mira aquí cómo avanza tu idea'); } catch (e) { if (m) m.textContent = e.message; } },
  recMed: (fd, f) => { const horas = [fd.get('h1'), fd.get('h2')].map(x => String(x || '').trim()).filter(Boolean).filter((x, i, a) => a.indexOf(x) === i).sort();
    addRec(f.dataset.sp, f.dataset.b, 'med', { t: String(fd.get('t')).trim().slice(0, 80), horas, d: '' }); logEv('Agregaste la pastilla ' + String(fd.get('t')).trim()); render(); toast('Listo. Te pregunto cada día a ' + (horas.length > 1 ? 'esas horas' : 'esa hora') + '.'); },
  recNote: (fd, f) => { addRec(f.dataset.sp, f.dataset.b, 'note', { t: String(fd.get('t')).trim().slice(0, 1000), d: T() }); logEv('Nota guardada'); render(); }
};
document.addEventListener('submit', e => { const f = e.target.closest('form[data-form]'); if (!f) return; e.preventDefault(); if (!f.checkValidity()) { f.reportValidity(); return; } FORMS[f.dataset.form](new FormData(f), f); if (RENDER_LATER) render({ force: true }); });

$('#capForm').addEventListener('submit', e => { e.preventDefault(); stopMic(); kbStop(); const v = $('#capIn').value.trim(); if (!v) { $('#capIn').focus(); return; }
  if (isQuestion(v) && askSheet(v)) { $('#capIn').value = ''; return; }
  if (vozPanel(v)) { $('#capIn').value = ''; return; }
  S.pend = L.parse(v, today()); if (!S.pend.length) return; if (quickOk(S.pend)) { savePend(); return; } confirmSheet(); });
function quickOk(p) { if (S.app.prefs && S.app.prefs.rapido === false) return false;
  return p.every(x => (x.kind === 'mov' && num(x.valor) > 0 && x.tipo && !matchDeuda(x)) || (x.kind === 'rem' && x.at && !x.auto) || (x.kind === 'pago' && x.fecha && x.nombre) || (x.kind === 'deuda' && num(x.valor) > 0 && x.quien) || (x.kind === 'saldo' && num(x.valor) > 0) || x.kind === 'habit'); }

/* ================= Voz ================= */
// Dos caminos: 1) el navegador escucha (Android, Chrome, Safari en pestaña); 2) el micrófono del teclado (iPhone desde el ícono).
const VPREF = (() => { try { return JSON.parse(localStorage.getItem('da-voz') || '{}') || {}; } catch (e) { return {}; } })();
const vSave = () => { try { localStorage.setItem('da-voz', JSON.stringify(VPREF)); } catch (e) {} };
const autoSend = () => VPREF.auto !== false;
let listening = false, base = '', heard = false, voiceErr = '', kbMode = false, kbTimer = 0, kbTyped = false, kbLen = 0;
function vbar(html) { const b = $('#vbar'); if (!b) return; if (!html) { b.hidden = true; b.innerHTML = ''; return; } b.innerHTML = html; b.hidden = false; }
function vbarListen(text) { vbar('<span class="vdot" aria-hidden="true"></span><span class="vtx"><b>Te escucho… habla normal</b><span>' + esc(text || 'Ej: «gasté 10K en almuerzo»') + '</span></span><button type="button" class="btn pri sm" data-a="vDone">Listo</button>'); }
function vbarKb(state) {
  const m = state === 'typing' ? ['Escribiendo', 'Toca ➜ cuando termines.'] : state === 'wait' ? ['Te entendí', autoSend() ? 'Se registra solo en un momento…' : 'Toca ➜ para registrar.'] : ['Toca 🎙 en tu teclado y habla', autoSend() ? 'Cuando termines de hablar, se registra solo.' : 'Cuando termines, toca ➜.'];
  const run = state === 'wait' && autoSend();
  vbar('<span class="mini menta" aria-hidden="true">' + ic('mic') + '</span><span class="vtx"><b>' + m[0] + '</b><span>' + m[1] + '</span>' + (run ? '<div class="vprog"><i class="run"></i></div>' : '') + '</span>' +
    (run ? '<button type="button" class="btn gl sm" data-a="vHold">Esperar</button>' : '<button type="button" class="btn tx sm" data-a="vHelp">¿Cómo?</button>') + '<button type="button" class="ib" data-a="vOff" aria-label="Cerrar dictado">' + ic('x') + '</button>'); }
function kbStart() { kbMode = true; kbTyped = false; clearTimeout(kbTimer); const i = $('#capIn'); kbLen = i.value.length; i.focus(); vbarKb('start'); $('#micBtn').classList.add('on'); }
function kbStop() { if (!kbMode) return; kbMode = false; clearTimeout(kbTimer); vbar(''); $('#micBtn').classList.remove('on'); }

$('#capIn').addEventListener('input', e => { const len = $('#capIn').value.length, d = len - kbLen; kbLen = len; if (!kbMode) return;
  // Escribir a mano suma o borra de a una letra; el dictado mete palabras enteras. Así no se envía solo mientras alguien teclea.
  if (len && (d === 1 || /^delete/.test(e.inputType || ''))) kbTyped = true;
  clearTimeout(kbTimer); const v = $('#capIn').value.trim();
  if (!v) { vbarKb(kbTyped ? 'typing' : 'start'); return; }
  if (kbTyped || !autoSend()) { vbarKb(kbTyped ? 'typing' : 'wait'); return; }
  vbarKb('wait'); kbTimer = setTimeout(() => { if (kbMode && !kbTyped && $('#capIn').value.trim()) $('#capForm').requestSubmit(); }, 2500); });
// Si la persona teclea (no dicta), no se envía solo
$('#capIn').addEventListener('keydown', e => { if (!kbMode || e.key === 'Enter') return; if ((e.key && e.key.length === 1) || e.key === 'Backspace') { kbTyped = true; clearTimeout(kbTimer); vbarKb('typing'); } });
const kbdDraw = ios => { const k = n => '<i></i>'.repeat(n); const mic = '<span style="width:36px;height:36px;border-radius:18px;display:inline-flex;align-items:center;justify-content:center;background:rgb(var(--menta));box-shadow:0 0 0 4px rgba(var(--menta),.3)">' + ic('mic', '#0B0C10') + '</span>';
  return ios ? '<div class="kbd">' + k(30) + '<i style="grid-column:span 2"></i><i class="w"></i><i style="grid-column:span 2"></i></div><div style="display:flex;justify-content:space-between;align-items:center;padding:8px 10px 0"><span class="sub">🌐</span>' + mic + '</div>'
    : '<div style="display:flex;justify-content:flex-end;align-items:center;padding:0 10px 8px;gap:10px"><span class="sub">sugerencias…</span>' + mic + '</div><div class="kbd">' + k(30) + '<i style="grid-column:span 2"></i><i class="w"></i><i style="grid-column:span 2"></i></div>'; };
function micGuide() { const ios = isIOS();
  openSheet(sheetHead('Háblale a Daily App', 'Con el micrófono de tu teclado') +
    '<div class="g card" style="margin-top:14px"><ol style="margin:0;padding-left:20px;line-height:1.6;font-size:15px">' +
    '<li>Toca <b>«Dictar ahora»</b>: se abre tu teclado.</li>' +
    '<li>Toca el <b>micrófono del teclado</b> ' + (ios ? '(abajo a la derecha).' : '(arriba a la derecha en Gboard; en Samsung, al lado de la barra espaciadora).') + '</li>' +
    '<li>Habla normal: «gasté 10K en almuerzo», «recuérdame a las 5 llamar a Juan».</li>' +
    '<li>Cuando termines, quédate callado un momento: Daily App <b>lo registra solo</b> y te muestra la tarjeta para guardar.</li></ol>' +
    '<div style="margin-top:14px" aria-hidden="true">' + kbdDraw(ios) + '</div><p class="sub" style="margin:8px 0 0;text-align:center">El botón verde es el micrófono de tu teclado.</p></div>' +
    '<label class="chk"><input type="checkbox" data-f="vAuto"' + (autoSend() ? ' checked' : '') + '>Registrar solo cuando termine de hablar</label>' +
    '<p class="sub" style="margin:0">' + (ios ? '¿No ves el micrófono? iPhone: Ajustes › General › Teclado › activa «Dictado».' : '¿No ves el micrófono? Abre los ajustes de tu teclado (Gboard o Samsung) y activa «Escritura por voz».') + '</p>' +
    '<button class="btn pri" style="width:100%;margin-top:14px" data-a="vStart">' + ic('mic', '#0B0C10') + 'Dictar ahora</button>'); }
function setupMic() { const b = $('#micBtn'); b.hidden = false;
  if (!DICT) { b.setAttribute('aria-label', 'Dictar con el micrófono del teclado'); return; }
  b.setAttribute('aria-label', 'Hablar');
  DICT.onPartial(({ text }) => { heard = true; $('#capIn').value = (base + ' ' + text).trim(); vbarListen($('#capIn').value); });
  DICT.onFinal(({ text }) => { heard = true; base = (base + ' ' + text).trim(); $('#capIn').value = base; vbarListen(base); });
  DICT.onState(({ state, error }) => { const was = listening; listening = state === 'listening'; if (error) voiceErr = error;
    b.classList.toggle('on', listening); b.setAttribute('aria-label', listening ? 'Dejar de escuchar' : 'Hablar'); b.setAttribute('aria-pressed', String(listening));
    if (listening) { vbarListen(''); return; }
    vbar('');
    if (!was) return;
    // Comando por voz: al terminar de hablar, se procesa solo
    if ($('#capIn').value.trim() && heard) { heard = false; voiceErr = ''; $('#capForm').requestSubmit(); return; }
    if (voiceErr === 'not-allowed' || voiceErr === 'service-not-allowed') { toast('Sin permiso del micrófono. Usa el del teclado.', 'Cómo', micGuide); DICT = null; setupMic(); }
    else if (voiceErr === 'no-speech' || !heard) toast('No te escuché. Toca el micrófono y habla de una.');
    else if (voiceErr && voiceErr !== 'aborted') toast('El dictado falló. Prueba con el micrófono del teclado.', 'Cómo', micGuide);
    voiceErr = ''; }); }
function stopMic() { if (listening && DICT) DICT.stop().catch(() => {}); }
$('#micBtn').addEventListener('click', () => {
  if (DICT) { if (listening) { DICT.stop().catch(() => {}); return; } kbStop(); base = $('#capIn').value.trim(); heard = false; voiceErr = '';
    DICT.start().catch(() => { DICT = null; setupMic(); if (VPREF.guia) kbStart(); else micGuide(); }); return; }
  if (kbMode) { kbStop(); return; }
  if (!VPREF.guia) { micGuide(); return; }
  kbStart(); });

/* ================= Teclado y pantalla ================= */
// En iPhone el teclado tapa lo que está abajo: se mide y se sube la barra y las hojas.
(function () { const v = window.visualViewport; if (!v) return; let raf = 0;
  const fit = () => { raf = 0; const kb = Math.max(0, Math.round(window.innerHeight - v.height - v.offsetTop)); const on = kb > 80;
    document.documentElement.style.setProperty('--kb', (on ? kb : 0) + 'px'); document.documentElement.classList.toggle('kb', on); };
  const q = () => { if (!raf) raf = requestAnimationFrame(fit); };
  v.addEventListener('resize', q); v.addEventListener('scroll', q); fit(); })();

init();
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('/sw.js').catch(() => {});
}

