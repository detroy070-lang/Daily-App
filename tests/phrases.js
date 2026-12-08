// Batería de frases reales: qué debería entender la app.
const fs = require('fs');
const L = new Function(fs.readFileSync(require('path').join(__dirname, '..', 'logic.js'), 'utf8') + ';return L;')();
const today = new Date(2026, 11, 2, 10, 0); // miércoles 2 dic 2026
const C = [
  // [frase, esperado: {kind, tipo, valor, cat, fecha, hora, medio, compartido, texto(regex)}]
  ['gasté 12 mil en empanadas', { kind: 'mov', tipo: 'Gasto', valor: 12000, cat: 'Comida' }],
  ['Gasté 12.000 en almuerzo', { kind: 'mov', tipo: 'Gasto', valor: 12000, cat: 'Comida' }],
  ['gaste 12000 en un corrientazo', { kind: 'mov', tipo: 'Gasto', valor: 12000, cat: 'Comida' }],
  ['gasté diecisiete mil quinientos en almuerzo', { kind: 'mov', tipo: 'Gasto', valor: 17500, cat: 'Comida' }],
  ['gasté 17 mil 500 en almuerzo', { kind: 'mov', tipo: 'Gasto', valor: 17500 }],
  ['gasté 17,500 en almuerzo', { kind: 'mov', tipo: 'Gasto', valor: 17500 }],
  ['gasté 17 500 pesos en almuerzo', { kind: 'mov', tipo: 'Gasto', valor: 17500 }],
  ['gasté mil quinientos en un tinto', { kind: 'mov', tipo: 'Gasto', valor: 1500 }],
  ['gasté 2,5 millones en la moto', { kind: 'mov', tipo: 'Gasto', valor: 2500000 }],
  ['me pagaron la quincena 1 palo 200', { kind: 'mov', tipo: 'Ingreso', valor: 1200000 }],
  ['gasté 8 mil en un corte de pelo', { kind: 'mov', tipo: 'Gasto', valor: 8000, cat: 'Gustos' }],
  ['compré concentrado para el perro 40 mil', { kind: 'mov', tipo: 'Gasto', valor: 40000, cat: 'Hogar' }],
  ['pagué el agua 60 mil', { kind: 'mov', tipo: 'Gasto', valor: 60000, cat: 'Servicios' }],
  ['tanqueé la moto 20 mil', { kind: 'mov', tipo: 'Gasto', valor: 20000, cat: 'Transporte' }],
  ['gasté 20 mil pesos colombianos', { kind: 'mov', tipo: 'Gasto', valor: 20000, concepto: 'Otros' }],
  ['me gané un melón doscientas lucas', { kind: 'mov', tipo: 'Ingreso', valor: 1200000 }],
  ['le debo diecisiete mil quinientos pesos a Juan', { kind: 'deuda', dir: 'debo', valor: 17500, quien: 'Juan' }],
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
  ['recuérdame pagar internet el 10 a las 6 pm', { kind: 'pago', fecha: '2026-12-10', hora: '18:00' }],
  ['mañana a las 7 llevar la moto al taller', { kind: 'task', fecha: '2026-12-03', texto: /moto/i }],
  ['el viernes cita con el odontólogo a las 3 de la tarde', { kind: 'task', fecha: '2026-12-04', hora: '15:00' }],
  ['tengo cita médica el 15 de diciembre', { kind: 'task', fecha: '2026-12-15' }],
  ['llamar a mi mamá', { kind: 'task', texto: /llamar a mi mam/i }],
  ['comprar leche', { kind: 'task', texto: /comprar leche/i }],
  ['me levanto a las 5', { kind: 'task', hora: '05:00', texto: /levantarme/i }],
  ['pasado mañana pagar la tarjeta', { kind: 'pago', fecha: '2026-12-04' }],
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
  // jerga colombiana
  ['gasté 10K en almuerzo', { kind: 'mov', tipo: 'Gasto', valor: 10000, cat: 'Comida' }],
  ['10 fox en tinto', { kind: 'mov', tipo: 'Gasto', valor: 10000 }],
  ['15 lucas de uber', { kind: 'mov', tipo: 'Gasto', valor: 15000, cat: 'Transporte' }],
  ['gasté 5 barras en pan', { kind: 'mov', tipo: 'Gasto', valor: 5000 }],
  ['gasté 10 pesos en mecato', { kind: 'mov', tipo: 'Gasto', valor: 10000 }],
  ['media luca de chicle', { kind: 'mov', tipo: 'Gasto', valor: 500 }],
  ['me entraron 2 palos', { kind: 'mov', tipo: 'Ingreso', valor: 2000000 }],
  // pagos agendados
  ['tengo que pagar el arriendo 900 mil el 5 cada mes', { kind: 'pago', valor: 900000, fecha: '2026-12-05', repetir: true }],
  ['recuérdame pagar internet el 10', { kind: 'pago', fecha: '2026-12-10' }],
  ['pagar la tarjeta 300 mil el 15', { kind: 'pago', valor: 300000, fecha: '2026-12-15' }],
  // deudas
  ['le debo 200 mil a mi mamá, se lo pago el 30', { kind: 'deuda', dir: 'debo', valor: 200000, quien: 'Mamá', fecha: '2026-12-30' }],
  ['Juan me debe 30 lucas', { kind: 'deuda', dir: 'meDeben', valor: 30000, quien: 'Juan' }],
  ['me prestaron 2 palos en el banco, cuota de 200 mil', { kind: 'deuda', dir: 'debo', valor: 2000000, cuota: 200000 }],
  ['le presté 50 mil a Pedro', { kind: 'deuda', dir: 'meDeben', valor: 50000, quien: 'Pedro' }],
  ['le aboné 50 mil a Juan', { kind: 'mov', tipo: 'Gasto', valor: 50000, abono: true }],
  // recordatorios rápidos
  ['recuérdame en 20 minutos sacar la ropa', { kind: 'rem', texto: /^Sacar la ropa$/, enMin: 20 }],
  ['avísame en media hora que llame a Juan', { kind: 'rem', texto: /Juan/, enMin: 30 }],
  ['recuérdame que ahorita tengo que salir', { kind: 'rem', texto: /^Salir$/, enMin: 15 }],
  ['recuérdame llamar a Juan a las 5', { kind: 'rem', texto: /^Llamar a Juan$/, a: '2026-12-02 17:00' }],
  ['recuérdame mañana a las 7 llevar la moto', { kind: 'rem', texto: /moto/, a: '2026-12-03 07:00' }],
  ['en una hora revisar el horno', { kind: 'rem', texto: /horno/, enMin: 60 }],
  ['ponme una alarma a las 5 am', { kind: 'rem', texto: /Alarma/, a: '2026-12-03 05:00' }],
  ['recuérdame en 2 horas y media recoger el paquete', { kind: 'rem', enMin: 150 }],
  ['recuérdame comprar pan', { kind: 'task' }],
  ['recuérdame en 7 días revisar prueba QA de DailyApp', { kind: 'rem', texto: /^Revisar prueba QA de DailyApp$/, a: '2026-12-09 09:00' }],
  ['recuérdame en dos semanas renovar el SOAT', { kind: 'rem', texto: /SOAT/, a: '2026-12-16 09:00' }],
  ['recuérdame en un mes cambiar el aceite a las 3', { kind: 'rem', texto: /aceite/, a: '2027-01-02 15:00' }],
  ['avísame la próxima semana que pague el gimnasio', { kind: 'rem', a: '2026-12-09 09:00' }],
  ['recuérdame el viernes llevar los papeles', { kind: 'rem', texto: /papeles/, a: '2026-12-04 09:00' }],
  ['en 3 días llamar al banco', { kind: 'task', fecha: '2026-12-05' }],
  ['recuérdame en 7 dias revisar el informe', { kind: 'rem', a: '2026-12-09 09:00' }],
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
    for (const k of ['tipo', 'valor', 'cat', 'fecha', 'hora', 'medio', 'agua', 'pasos', 'min', 'km', 'dir', 'quien', 'cuota', 'repetir', 'abono']) if (e[k] !== undefined && x[k] != e[k]) errs.push(k + '=' + JSON.stringify(x[k]) + ' (esperaba ' + JSON.stringify(e[k]) + ')');
    if (e.compartido !== undefined && !!x.compartido !== e.compartido) errs.push('compartido=' + !!x.compartido);
    if (e.entreno !== undefined && !!x.entreno !== e.entreno) errs.push('entreno=' + !!x.entreno);
    if (e.texto && !e.texto.test(x.texto || x.concepto || '')) errs.push('texto=' + JSON.stringify(x.texto || x.concepto));
    if (e.enMin !== undefined && Math.round((x.at - today.getTime()) / 60000) !== e.enMin) errs.push('en=' + Math.round((x.at - today.getTime()) / 60000) + ' min');
    if (e.a) { const d = new Date(x.at), p = n => String(n).padStart(2, '0'); const got = d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + ' ' + p(d.getHours()) + ':' + p(d.getMinutes()); if (got !== e.a) errs.push('a=' + got); }
  }
  if (errs.length) fails.push('✗ «' + t + '» → ' + errs.join(', ') + '   [' + JSON.stringify(r.map(z => ({ k: z.kind, t: z.tipo, v: z.valor, c: z.cat, f: z.fecha, h: z.hora, tx: z.texto || z.concepto }))) + ']');
  else ok++;
}
console.log('Frases bien entendidas: ' + ok + ' de ' + C.length);
console.log(fails.join('\n'));
