// Batería de frases reales: qué debería entender la app.
const fs = require('fs');
const h = fs.readFileSync(require('path').join(__dirname, '..', 'index.html'), 'utf8');
const L = new Function(h.match(/<script id="logic">([\s\S]*?)<\/script>/)[1] + ';return L;')();
const today = new Date(2026, 11, 2, 10, 0); // miércoles 2 dic 2026
const C = [
  // [frase, esperado: {kind, tipo, valor, cat, fecha, hora, medio, compartido, texto(regex)}]
  ['gasté 12 mil en empanadas', { kind: 'mov', tipo: 'Gasto', valor: 12000, cat: 'Comida' }],
  ['Gasté 12.000 en almuerzo', { kind: 'mov', tipo: 'Gasto', valor: 12000, cat: 'Comida' }],
  ['gaste 12000 en un corrientazo', { kind: 'mov', tipo: 'Gasto', valor: 12000, cat: 'Comida' }],
  ['pagué 85 mil de internet', { kind: 'mov', tipo: 'Gasto', valor: 85000, cat: 'Servicios' }],
  ['pague la luz 120 mil', { kind: 'mov', tipo: 'Gasto', valor: 120000, cat: 'Servicios' }],
  ['tanqueé la moto 25 mil', { kind: 'mov', tipo: 'Gasto', valor: 25000, cat: 'Transporte' }],
  ['gasolina 30 mil', { kind: 'mov', tipo: 'Gasto', valor: 30000, cat: 'Transporte' }],
  ['uber 18 mil', { kind: 'mov', tipo: 'Gasto', valor: 18000, cat: 'Transporte' }],
  ['un tinto 2500', { kind: 'mov', tipo: 'Gasto', valor: 2500, cat: 'Comida' }],
  ['mercado 250 mil en el d1', { kind: 'mov', tipo: 'Gasto', valor: 250000, cat: 'Hogar' }],
  ['arriendo 900 mil', { kind: 'mov', tipo: 'Gasto', valor: 900000, cat: 'Hogar' }],
  ['droguería 35 mil', { kind: 'mov', tipo: 'Gasto', valor: 35000, cat: 'Salud' }],
  ['cine 40 mil', { kind: 'mov', tipo: 'Gasto', valor: 40000, cat: 'Gustos' }],
  ['gasté 1.5 millones en un celular', { kind: 'mov', tipo: 'Gasto', valor: 1500000 }],
  ['gasté un millón doscientos en el computador', { kind: 'mov', tipo: 'Gasto', valor: 1200000 }],
  ['gasté 50 lucas en ropa', { kind: 'mov', tipo: 'Gasto', valor: 50000 }],
  ['gasté 2 palos en el viaje', { kind: 'mov', tipo: 'Gasto', valor: 2000000 }],
  ['gasté $45.900 en farmacia', { kind: 'mov', tipo: 'Gasto', valor: 45900, cat: 'Salud' }],
  ['gasté veinte mil en pizza', { kind: 'mov', tipo: 'Gasto', valor: 20000, cat: 'Comida' }],
  ['gasté 15 mil con nequi en mecato', { kind: 'mov', tipo: 'Gasto', valor: 15000, medio: 'Nequi' }],
  ['pagué 60 mil del mercado con tarjeta de crédito', { kind: 'mov', tipo: 'Gasto', valor: 60000, medio: 'Tarjeta crédito' }],
  ['pagué 60 mil del mercado, mitad y mitad', { kind: 'mov', tipo: 'Gasto', valor: 60000, compartido: true }],
  ['ayer gasté 30 mil en domicilio', { kind: 'mov', tipo: 'Gasto', valor: 30000, fecha: '2026-12-01' }],
  ['me pagaron 2.100.000', { kind: 'mov', tipo: 'Ingreso', valor: 2100000 }],
  ['me consignaron 300 mil', { kind: 'mov', tipo: 'Ingreso', valor: 300000 }],
  ['recibí 150 mil por un diseño', { kind: 'mov', tipo: 'Ingreso', valor: 150000 }],
  ['me llegó la prima 1.200.000', { kind: 'mov', tipo: 'Ingreso', valor: 1200000 }],
  ['ahorré 200 mil', { kind: 'mov', tipo: 'Ahorro', valor: 200000 }],
  ['guardé 100 mil para el viaje', { kind: 'mov', tipo: 'Ahorro', valor: 100000 }],
  // tareas y recordatorios
  ['recuérdame pagar internet el 10', { kind: 'task', fecha: '2026-12-10', texto: /pagar internet/i }],
  ['recuérdame pagar internet el 10 a las 6 pm', { kind: 'task', fecha: '2026-12-10', hora: '18:00' }],
  ['mañana a las 7 llevar la moto al taller', { kind: 'task', fecha: '2026-12-03', texto: /moto/i }],
  ['el viernes cita con el odontólogo a las 3 de la tarde', { kind: 'task', fecha: '2026-12-04', hora: '15:00' }],
  ['tengo cita médica el 15 de diciembre', { kind: 'task', fecha: '2026-12-15' }],
  ['llamar a mi mamá', { kind: 'task', texto: /llamar a mi mam/i }],
  ['comprar leche', { kind: 'task', texto: /comprar leche/i }],
  ['me levanto a las 5', { kind: 'task', hora: '05:00', texto: /levantarme/i }],
  ['pasado mañana pagar la tarjeta', { kind: 'task', fecha: '2026-12-04' }],
  ['el SOAT vence el 20 de enero', { kind: 'task', fecha: '2027-01-20', texto: /soat/i }],
  ['renovar la licencia el 5 de marzo', { kind: 'task', fecha: '2027-03-05' }],
  ['hoy a las 8 de la noche gimnasio', { kind: 'task', fecha: '2026-12-02', hora: '20:00' }],
  ['el lunes reunión a las 9 am', { kind: 'task', fecha: '2026-12-07', hora: '09:00' }],
  // planes de pareja
  ['cine con ella el sábado', { kind: 'plan', fecha: '2026-12-05' }],
  ['cena con mi novia el viernes a las 8', { kind: 'plan', fecha: '2026-12-04', hora: '20:00' }],
  ['salir con él el sábado', { kind: 'plan', fecha: '2026-12-05' }],
  ['almuerzo con mi novio mañana', { kind: 'plan', fecha: '2026-12-03' }],
  ['paseo juntos el domingo', { kind: 'plan', fecha: '2026-12-06' }],
  // hábitos
  ['tomé 3 vasos de agua', { kind: 'habit', agua: 3 }],
  ['caminé 8.500 pasos', { kind: 'habit', pasos: 8500 }],
  ['caminé 8500 pasos', { kind: 'habit', pasos: 8500 }],
  ['entrené 45 minutos', { kind: 'habit', entreno: true, min: 45 }],
  ['fui al gym', { kind: 'habit', entreno: true }],
  ['corrí 5 km', { kind: 'habit', km: 5 }],
  // combinadas
  ['gasté 12 mil en empanadas y 5 mil en gaseosa', { count: 2 }],
  ['me pagaron 2 millones. ahorré 300 mil', { count: 2 }],
  ['gasté 20 mil en almuerzo y recuérdame pagar el agua el 15', { count: 2 }],
  // que NO debe confundir
  ['estudié 30 minutos', { kind: 'unknown' }],
  ['leí 20 páginas', { notKind: 'mov' }],
  ['tengo 3 reuniones hoy', { notKind: 'mov' }],
];
let ok = 0; const fails = [];
for (const [t, e] of C) {
  const r = L.parse(t, today); const x = r[0] || {};
  const errs = [];
  if (e.count !== undefined) { if (r.length !== e.count) errs.push('partes=' + r.length + ' (esperaba ' + e.count + ')'); }
  else {
    if (e.kind && x.kind !== e.kind) errs.push('tipo=' + x.kind);
    if (e.notKind && x.kind === e.notKind) errs.push('no debía ser ' + e.notKind);
    for (const k of ['tipo', 'valor', 'cat', 'fecha', 'hora', 'medio', 'agua', 'pasos', 'min', 'km']) if (e[k] !== undefined && x[k] != e[k]) errs.push(k + '=' + JSON.stringify(x[k]) + ' (esperaba ' + JSON.stringify(e[k]) + ')');
    if (e.compartido !== undefined && !!x.compartido !== e.compartido) errs.push('compartido=' + !!x.compartido);
    if (e.entreno !== undefined && !!x.entreno !== e.entreno) errs.push('entreno=' + !!x.entreno);
    if (e.texto && !e.texto.test(x.texto || x.concepto || '')) errs.push('texto=' + JSON.stringify(x.texto || x.concepto));
  }
  if (errs.length) fails.push('✗ «' + t + '» → ' + errs.join(', ') + '   [' + JSON.stringify(r.map(z => ({ k: z.kind, t: z.tipo, v: z.valor, c: z.cat, f: z.fecha, h: z.hora, tx: z.texto || z.concepto }))) + ']');
  else ok++;
}
console.log('Frases bien entendidas: ' + ok + ' de ' + C.length);
console.log(fails.join('\n'));
