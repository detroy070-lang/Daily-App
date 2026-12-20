// GENERADO por tools/build-fns.mjs desde /logic.js — no editar aquí.
const L = (() => {
  const pad = n => String(n).padStart(2, '0');
  const ymd = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const fromYmd = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const addDays = (d, n) => { const x = new Date(d.getFullYear(), d.getMonth(), d.getDate()); x.setDate(x.getDate() + n); return x; };
  const strip1 = ch => { const n = ch.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase(); return n.length === 1 ? n : ch.toLowerCase().slice(0, 1) || ch; };
  const norm = s => s.split('').map(strip1).join('');
  const NF = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 });
  const money = n => NF.format(Math.round(n || 0)).replace(/\s/g, '\u00a0');
  const cap1 = s => s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
  const MESES = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
  const DIAS = ['domingo','lunes','martes','miercoles','jueves','viernes','sabado'];
  const DIAS_TX = ['domingo','lunes','martes','miércoles','jueves','viernes','sábado'];
  const longDate = d => DIAS_TX[d.getDay()] + ' ' + d.getDate() + ' de ' + MESES[d.getMonth()];
  const shortDate = s => { const d = fromYmd(s); return d.getDate() + ' ' + MESES[d.getMonth()].slice(0, 3); };

  // Parallel original/normalized strings, so regexes run accent-free but cut the original text.
  const P = s => ({ o: s, n: norm(s) });
  const cut = (p, rx) => { let o = '', n = '', last = 0; const r = new RegExp(rx.source, rx.flags.includes('g') ? rx.flags : rx.flags + 'g'); let m;
    while ((m = r.exec(p.n))) { o += p.o.slice(last, m.index) + ' '; n += p.n.slice(last, m.index) + ' '; last = m.index + m[0].length; if (!m[0].length) r.lastIndex++; }
    o += p.o.slice(last); n += p.n.slice(last); return { o, n }; };
  const tidy = (p, lead) => { let o = p.o.replace(/\s+/g, ' ').trim(), n = p.n.replace(/\s+/g, ' ').trim();
    const rx = new RegExp('^(?:' + lead + ')\\b\\s*'); let g = 0; while (rx.test(n) && g++ < 6) { const k = n.match(rx)[0].length; o = o.slice(k); n = n.slice(k); }
    o = o.replace(/[\s,.;:]+$/, '').replace(/^[\s,.;:]+/, ''); for (let k = 0; k < 3; k++) o = o.replace(/\s+(?:por|de|del|en|para|con|a|al|y|el|la)$/i, ''); return o; };

  const NW = { un:1, uno:1, una:1, dos:2, tres:3, cuatro:4, cinco:5, seis:6, siete:7, ocho:8, nueve:9, diez:10, once:11, doce:12, trece:13, catorce:14, quince:15, dieciseis:16, diecisiete:17, dieciocho:18, diecinueve:19, veinte:20, veintiun:21, veintiuno:21, veintidos:22, veintitres:23, veinticuatro:24, veinticinco:25, veintiseis:26, veintisiete:27, veintiocho:28, veintinueve:29, treinta:30, cuarenta:40, cincuenta:50, sesenta:60, setenta:70, ochenta:80, noventa:90, cien:100, ciento:100, doscientos:200, trescientos:300, cuatrocientos:400, quinientos:500, seiscientos:600, setecientos:700, ochocientos:800, novecientos:900, doscientas:200, trescientas:300, cuatrocientas:400, quinientas:500, seiscientas:600, setecientas:700, ochocientas:800, novecientas:900 };
  const NWK = Object.keys(NW).sort((a, b) => b.length - a.length).join('|');
  const RX_AMT = [
    /\bmedio (?:millon|palo|melon)\b|\bmedia (?:luca|barra)\b/,
    new RegExp('\\b((?:(?:' + NWK + ')(?:\\s+y)?\\s+)*(?:' + NWK + '))\\s+(mil|millon(?:es)?|lucas?|palos?|barras?|melon(?:es)?|gambas?|pesos?|pesitos)\\b'),
    /(\d+(?:[.,]\d+)?)\s*(millones|millon|palos?|melon(?:es)?|mil|lucas?|barras?|gambas?|k|ka|kas|fox|foks|kei)\b/,
    /\$\s*(\d{1,3}(?:\.\d{3})+|\d+)/,
    /\b(\d{1,3}(?:\.\d{3})+|\d+)\s*(?:pesos|pesitos|cop)\b/,
    /\b(\d{1,3}(?:\.\d{3})+|\d{3,})\b(?!\s*(?:pasos|vasos|km|kilometros|min|minutos|horas|metros|am|pm|calorias))/
  ];
  const escRx = s => new RegExp(s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const RX_MILL = new RegExp('\\b(' + NWK + '|\\d+)\\s+(?:millon(?:es)?|palos?|melon(?:es)?)\\s+(?:y\\s+)?(medio|(?:\\d+)|(?:(?:' + NWK + ')(?:\\s+y)?\\s+)*(?:' + NWK + '))(?:\\s+(?:mil|lucas))?\\b');
  // «diecisiete mil quinientos», «17 mil 500», «mil quinientos» → 17.500 / 1.500 (el resto, de 50 a 999)
  const NWS = '(?:(?:' + NWK + ')(?:\\s+y)?\\s+)*(?:' + NWK + ')';
  const RX_MILR = new RegExp('(?:\\b(\\d{1,3}|' + NWS + ')\\s+|(?:^|\\s))mil\\s+(?:y\\s+)?(\\d{2,3}|' + NWS + ')\\b(?:\\s+(?:pesos|pesitos)\\b)?(?!\\s*(?:mil|millon|millones|pasos|vasos|km|kilometros|min|minutos|horas|metros|am|pm|calorias|personas|cosas|veces)\\b)');
  const wordsVal = w => /^\d+$/.test(w) ? +w : w.split(/\s+/).filter(x => x !== 'y').reduce((a, x) => a + (NW[x] || 0), 0);
  const MULT = u => /^(millon|millones|palos?|melon|melones)$/.test(u) ? 1e6 : /^gambas?$/.test(u) ? 1e5 : 1e3;
  function amountOf(n) {
    const mm = n.match(RX_MILL);
    if (mm) { const a = NW[mm[1]] !== undefined ? NW[mm[1]] : +mm[1]; const b = mm[2] === 'medio' ? 500 : /^\d+$/.test(mm[2]) ? +mm[2] : mm[2].split(/\s+/).filter(w => w !== 'y').reduce((s, w) => s + (NW[w] || 0), 0);
      if (a && b && b < 1000) return { v: a * 1e6 + b * 1e3, rx: escRx(mm[0]) }; }
    const mr = n.match(RX_MILR);
    if (mr) { const a = mr[1] ? wordsVal(mr[1]) : 1, b = wordsVal(mr[2]);
      if (a >= 1 && a < 1000 && b >= 50 && b < 1000) return { v: a * 1e3 + b, rx: escRx(mr[0].trim()) }; }
    for (let i = 0; i < RX_AMT.length; i++) {
      const m = n.match(RX_AMT[i]); if (!m) continue;
      if (i === 0) return { v: /luca|barra/.test(m[0]) ? 500 : 500000, rx: RX_AMT[0] };
      if (i === 1) { const s = m[1].split(/\s+/).filter(w => w !== 'y').reduce((a, w) => a + (NW[w] || 0), 0); const u = m[2]; if (/^pes/.test(u)) { if (s >= 100) continue; return { v: s * 1e3, rx: RX_AMT[1] }; } return { v: s * MULT(u), rx: RX_AMT[1] }; }
      if (i === 2) { const v = parseFloat(m[1].replace(/\.(?=\d{3}\b)/g, '').replace(',', '.')); return { v: Math.round(v * MULT(m[2])), rx: RX_AMT[2] }; }
      const v = parseInt(m[1].replace(/\./g, ''), 10);
      if (i === 4 && v < 100 && /pesos?\b/.test(m[0])) return { v: v * 1e3, rx: RX_AMT[i] }; // "10 pesos" = 10.000 en el habla de calle
      if (v >= 100) return { v, rx: RX_AMT[i] };
    }
    return null;
  }
  const MEDIOS = [[/\bnequi\b/, 'Nequi'], [/\bdaviplata\b/, 'Daviplata'], [/\bbre-?\s?b\b|\bllave\b|\bqr\b/, 'Bre-B'], [/\befectivo\b/, 'Efectivo'], [/\bcredito\b/, 'Tarjeta crédito'], [/\bdebito\b|\btarjeta\b/, 'Tarjeta débito'], [/\btransferencia\b|\bbanco\b|\bbancolombia\b/, 'Banco']];
  const RX_MEDIO = /\b(?:con|por|en|via|desde|pague con)?\s*(?:la\s+|el\s+)?(?:nequi|daviplata|bre-?\s?b|llave|qr|efectivo|tarjeta(?:\s+de)?(?:\s+(?:credito|debito))?|credito|debito|transferencia|bancolombia)\b/g;
  const CATS = {
    Comida: /\b(empanadas?|almuerzos?|desayunos?|comidas?|cafe|tinto|pan|arepas?|pizza|hamburguesa|domicilios?|rappi|restaurante|onces|frutas?|helados?|gaseosa|mecato|cena|pollo|corrientazo|bandeja|chocolatina|perros? calientes?|salchipapa|jugo|buñuelos?|bunuelos?|comida rapida|sushi|tacos?|burrito|crepes?|postres?|torta|ponque|galletas?|snacks?|paquete|papitas|cerveceria|panaderia|cafeteria|restaurantes?|almorce|desayune|comi|cene|merienda|asado|carne|polla|picada|chorizo|frisoles|sancocho|ajiaco|mondongo|bebidas?)\b/,
    Hogar: /\b(arriendo|mercado|aseo|supermercado|d1|ara|exito|olimpica|jumbo|jabon|papel|muebles|casa|administracion|ferreteria|carulla|metro mercado|tienda|surtimax|colsubsidio|verduras|huevos|leche|arroz|lavanderia|detergente|cocina|electrodomesticos?|plantas?|mascotas?|gato|veterinario|concentrado)\b/,
    Servicios: /\b(luz|gas|internet|celular|plan de datos|epm|netflix|spotify|suscripcion|recarga|claro|movistar|tigo|servicios?|wom|el agua|recibo del agua|acueducto|agua y luz|factura|disney|hbo|max|prime|youtube premium|icloud|chatgpt|claude|apple music|deezer|seguro|television|tv)\b/,
    Transporte: /\b(bus|metro|taxi|uber|didi|indriver|pasajes?|gasolina|parqueadero|peaje|moto|soat|tecnomecanica|civica|aceite|llantas?|transporte|tanqueo|tanquear|tanquee|lavada|lavadero|mecanico|taller|repuestos?|pico y placa|cabify|picap|mototaxi|vuelo|tiquetes?|avion|terminal|carro|bicicleta|patineta)\b/,
    Salud: /\b(drogueria|medicinas?|medicamentos?|eps|examen(?:es)?|odontologo|dentista|medico|farmacia|consulta|cita medica|terapia|psicologo|vitaminas?|proteina|creatina|gafas|lentes|optica|laboratorio|vacuna|pastillas?|acetaminofen|ibuprofeno)\b/,
    Gustos: /\b(cine|salida|ropa|zapatos|juegos?|rumba|cervezas?|tragos?|regalos?|concierto|viaje|videojuego|steam|ps|xbox|partido|tenis|camisa|camiseta|jean|pantalon|vestido|chaqueta|gorra|accesorios?|corte|peluqueria|barberia|barbero|unas|manicure|maquillaje|perfume|gym|gimnasio|futbol|cancha|bolos|billar|discoteca|bar|licor|aguardiente|ron|vino|fiesta|cumpleanos|libros?|amazon|temu|shein|mercadolibre|juguetes?|airpods|audifonos|celular nuevo|plan con|salida con|cita|motel|hotel|paseo|finca|piscina|netflix party)\b/
  };
  const CAT_ING = [[/\b(quincena|sueldo|salario|nomina|prima|cesantias)\b/, 'Salario'], [/\b(diseno|cliente|freelance|proyecto|trabajo|venta|vendi|clips?|tiktok)\b/, 'Trabajo extra']];
  const BOLSILLO = { Hogar: 'Fijos', Servicios: 'Fijos', Transporte: 'Fijos', Salud: 'Fijos', Deudas: 'Fijos', Comida: 'Libre', Gustos: 'Libre', Otros: 'Libre' };
  const RX_SHARED = /\b(mitad y mitad|a medias|entre los dos|entre los 2|compartid[oa]|mitad cada uno|cada uno la mitad|dividid[oa]|dividimos|la mitad)\b/g;

  function dateOf(n, today) {
    const t = n.replace(/de la manana/g, ' am ');
    const RD = new RegExp('\\b(?:en|dentro de)\\s+(\\d{1,3}|' + Object.keys(NUMW).join('|') + ')\\s+(dias?|semanas?|mes|meses)\\b');
    let r = t.match(RD);
    if (r) { const v = /^\d+$/.test(r[1]) ? +r[1] : NUMW[r[1]]; if (v) { const d = /^d/.test(r[2]) ? addDays(today, v) : /^s/.test(r[2]) ? addDays(today, 7 * v) : new Date(today.getFullYear(), today.getMonth() + v, today.getDate()); return { d, rx: new RegExp(RD.source) }; } }
    r = t.match(/\b(?:en|dentro de)\s+(?:una|un)\s+(semana|mes)\b|\b(?:la\s+)?(?:proxima|otra)\s+semana\b|\bel\s+(?:proximo|otro)\s+mes\b/);
    if (r) { const mes = /mes/.test(r[0]); return { d: mes ? new Date(today.getFullYear(), today.getMonth() + 1, today.getDate()) : addDays(today, 7), rx: /\b(?:en|dentro de)\s+(?:una|un)\s+(?:semana|mes)\b|\b(?:la\s+)?(?:proxima|otra)\s+semana\b|\bel\s+(?:proximo|otro)\s+mes\b/ }; }
    if (/\bpasado manana\b/.test(t)) return { d: addDays(today, 2), rx: /\bpasado manana\b/ };
    if (/\b(antier|anteayer)\b/.test(t)) return { d: addDays(today, -2), rx: /\b(antier|anteayer)\b/ };
    if (/\bayer\b/.test(t)) return { d: addDays(today, -1), rx: /\bayer\b/ };
    if (/\bmanana\b/.test(t)) return { d: addDays(today, 1), rx: /\bmanana\b(?! ?a ?m)/ };
    let m = t.match(/\b(?:el\s+)?(\d{1,2})\s+de\s+(enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre)\b/);
    if (m) { const mo = MESES.indexOf(m[2]); let d = new Date(today.getFullYear(), mo, +m[1]); if (d < addDays(today, -1)) d = new Date(today.getFullYear() + 1, mo, +m[1]); return { d, rx: /\b(?:el\s+)?\d{1,2}\s+de\s+(?:enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre)\b/ }; }
    m = t.match(/\b(?:el|este|esta|proximo|proxima)\s+(lunes|martes|miercoles|jueves|viernes|sabado|domingo)\b|\b(lunes|martes|miercoles|jueves|viernes|sabado|domingo)\b/);
    if (m) { const w = DIAS.indexOf(m[1] || m[2]); let k = (w - today.getDay() + 7) % 7; if (k === 0) k = 7; return { d: addDays(today, k), rx: /\b(?:el|este|esta|proximo|proxima)?\s*(?:lunes|martes|miercoles|jueves|viernes|sabado|domingo)\b/ }; }
    m = t.match(/\bel (?:dia )?(\d{1,2})\b(?!\s*(?:mil|vasos|pasos|km|minutos|%))/);
    if (m && +m[1] >= 1 && +m[1] <= 31) { const day = +m[1]; let d = new Date(today.getFullYear(), today.getMonth(), day); if (day < today.getDate()) d = new Date(today.getFullYear(), today.getMonth() + 1, day); return { d, rx: /\bel (?:dia )?\d{1,2}\b/ }; }
    if (/\bhoy\b/.test(t)) return { d: today, rx: /\bhoy\b/ };
    return null;
  }
  function timeOf(n) {
    const t = n.replace(/de la manana/g, 'am');
    const rx = /\b(?:a las|a la|alas|tipo)\s*(\d{1,2})(?:[:.](\d{2})|\s+y\s+(media|cuarto))?\s*(am|pm|a\.\s?m\.?|p\.\s?m\.?|de la tarde|de la noche)?|\b(\d{1,2}):(\d{2})\s*(am|pm)?|\b(\d{1,2})\s*(am|pm)\b/;
    const m = t.match(rx); if (!m) return null;
    let h, mi = 0, ap;
    if (m[1]) { h = +m[1]; mi = m[2] ? +m[2] : m[3] === 'media' ? 30 : m[3] === 'cuarto' ? 15 : 0; ap = m[4] || ''; }
    else if (m[5]) { h = +m[5]; mi = +m[6]; ap = m[7] || ''; }
    else { h = +m[8]; ap = m[9]; }
    if (/p|tarde|noche/.test(ap) && h < 12) h += 12;
    if (/a/.test(ap) && !/tarde/.test(ap) && h === 12) h = 0;
    if (h > 23 || mi > 59) return null;
    return { h: pad(h) + ':' + pad(mi), ap: !!ap, rx: /\b(?:a las|a la|alas|tipo)\s*\d{1,2}(?:[:.]\d{2}|\s+y\s+(?:media|cuarto))?\s*(?:am|pm|a\.\s?m\.?|p\.\s?m\.?|de la (?:tarde|noche|manana))?|\b\d{1,2}:\d{2}\s*(?:am|pm)?|\b\d{1,2}\s*(?:am|pm)\b|\bde la manana\b/ };
  }
  const NUMW = { un: 1, uno: 1, una: 1, dos: 2, tres: 3, cuatro: 4, cinco: 5, seis: 6, siete: 7, ocho: 8, nueve: 9, diez: 10, once: 11, doce: 12, quince: 15, veinte: 20, veinticinco: 25, treinta: 30, cuarenta: 40, cuarentaicinco: 45, cincuenta: 50 };
  function relOf(n) {
    const W = Object.keys(NUMW).join('|');
    let m = n.match(/\b(?:en|dentro de)\s+(?:una\s+)?hora y media\b/); if (m) return { min: 90, rx: /\b(?:en|dentro de)\s+(?:una\s+)?hora y media\b/ };
    m = n.match(/\b(?:en|dentro de)\s+media hora\b/); if (m) return { min: 30, rx: /\b(?:en|dentro de)\s+media hora\b/ };
    m = n.match(/\b(?:en|dentro de)\s+un (rato|ratico|ratito|momento|momentico|momentito)\b/); if (m) return { min: /rat/.test(m[1]) ? 30 : 10, rx: /\b(?:en|dentro de)\s+un (?:rato|ratico|ratito|momento|momentico|momentito)\b/ };
    const rx = new RegExp('\\b(?:en|dentro de)\\s+(\\d+|' + W + ')\\s*(minutos?|mins?|horas?|hrs?|h)\\b(\\s+y media)?');
    m = n.match(rx); if (!m) return null;
    const v = /^\d+$/.test(m[1]) ? +m[1] : NUMW[m[1]]; const h = /^h/.test(m[2]);
    const min = h ? v * 60 + (m[3] ? 30 : 0) : v; if (!min || min > 60 * 24 * 7) return null;
    return { min, rx: new RegExp(rx.source) };
  }
  const RX_REM = /\b(recuerdame|recordarme|recordame|acuerdame|avisame|me avisas|me recuerdas|no me dejes olvidar|ponme una alarma|pon una alarma|ponme un recordatorio|alarma|recordatorio)\b/;
  function remAt(today, dt, tm, rel) {
    const now = today.getTime();
    if (rel) return now + rel.min * 60000;
    if (!tm) return now + 15 * 60000;
    const [hh, mi] = tm.h.split(':').map(Number); const base = dt ? dt.d : today;
    let d = new Date(base.getFullYear(), base.getMonth(), base.getDate(), hh, mi);
    if (!dt && d.getTime() <= now) { if (!tm.ap && hh < 12 && hh + 12 > today.getHours()) d = new Date(d.getTime() + 12 * 3600000); else d = new Date(d.getTime() + 864e5); }
    return d.getTime();
  }
  const RX = {
    tarea: /\b(recuerdame|recordarme|recordar|recordatorio|tengo que|debo|pendiente|agendame|agendar|agenda|cita|reunion|me levanto|levantarme|despertarme|alarma|no olvidar|no olvides|vence|vencimiento|renovar)\b/,
    plan: /\b(plan|salida|salir|cine|cena|cita|paseo|viaje|almuerzo|almorzar|desayuno|desayunar|comer|bailar|concierto|playa|pelicula|caminata)\b[\s\S]*\b(con ella|con el(?=\s+(?:el|este|esta|hoy|manana|pasado|a las|en la|lunes|martes|miercoles|jueves|viernes|sabado|domingo)\b|\s*$)|con mi novia|con mi novio|con mi amor|juntos|los dos|nosotros)|\b(con ella|con el(?=\s+(?:el|este|esta|hoy|manana|pasado|a las|en la|lunes|martes|miercoles|jueves|viernes|sabado|domingo)\b|\s*$)|con mi novia|con mi novio|con mi amor)[\s\S]*\b(plan|salida|salir|cine|cena|cita|paseo|viaje|almuerzo|almorzar|desayuno|desayunar|comer|bailar|concierto|playa|pelicula|caminata)\b/,
    ahorro: /\b(ahorre|ahorrar|ahorro|separe|guarde|aparte|meti al ahorro)\b/,
    ingreso: /\b((?:me|nos) (?:llego|llegaron|pagaron|pago|consigno|consignaron|transfirio|transfirieron|entro|entraron|giraron|giro|devolvio|devolvieron|abono|abonaron|dieron|dio|regalaron|regalo|cayo|cayeron|depositaron|deposito|ingreso|ingresaron|mandaron|mando|enviaron|envio)|recibi|recibimos|gane|ganamos|me gane|cobre|cobramos|ingreso|ingrese|ingresar|ingresa|ingresaron|ingresamos|ingresos|entro|entraron|deposite|consigne|quincena|sueldo|salario|prima|vendi|vendimos)\b/,
    gasto: /\b(gaste|gastamos|gasto|pague|pagamos|compre|compramos|me costo|costo|valio|di|abone|le abone|abonamos)\b/
  };
  const VERBS = /\b((?:me|nos) (?:llego|llegaron|pagaron|pago|consigno|consignaron|transfirio|transfirieron|entro|entraron|giraron|giro|devolvio|devolvieron|abono|abonaron|gaste|costo|dieron|dio|regalaron|regalo|cayo|cayeron|depositaron|deposito|ingreso|ingresaron|mandaron|mando|enviaron|envio)|ingrese|ingresar|ingresa|ingresaron|ingresamos|entraron|entro|deposite|consigne|recibimos|ganamos|cobramos|vendimos|le abone|abone|abonamos|gaste|gastamos|gasto|pague|pagamos|compre|compramos|costo|valio|recibi|gane|cobre|ahorre|separe|guarde|aparte|meti al ahorro|ahorro de|ahorro|acabo de|acabe de|di)\b/g;
  const RX_SALDO = /^(?:(?:yo|ya|ahorita|ahora|hoy|actualmente|en total|ojo)\s+)*(?:tengo|tenemos|me quedan?|nos quedan?|cuento con|contamos con|hay)\b|\bsaldo\b|\bmis ahorros (?:son|suman|estan en|van en)\b|\btengo (?:ahorrad[oa]s?|en (?:la cuenta|el banco|nequi|daviplata|bancolombia|efectivo|ahorros))\b/;
  const RX_NOSALDO = /\b(tengo que|tenemos que|hay que|tengo una? (?:deuda|cuota|pago|factura|cita)|deuda|debo|debemos|pagar|cuesta|vale|costo|precio|semana|dias|anos|meses|horas)\b/;
  const CUENTAS = [[/\bnequi\b/, 'Nequi'], [/\bdaviplata\b/, 'Daviplata'], [/\bbancolombia\b/, 'Bancolombia'], [/\bdavivienda\b/, 'Davivienda'], [/\bbbva\b/, 'BBVA'], [/\bbanco de bogota\b/, 'Banco de Bogotá'], [/\b(?:nu|nubank)\b/, 'Nu'], [/\blulo\b/, 'Lulo'],
    [/\b(?:efectivo|en la mano|en la billetera|cash|en fisico)\b/, 'Efectivo'], [/\bahorr/, 'Ahorros'], [/\b(?:banco|cuenta)\b/, 'Banco']];
  const LEAD_MOV = 'en|de|del|por|para|el|la|los|las|un|una|unos|unas|mi|mis|y|a|al|que|como|lo|le';

  function parseOne(raw, today) {
    const p0 = P(raw.trim()); const n = p0.n; if (!n.trim()) return null;
    const dt = dateOf(n, today); const tm = timeOf(n);
    if (tm && !tm.ap) { const hh = +tm.h.slice(0, 2), mi = tm.h.slice(3);
      const pm = (hh >= 1 && hh <= 6 && !/\b(levant|despert|alarma|madrug|gym|gimnasio|correr|trotar|entrenar)/.test(n)) || (hh >= 7 && hh <= 11 && /\b(cena|cenar|noche|rumba|fiesta|cine|bailar|concierto|pelicula)\b/.test(n));
      if (pm) tm.h = pad(hh + 12) + ':' + mi; }
    const fecha = dt ? ymd(dt.d) : ymd(today);
    const clean = (p, rxs, lead) => { let q = p; for (const r of rxs) if (r) q = cut(q, r); return cap1(tidy(q, lead)); };
    if (RX.plan.test(n)) {
      const texto = clean(p0, [/\b(?:con ella|con el(?=\s+(?:el|este|esta|hoy|manana|pasado|a las|en la|lunes|martes|miercoles|jueves|viernes|sabado|domingo)\b|\s*$)|con mi novia|con mi novio|juntos|los dos|nosotros|con mi amor)\b/, /\b(?:quiero|vamos a|hagamos|hacer|tenemos|un|una)\b/, tm && tm.rx, /\bde la (?:manana|tarde|noche)\b/, dt && dt.rx], 'de|a|el|la|para|y|un|una');
      return { kind: 'plan', texto: texto || 'Plan juntos', fecha: dt ? ymd(dt.d) : '', hora: tm ? tm.h : '' };
    }
    const am0 = amountOf(n);
    const RXD_YO = /\b(le debo|les debo|debo|me presto|me prestaron|quede debiendo|le quede debiendo|estoy debiendo|le estoy debiendo|tengo una deuda(?: de| con)?|una deuda(?: de| con)?)\b/;
    const RXD_EL = /\b(me debe|me deben|le preste|les preste|le fie|le preste plata|preste|prestamos|le prestamos)\b/;
    if (am0 && !/\bpagar/.test(n) && (RXD_EL.test(n) || RXD_YO.test(n))) {
      const dir = RXD_EL.test(n) ? 'meDeben' : 'debo';
      const first = P(raw.split(/[,;]|\s+(?:y\s+)?(?:se lo|se la|le pago|me paga|lo pago|para el|hasta el|antes del?)\s/)[0]);
      let quien = clean(first, [am0.rx, RXD_YO, RXD_EL, dt && dt.rx, tm && tm.rx, /\b(?:hoy|ayer|plata|dinero|prestad[oa]s?)\b/], 'a|al|a la|le|les|de|del|el|la|los|las|mi|me|que|y|un|una|unos|en|con');
      const qc = n.match(/\bcuotas? de\s+(.+)$/); const cu = qc ? amountOf(qc[1]) : null;
      if (cu) quien = cap1(tidy(cut(P(quien.toLowerCase()), /\bcuotas? de\b.*$/), 'a|al|de|del|el|la|y|en'));
      return { kind: 'deuda', dir, quien: quien.slice(0, 40), valor: am0.v, fecha: dt && !/\b(ayer|antier)\b/.test(n) ? ymd(dt.d) : '', cuota: cu && cu.v !== am0.v ? cu.v : '' };
    }
    const RXP = /\b(pagar|pagarle|pagarles|toca pagar|hay que pagar|tengo que pagar|debo pagar|cuota de|pago de la cuota)\b/;
    if (RXP.test(n) && !/\b(pague|pagamos|ya pague)\b/.test(n) && (dt || am0 || /\b(cada mes|mensual)/.test(n))) {
      const repetir = /\b(cada mes|mensual|mensualmente|todos los meses)\b/.test(n);
      let nombre = clean(p0, [am0 && am0.rx, /\b(?:recuerdame|recordarme|recordar|recordatorio(?:\s+de)?|tengo que|debo|hay que|toca|no olvidar|no olvides|agendar|agenda)\b/, /\bpagar(?:le|les)?\b/, dt && dt.rx, tm && tm.rx, /\b(?:cada mes|mensual(?:mente)?|todos los meses)\b/, /\bde la (?:manana|tarde|noche)\b/, /\b(?:hoy|manana|pasado manana)\b/], 'a|al|el|la|los|las|de|del|mi|mis|y|un|una|que');
      let cat = 'Otros'; for (const k in CATS) if (CATS[k].test(n)) { cat = k; break; }
      return { kind: 'pago', nombre: (nombre || 'Pago').slice(0, 50), valor: am0 ? am0.v : '', fecha: dt ? ymd(dt.d) : '', hora: tm ? tm.h : '', repetir, cat };
    }
    // Saldo: «tengo 300 mil», «mi saldo es 400 mil», «tengo 1 millón en Nequi» → cuánta plata tienes (no es gasto ni ingreso).
    if (am0 && RX_SALDO.test(n) && !RX_NOSALDO.test(n) && !RX.gasto.test(n) && !RX.ingreso.test(n)) {
      let cuenta = ''; for (const [r, v] of CUENTAS) if (r.test(n)) { cuenta = v; break; }
      return { kind: 'saldo', valor: am0.v, cuenta };
    }
    const rel = relOf(n);
    if ((RX_REM.test(n) && (rel || tm || dt || /\b(ahorita|ahoritica|ya mismo|ahora|ahorita mismo|en un rato)\b/.test(n))) || (rel && !/\b(entrene|camine|corri|trote|gaste|pague|compre|estudie|lei|dormi)\b/.test(n) && !amountOf(n))) {
      let texto = clean(p0, [RX_REM, rel && rel.rx, tm && tm.rx, dt && dt.rx, /\bde la (?:manana|tarde|noche)\b/, /\b(?:ahorita mismo|ahoritica|ahorita|ya mismo|ahora)\b/, /\b(?:hoy|manana|pasado manana)\b/, /\b(?:tengo que|debo|hay que|toca)\b/], 'que|de|a|el|la|para|y|lo|me|una|un|por favor|porfa');
      texto = texto.replace(/\b(?:por favor|porfa|porfis)\b/gi, '').replace(/\s+([,.;:])/g, '$1').replace(/[,.;:\s]+$/, '').replace(/\s{2,}/g, ' ').trim();
      if (!texto && /alarma/.test(n)) texto = 'Alarma';
      const dia = !rel && !tm && dt && ymd(dt.d) !== ymd(today); let at = dia ? new Date(dt.d.getFullYear(), dt.d.getMonth(), dt.d.getDate(), 9, 0).getTime() : remAt(today, dt, tm, rel);
      if (at <= today.getTime()) at = today.getTime() + 15 * 60000;
      return { kind: 'rem', texto: cap1(texto) || 'Recordatorio', at, auto: !rel && !tm && !dia, dia };
    }
    if (RX.tarea.test(n) && !(RX.gasto.test(n) && amountOf(n))) {
      let texto = clean(p0, [/\b(?:recuerdame|recordarme|recordar|recordatorio(?:\s+(?:de|para))?|tengo que|debo|pendiente(?:\s+de)?|agendame|agendar|agenda|no olvidar|no olvides|ponme una alarma(?: para)?|pon una alarma(?: para)?|alarma(?: para)?|vence|se vence|vencimiento(?: de(?:l)?)?)\b/, tm && tm.rx, /\bde la (?:manana|tarde|noche)\b/, dt && dt.rx, /\b(?:ahorita mismo|ahoritica|ahorita|ya mismo)\b/], 'que|de|a|el|la|para|y|lo|tengo|una|un');
      texto = texto.replace(/^(?:me levanto|levantarme|despertarme|me despierto)\b/i, 'Levantarme');
      if (!texto && /levant|despert/.test(n)) texto = 'Levantarme';
      if (!texto && /alarma/.test(n)) texto = 'Alarma';
      return { kind: 'task', texto: texto || cap1(raw.trim()), fecha: dt ? ymd(dt.d) : (tm ? ymd(today) : ''), hora: tm ? tm.h : '' };
    }
    const am = amountOf(n);
    if (am) {
      let tipo = RX.ahorro.test(n) ? 'Ahorro' : RX.ingreso.test(n) && !RX.gasto.test(n) ? 'Ingreso' : 'Gasto';
      let medio = ''; for (const [r, v] of MEDIOS) if (r.test(n)) { medio = v; break; }
      const compartido = new RegExp(RX_SHARED.source).test(n);
      let cat = 'Otros';
      if (tipo === 'Gasto') { for (const k in CATS) if (CATS[k].test(n)) { cat = k; break; } }
      else if (tipo === 'Ingreso') { cat = 'Otros ingresos'; for (const [r, v] of CAT_ING) if (r.test(n)) { cat = v; break; } }
      else cat = 'Ahorro';
      let concepto = clean(p0, [am.rx, VERBS, RX_MEDIO, RX_SHARED, /\b(?:pesos?\s+)?colombianos?\b|\bpesos\b|\bcop\b/, dt && dt.rx, /\b(?:hoy|ayer|antier)\b/], LEAD_MOV);
      if (concepto && !/[a-záéíóúñü]/i.test(concepto)) concepto = '';
      if (!concepto || /^\d+$/.test(concepto)) concepto = tipo === 'Gasto' ? cat : tipo === 'Ahorro' ? 'Ahorro' : 'Ingreso';
      return { kind: 'mov', abono: /\babon/.test(n), tipo, valor: am.v, concepto: concepto.slice(0, 60), cat, bolsillo: tipo === 'Ahorro' ? 'Ahorro' : tipo === 'Ingreso' ? '' : BOLSILLO[cat] || 'Libre', medio, fecha, compartido };
    }
    const PAST = /\b(entrene|fui|hice|corri|trote|nade|camine|tome|me tome|jugue|monte|termine|sali)\b/;
    const ACT = /^(?:(?:hoy|manana|pasado manana|el \w+|este \w+)\s+)?(?:a las \d{1,2}\s+)?(llamar|comprar|llevar|pagar|recoger|enviar|mandar|hacer|ir|sacar|lavar|limpiar|revisar|terminar|cocinar|organizar|cancelar|devolver|entregar|imprimir|buscar|arreglar|estudiar|leer|escribir|visitar|preparar|reservar|cambiar|pedir|tramitar|sacar)\b/;
    const taskOf = () => { let texto = clean(p0, [dt && dt.rx, tm && tm.rx, /\bde la (?:manana|tarde|noche)\b/, /\b(?:hoy|manana|pasado manana)\b/], 'a|el|la|de|para'); return { kind: 'task', texto: texto || cap1(raw.trim()), fecha: dt ? ymd(dt.d) : (tm ? ymd(today) : ''), hora: tm ? tm.h : '' }; };
    if ((tm || (dt && !/\b(ayer|antier|anteayer)\b/.test(n))) && !PAST.test(n) && /\b(gym|gimnasio|entrenar|correr|trotar|nadar|rutina|pierna|pecho)\b/.test(n)) return taskOf();
    const h = {};
    let m = n.match(/(\d+)\s*vasos?/); if (m && /agua|vaso/.test(n)) h.agua = +m[1]; else if (/\b(tome|me tome)\b.*\bagua\b/.test(n)) h.agua = 1;
    m = n.match(/(\d[\d.]*)\s*pasos\b/); if (m) h.pasos = parseInt(m[1].replace(/\./g, ''), 10);
    m = n.match(/(\d+(?:[.,]\d+)?)\s*(?:km|kilometros)\b/); if (m) h.km = parseFloat(m[1].replace(',', '.'));
    if (/\b(entrene|entreno|fui al gym|fui al gimnasio|hice ejercicio|gimnasio|gym|corri|trote|nade|monte bici|jugue futbol|hice pierna|hice pecho|hice brazo|rutina)\b/.test(n)) h.entreno = true;
    m = n.match(/(\d+)\s*(?:min|minutos)\b/); if (m && (h.entreno || /camin|corr|trot|nad|bici/.test(n))) h.min = +m[1];
    if (Object.keys(h).length) { h.kind = 'habit'; h.fecha = fecha; return h; }
    if (ACT.test(n) || tm || (dt && !/\b(ayer|antier|anteayer)\b/.test(n) && !/^\s*(hoy)\b/.test(n))) return taskOf();
    return { kind: 'unknown', texto: cap1(raw.trim()), fecha };
  }
  const SPLIT = /\.(?=\s|$)|[;\n]+|\s+y\s+(?=(?:manana|hoy|ayer|recuerdame|avisame|recordarme|gaste|pague|compre|me llego|me llegaron|recibi|tome|camine|entrene|ahorre|separe|tengo|debo|me quedan?|me pagaron|me dieron|me entraron|ingrese|cobre|gane|le preste|preste|le debo|me deben?|mi saldo)\b)|,\s*(?=(?:manana|hoy|ayer|recuerdame|avisame|recordarme|gaste|pague|compre|me llego|recibi|tome|camine|entrene|ahorre|separe|tengo|me quedan?|me pagaron|me dieron|me entraron|ingrese|cobre|gane|le preste|preste|mi saldo)\b)/g;
  const RX_YAMT = new RegExp('\\s+y\\s+(?=(?:\\$\\s*)?\\d[\\d.,]*\\s*(?:mil|lucas?|k|millones|millon|pesos)?\\b|(?:' + NWK + ')(?:\\s+\\w+)?\\s+(?:mil|lucas?|millones|millon)\\b)');
  function splitAmounts(part) {
    const n0 = P(part).n; if (!amountOf(n0) || RX.tarea.test(n0) || RX.plan.test(n0)) return [part];
    const mm = n0.match(RX_MILL); if (mm && /\sy\s/.test(mm[0])) return [part];
    const mr = n0.match(RX_MILR); if (mr && /\sy\s/.test(mr[0])) return [part];
    const out = []; let rest = part, guard = 0;
    while (guard++ < 6) { const nn = P(rest).n; const m = nn.match(RX_YAMT); if (!m) break;
      const right = rest.slice(m.index + m[0].length); if (!amountOf(P(right).n)) break;
      out.push(rest.slice(0, m.index)); rest = right; }
    out.push(rest); if (out.length === 1) return out;
    const verb = (P(out[0]).n.match(VERBS) || [''])[0]; VERBS.lastIndex = 0;
    return out.map((x, i) => i && verb && !P(x).n.match(VERBS) ? (VERBS.lastIndex = 0, verb + ' ' + x) : (VERBS.lastIndex = 0, x));
  }
  function parse(raw, today = new Date()) {
    raw = String(raw).replace(/\b([ap])\.\s?m\.?/gi, '$1m')
      // Miles escritos con coma o espacio (dictado del celular): «17,500» / «17 500» → «17.500». «2,5» no cambia.
      .replace(/\b\d{1,3}(?:,\d{3})+(?![\d,])/g, m => m.replace(/,/g, '.'))
      .replace(/\b(\d{1,3})((?:\s\d{3})+)(?!\d)(?!\s*(?:pasos|vasos|metros|calorias))/g, (m, a, b) => a + b.replace(/\s/g, '.'));
    const p = P(raw); const parts = []; let last = 0, m; const r = new RegExp(SPLIT.source, 'g');
    while ((m = r.exec(p.n))) { parts.push(p.o.slice(last, m.index)); last = m.index + m[0].length; }
    parts.push(p.o.slice(last));
    return parts.map(s => s.trim()).filter(s => s.length > 1).flatMap(splitAmounts).map(s => s.trim()).filter(s => s.length > 1).map(s => parseOne(s, today)).filter(Boolean);
  }

  // ---------- Statistics ----------
  const monthOf = s => s.slice(0, 7);
  const prevMonth = mk => { const [y, m] = mk.split('-').map(Number); const d = new Date(y, m - 2, 1); return d.getFullYear() + '-' + pad(d.getMonth() + 1); };
  const weekStart = d => addDays(d, -((d.getDay() + 6) % 7));
  function sums(movs, mk, uptoDay) {
    const r = { ing: 0, gas: 0, aho: 0, cat: {}, bol: { Fijos: 0, Libre: 0, Ahorro: 0 } };
    for (const x of movs) { if (monthOf(x.fecha) !== mk) continue; if (uptoDay && +x.fecha.slice(8) > uptoDay) continue;
      const v = +x.valor || 0;
      if (x.tipo === 'Ingreso') r.ing += v; else if (x.tipo === 'Ahorro') { r.aho += v; r.bol.Ahorro += v; }
      else { r.gas += v; r.cat[x.cat] = (r.cat[x.cat] || 0) + v; const b = x.bolsillo || BOLSILLO[x.cat] || 'Libre'; r.bol[b] = (r.bol[b] || 0) + v; } }
    return r;
  }
  function budget(app, movs, today) {
    const mk = monthOf(ymd(today)); const s = sums(movs, mk);
    const ref = Math.max(s.ing, +app.ingresoMensual || 0);
    const dim = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
    const libreMes = ref * (app.plan.libre / 100);
    const semanal = libreMes * 7 / dim;
    const ws = ymd(weekStart(today)); const te = ymd(today);
    let libreSemana = 0; for (const x of movs) if (x.tipo === 'Gasto' && (x.bolsillo || BOLSILLO[x.cat]) === 'Libre' && x.fecha >= ws && x.fecha <= te) libreSemana += +x.valor || 0;
    let hoy = 0; for (const x of movs) if (x.tipo === 'Gasto' && x.fecha === te) hoy += +x.valor || 0;
    const prev = sums(movs, prevMonth(mk), today.getDate());
    return { s, ref, libreMes, semanal, libreSemana, dispSemana: semanal - libreSemana, hoy, prevGas: prev.gas,
      meta: { Fijos: ref * app.plan.fijos / 100, Libre: libreMes, Ahorro: ref * app.plan.ahorro / 100 } };
  }
  // Tu plata: lo último que dijiste que tienes + lo que entró − lo que gastaste desde ese momento.
  // Los ahorros siguen siendo tuyos: no se restan. saldo = { base, at, cuentas: { Nequi: { v, at } } }
  function plata(app, movs) {
    const sd = app && app.saldo; if (!sd || !(+sd.at)) return null;
    let ing = 0, gas = 0, n = 0;
    for (const x of movs || []) { if (!(+x.at > +sd.at)) continue; const v = +x.valor || 0; if (x.tipo === 'Ingreso') { ing += v; n++; } else if (x.tipo === 'Gasto') { gas += v; n++; } }
    return { total: (+sd.base || 0) + ing - gas, base: +sd.base || 0, at: +sd.at, ing, gas, n, cuentas: sd.cuentas || {} };
  }
  // «tengo X» reemplaza todo; «tengo X en Nequi» solo cambia lo de Nequi y deja lo demás.
  function setSaldo(app, movs, valor, cuenta, now) {
    const cur = plata(app, movs); const v = Math.max(0, +valor || 0); const prev = app.saldo || null;
    let base, cuentas = {};
    if (cuenta) { cuentas = Object.assign({}, (prev && prev.cuentas) || {}); const before = cuentas[cuenta] ? +cuentas[cuenta].v || 0 : 0; base = cur ? cur.total - before + v : v; cuentas[cuenta] = { v, at: now }; }
    else base = v;
    return { base, at: now, cuentas };
  }
  function daily(movs, today, n) { const out = []; for (let i = n - 1; i >= 0; i--) { const d = ymd(addDays(today, -i)); let v = 0; for (const x of movs) if (x.tipo === 'Gasto' && x.fecha === d) v += +x.valor || 0; out.push({ d, v }); } return out; }
  function streak(habits, today, ok) { let k = 0; for (let i = 0; i < 400; i++) { const h = habits[ymd(addDays(today, -i))]; if (h && ok(h)) k++; else if (i === 0) continue; else break; } return k; }
  function nextDue(f, today) { const day = Math.min(+f.dia || 1, 28 + 3); let d = new Date(today.getFullYear(), today.getMonth(), day); if (d.getMonth() !== today.getMonth()) d = new Date(today.getFullYear(), today.getMonth() + 1, 0); return d; }
  function suggestions(st, today) {
    const out = []; const t = ymd(today); const mk = monthOf(t); const app = st.app; const b = budget(app, st.movs, today);
    for (const f of app.fijos || []) { if ((f.pagado || {})[mk]) continue; const d = nextDue(f, today); const days = Math.round((d - fromYmd(t)) / 864e5);
      if (days < 0) out.push({ p: 0, c: 'coral', tx: f.nombre + ' venció el ' + d.getDate() + ': ' + money(f.valor), act: 'paidFijo', id: f.id, btn: 'Ya pagué' });
      else if (days <= 3) out.push({ p: 1, c: 'ambar', tx: f.nombre + (days === 0 ? ' vence hoy' : days === 1 ? ' vence mañana' : ' vence en ' + days + ' días') + ': ' + money(f.valor), act: 'paidFijo', id: f.id, btn: 'Ya pagué' }); }
    const dd = today.getDate(); const dim = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
    if ((dd === 15 || dd === 16 || dd === dim || dd === 1) && b.s.aho < b.meta.Ahorro) out.push({ p: 2, c: 'menta', tx: 'Día de quincena: separa ' + money(Math.max(0, (b.meta.Ahorro - b.s.aho) / (dd <= 16 && dd !== 1 ? 2 : 1))) + ' para tu ahorro antes de gastar.', act: 'goPlata', btn: 'Ver plan' });
    if (b.semanal > 0 && b.libreSemana > b.semanal * 0.8) out.push({ p: 3, c: 'coral', tx: b.libreSemana > b.semanal ? 'Te pasaste ' + money(b.libreSemana - b.semanal) + ' del gasto libre de la semana.' : 'Llevas el ' + Math.round(b.libreSemana / b.semanal * 100) + ' % del gasto libre de la semana.', act: 'goPlata', btn: 'Ver' });
    const pend = (app.tasks || []).filter(x => !x.hecho && x.fecha && x.fecha <= t);
    if (pend.length) out.push({ p: 4, c: 'cielo', tx: pend.length === 1 ? 'Pendiente: ' + pend[0].texto : 'Tienes ' + pend.length + ' pendientes para hoy.', act: 'goAgenda', btn: 'Ver' });
    const h = (app.habits || {})[t] || {};
    if (today.getHours() >= 15 && (h.agua || 0) < (app.aguaMeta || 8) / 2) out.push({ p: 5, c: 'cielo', tx: 'Vas en ' + (h.agua || 0) + ' de ' + (app.aguaMeta || 8) + ' vasos de agua hoy.', act: 'addAgua', btn: '+1 vaso' });
    if (today.getDay() === 0) out.push({ p: 6, c: 'lila', tx: 'Es domingo: revisa tu semana en 5 minutos.', act: 'review', btn: 'Revisar' });
    if (b.prevGas > 0 && b.s.gas > b.prevGas * 1.15) out.push({ p: 7, c: 'ambar', tx: 'Este mes llevas ' + Math.round((b.s.gas / b.prevGas - 1) * 100) + ' % más gasto que el mes pasado a esta fecha.', act: 'goPlata', btn: 'Ver' });
    return out.sort((a, z) => a.p - z.p).slice(0, 3);
  }
  function review(st, today) {
    const app = st.app; const days = []; for (let i = 6; i >= 0; i--) days.push(ymd(addDays(today, -i)));
    const H = days.map(d => (app.habits || {})[d] || {});
    const agua = H.reduce((a, h) => a + (h.agua || 0), 0) / 7; const pasos = H.reduce((a, h) => a + (h.pasos || 0), 0) / 7; const ent = H.filter(h => h.entreno).length;
    const tks = (app.tasks || []).filter(x => x.fecha && x.fecha >= days[0] && x.fecha <= days[6]); const hechas = tks.filter(x => x.hecho).length;
    const b = budget(app, st.movs, today); const tips = [];
    const am = app.aguaMeta || 8, pm = app.pasosMeta || 10000;
    if (agua >= am * 0.9) tips.push({ tx: 'Cumpliste el agua casi todos los días. ¿Subir la meta a ' + (am + 1) + ' vasos?', act: 'setAgua', v: am + 1 });
    else if (agua < am * 0.5 && am > 4) tips.push({ tx: 'El agua va por debajo de la mitad. ¿Bajar la meta a ' + (am - 2) + ' vasos para arrancar?', act: 'setAgua', v: am - 2 });
    if (pasos >= pm * 0.9) tips.push({ tx: 'Pasos casi siempre cumplidos. ¿Subir a ' + Math.round(pm * 1.1 / 500) * 500 + '?', act: 'setPasos', v: Math.round(pm * 1.1 / 500) * 500 });
    else if (pasos > 0 && pasos < pm * 0.5) tips.push({ tx: '¿Bajar la meta de pasos a ' + Math.max(2000, Math.round(pm * 0.7 / 500) * 500) + ' y subirla poco a poco?', act: 'setPasos', v: Math.max(2000, Math.round(pm * 0.7 / 500) * 500) });
    if (tks.length >= 4 && hechas / tks.length < 0.5) tips.push({ tx: 'Cumpliste menos de la mitad de las tareas. Prueba con máximo 3 por día.' });
    if (b.libreSemana > b.semanal && b.semanal > 0) tips.push({ tx: 'El gasto libre se pasó esta semana. Revisa la categoría que más subió.' });
    return { agua, pasos, ent, tks: tks.length, hechas, gastoSemana: b.libreSemana, semanal: b.semanal, tips };
  }
  const when = (raw, today) => { const n = norm(String(raw)); const dt = dateOf(n, today); const tm = timeOf(n); return { fecha: dt ? ymd(dt.d) : '', hora: tm ? tm.h : '' }; };
  const firstNum = raw => { const m = norm(String(raw)).match(/(\d+(?:[.,]\d+)?)/); return m ? parseFloat(m[1].replace(',', '.')) : null; };
  const catGuess = t => { const n = norm(t || ''); for (const k in CATS) if (CATS[k].test(n)) return k; return 'Otros'; };

  /* ===================== Racha ===================== */
  // Estado guardado en el documento de la persona (app.racha):
  //   dias: { 'AAAA-MM-DD': 1 (usó la app) | 'f' (protector usado) | 'x' (ahí se rompió) }
  //   prot: protectores ❄️ (0-2) · record · rotas: [{ fin, len }] · med: { id: fecha } · protDia · visto (lo que ya se celebró)
  // Las mismas funciones corren en la app y en el servidor (Siri, avisos), así que dan el mismo resultado.
  const RPROT_MAX = 2, RDIAS_MAX = 420;
  const dPlus = (d, n) => ymd(addDays(fromYmd(d), n));
  const rachaNorm = r => { r = r && typeof r === 'object' ? r : {}; const dias = {}; const keep = Object.keys(r.dias || {}).sort().slice(-RDIAS_MAX); for (const k of keep) dias[k] = r.dias[k];
    return { dias, prot: Math.max(0, Math.min(RPROT_MAX, +r.prot || 0)), record: +r.record || 0, rotas: (r.rotas || []).slice(-30), med: Object.assign({}, r.med || {}), protDia: r.protDia || '', visto: Object.assign({}, r.visto || {}) }; };
  // Días con 1 seguidos (los ❄️ no suman pero no cortan) terminando en «fin».
  const rachaLen = (r, fin) => { let n = 0, d = fin, guard = 0; while ((r.dias[d] === 1 || r.dias[d] === 'f') && guard++ < 1000) { if (r.dias[d] === 1) n++; d = dPlus(d, -1); } return n; };
  // Aplica protectores o rompe la racha por los días sin uso, hasta ayer.
  const rachaProcess = (r, hoy) => { const past = Object.keys(r.dias).filter(d => d < hoy).sort(); if (!past.length) return false;
    const last = past[past.length - 1]; if (r.dias[last] === 'x') return false; let d = dPlus(last, 1), ch = false, guard = 0;
    while (d < hoy && guard++ < 800) { if (!r.dias[d]) { if (r.prot > 0) { r.prot--; r.dias[d] = 'f'; ch = true; } else { const len = rachaLen(r, dPlus(d, -1)); r.dias[d] = 'x'; if (len > 0) r.rotas.push({ fin: d, len }); ch = true; break; } } d = dPlus(d, 1); }
    return ch; };
  // Marca días con uso. Devuelve qué pasó (para celebrar).
  const rachaSync = (r0, activos, hoy) => { const r = rachaNorm(r0); const ev = { hoyNuevo: false, prot: false, cambio: false };
    const fix = d => { const v = r.dias[d]; if (v === 1) return; if (v === 'f') r.prot = Math.min(RPROT_MAX, r.prot + 1); if (v === 'x') r.rotas = r.rotas.filter(z => z.fin !== d); r.dias[d] = 1; ev.cambio = true; };
    const act = [...new Set(activos || [])].filter(d => /^\d{4}-\d{2}-\d{2}$/.test(d) && d <= hoy).sort();
    for (const d of act) if (d < hoy && d >= dPlus(hoy, -RDIAS_MAX)) fix(d);
    if (rachaProcess(r, hoy)) ev.cambio = true;
    if (act.includes(hoy) && r.dias[hoy] !== 1) { r.dias[hoy] = 1; ev.hoyNuevo = true; ev.cambio = true; }
    const v = rachaView(r, hoy);
    if (v.hoy && v.count > 0 && v.count % 7 === 0 && r.protDia !== hoy && r.prot < RPROT_MAX) { r.prot++; r.protDia = hoy; ev.prot = true; ev.cambio = true; }
    if (v.count > r.record) { r.record = v.count; ev.cambio = true; }
    return { r, ev, v: rachaView(r, hoy) }; };
  // Lo que se muestra: número, estado y la semana.
  const rachaView = (r0, hoy) => { const r = r0 && r0.dias ? r0 : rachaNorm(r0); const ay = dPlus(hoy, -1); const hoyOn = r.dias[hoy] === 1;
    const count = rachaLen(r, hoyOn ? hoy : ay); const ult = r.rotas[r.rotas.length - 1];
    const estado = hoyOn ? 'encendida' : count > 0 ? (r.dias[ay] === 'f' ? 'congelada' : 'pendiente') : ult && ult.fin >= dPlus(hoy, -2) ? 'rota' : 'nueva';
    const semana = []; for (let i = 6; i >= 0; i--) { const d = dPlus(hoy, -i); const v = r.dias[d]; semana.push({ d, v: v === 1 ? 'on' : v === 'f' ? 'hielo' : d === hoy ? 'hoy' : v === 'x' || (d < hoy && !v) ? 'off' : 'nada' }); }
    const sig = RMED.filter(m => m.n).find(m => m.n > Math.max(count, 0));
    return { count, hoy: hoyOn, estado, prot: r.prot, protMax: RPROT_MAX, record: Math.max(r.record, count), rota: estado === 'rota' ? ult : null, semana, sig: sig ? { id: sig.id, t: sig.t, e: sig.e, faltan: sig.n - count } : null }; };
  // Medallas. n = días de racha; las demás se revisan con datos de la persona (ctx).
  const RMED = [
    { id: 'primer', e: '👣', t: 'Primer paso', d: 'Usaste Daily App por primera vez', ok: (r, c) => c.dias >= 1 },
    { id: 'r3', n: 3, e: '🔥', t: 'Chispa', d: '3 días seguidos' },
    { id: 'r7', n: 7, e: '🏅', t: 'Semana en llamas', d: '7 días seguidos' },
    { id: 'r14', n: 14, e: '⚡', t: 'Imparable', d: '14 días seguidos' },
    { id: 'r30', n: 30, e: '🏆', t: 'Un mes de fuego', d: '30 días seguidos' },
    { id: 'r60', n: 60, e: '💎', t: 'Diamante', d: '60 días seguidos' },
    { id: 'r100', n: 100, e: '💯', t: 'Centenario', d: '100 días seguidos' },
    { id: 'r365', n: 365, e: '👑', t: 'Leyenda', d: 'Un año entero sin fallar' },
    { id: 'hielo', e: '🧊', t: 'Salvado por el hielo', d: 'Un protector salvó tu racha', ok: r => Object.values(r.dias).includes('f') },
    { id: 'fenix', e: '🌱', t: 'Volviste más fuerte', d: 'Rompiste una racha y lograste otra de 7 días', ok: (r, c) => r.rotas.length > 0 && c.count >= 7 },
    { id: 'madrugador', e: '🌅', t: 'Madrugador', d: 'Anotaste algo antes de las 7 a. m.', ok: (r, c) => c.madrugo },
    { id: 'buho', e: '🦉', t: 'Búho', d: 'Anotaste algo después de las 10 p. m.', ok: (r, c) => c.trasnocho },
    { id: 'siri', e: '🎙️', t: 'Le hablas a Siri', d: '10 registros por voz con Siri', ok: (r, c) => c.siri >= 10 },
    { id: 'alcancia', e: '🐷', t: 'Alcancía', d: 'Tu primer ahorro', ok: (r, c) => c.ahorros >= 1 },
    { id: 'saldada', e: '🎉', t: 'Deuda saldada', d: 'Pagaste una deuda completa', ok: (r, c) => c.saldadas >= 1 },
    { id: 'ordenado', e: '🗂️', t: 'Ordenado', d: '10 gastos y ninguno sin categoría', ok: (r, c) => c.gastos >= 10 && c.sinCat === 0 },
    { id: 'pareja', e: '💞', t: 'En pareja', d: 'Conectaste a tu pareja', ok: (r, c) => c.pareja },
    { id: 'cien', e: '📚', t: 'Cien registros', d: '100 movimientos anotados', ok: (r, c) => c.movs >= 100 }
  ];
  const rachaMedals = (r, ctx, hoy) => { const v = rachaView(r, hoy); const c = Object.assign({ dias: Object.values(r.dias).filter(x => x === 1).length, count: v.count }, ctx || {}); const nuevas = [];
    for (const m of RMED) { if (r.med[m.id]) continue; const ok = m.n ? Math.max(r.record, v.count) >= m.n : m.ok(r, c); if (ok) { r.med[m.id] = hoy; nuevas.push(m); } }
    return nuevas; };
  const racha = { norm: rachaNorm, sync: rachaSync, view: rachaView, medals: rachaMedals, MED: RMED, process: rachaProcess, len: rachaLen };
  // Unir cambios de dos aparatos sobre la misma versión de partida (base):
  // lo que cambió en «mío» y lo que cambió en «suyo» se conservan los dos.
  // Listas con id se unen por id; si los dos cambian el mismo dato, gana «mío» (lo último que se tocó aquí).
  const J = v => JSON.stringify(v);
  const same = (a, b) => J(a) === J(b);
  const isObj = v => v && typeof v === 'object' && !Array.isArray(v);
  const byId = a => Array.isArray(a) && a.length > 0 && a.every(x => isObj(x) && x.id !== undefined && x.id !== null);
  function merge3(base, mine, theirs) {
    if (same(mine, theirs)) return mine;
    if (same(mine, base)) return theirs;
    if (same(theirs, base)) return mine;
    if (isObj(mine) && isObj(theirs)) { const b = isObj(base) ? base : {}; const out = {};
      for (const k of new Set([...Object.keys(theirs), ...Object.keys(mine)])) {
        const inM = k in mine, inT = k in theirs, inB = k in b;
        if (inM && inT) out[k] = merge3(b[k], mine[k], theirs[k]);
        else if (inM) { if (!inB || !same(mine[k], b[k])) out[k] = mine[k]; }      // ellos lo borraron: se queda solo si yo lo cambié
        else if (!inB || !same(theirs[k], b[k])) out[k] = theirs[k]; }              // yo lo borré: se queda solo si ellos lo cambiaron
      return out; }
    if (Array.isArray(mine) && Array.isArray(theirs)) { const b = Array.isArray(base) ? base : [];
      if ((byId(mine) || !mine.length) && (byId(theirs) || !theirs.length) && (byId(b) || !b.length) && (mine.length || theirs.length)) {
        const key = x => String(x.id); const mB = new Map(b.map(x => [key(x), x])), mM = new Map(mine.map(x => [key(x), x])), mT = new Map(theirs.map(x => [key(x), x]));
        const out = [];
        for (const x of mine) { const k = key(x), bx = mB.get(k);
          if (mT.has(k)) out.push(merge3(bx, x, mT.get(k)));
          else if (!bx || !same(x, bx)) out.push(x); }                             // ellos lo borraron y yo no lo toqué: se va
        for (const x of theirs) { const k = key(x); if (mM.has(k)) continue; const bx = mB.get(k);
          if (!bx || !same(x, bx)) out.push(x); }                                   // yo lo borré y ellos no lo tocaron: se va
        return out; }
      // Listas simples (ids, textos, registros sin id): se suman las altas y se quitan las bajas de cada lado
      const bS = new Set(b.map(J)), mS = new Set(mine.map(J)), tS = new Set(theirs.map(J));
      const out = theirs.filter(x => !(bS.has(J(x)) && !mS.has(J(x))));
      const have = new Set(out.map(J));
      for (const x of mine) { const k = J(x); if (!bS.has(k) && !tS.has(k) && !have.has(k)) { out.push(x); have.add(k); } }
      return out; }
    return mine;
  }
  /* ---------- Motor central de períodos e indicadores ----------
     Todo es puro (sin DOM ni red) para que la app, la API y las pruebas
     calculen exactamente lo mismo. Fechas siempre 'YYYY-MM-DD' locales. */
  const dim = (y, m) => new Date(y, m, 0).getDate(); // m = 1..12
  const diffDays = (a, b) => Math.round((fromYmd(b) - fromYmd(a)) / 864e5);
  // period('semana','2026-12-19',{weekStart:1,today:'2026-12-19'}) → {from,to,days,elapsed,partial,prev,prevComparable}
  function period(kind, ref, o = {}) {
    const today = o.today || ymd(new Date()), r = fromYmd(ref || today), ws = o.weekStart === 0 ? 0 : 1;
    let f, t;
    if (kind === 'hoy') f = t = today;
    else if (kind === 'ayer') f = t = ymd(addDays(fromYmd(today), -1));
    else if (kind === 'dia') f = t = ymd(r);
    else if (kind === 'semana') { const s = addDays(r, -((r.getDay() - ws + 7) % 7)); f = ymd(s); t = ymd(addDays(s, 6)); }
    else if (kind === 'mes') { f = ymd(new Date(r.getFullYear(), r.getMonth(), 1)); t = ymd(new Date(r.getFullYear(), r.getMonth() + 1, 0)); }
    else if (kind === 'trimestre') { const q = Math.floor(r.getMonth() / 3) * 3; f = ymd(new Date(r.getFullYear(), q, 1)); t = ymd(new Date(r.getFullYear(), q + 3, 0)); }
    else if (kind === 'anio') { f = r.getFullYear() + '-01-01'; t = r.getFullYear() + '-12-31'; }
    else if (kind === 'rango') { f = o.from; t = o.to; if (!f || !t || f > t) return null; }
    else if (kind === 'todo') { f = o.from || '1970-01-01'; t = o.to || today; }
    else return null;
    const days = diffDays(f, t) + 1;
    const elapsed = today < f ? 0 : today > t ? days : diffDays(f, today) + 1;
    const partial = elapsed < days;
    let prev = null, prevComparable = null;
    if (kind !== 'todo') {
      if (kind === 'mes') { const a = new Date(r.getFullYear(), r.getMonth() - 1, 1); prev = { from: ymd(a), to: ymd(new Date(a.getFullYear(), a.getMonth() + 1, 0)) }; }
      else if (kind === 'trimestre') { const a = new Date(r.getFullYear(), Math.floor(r.getMonth() / 3) * 3 - 3, 1); prev = { from: ymd(a), to: ymd(new Date(a.getFullYear(), a.getMonth() + 3, 0)) }; }
      else if (kind === 'anio') { const y = r.getFullYear() - 1; prev = { from: y + '-01-01', to: y + '-12-31' }; }
      else prev = { from: ymd(addDays(fromYmd(f), -days)), to: ymd(addDays(fromYmd(f), -1)) };
      // Un período en curso se compara con los mismos días transcurridos del anterior (nunca 10 días contra 30).
      const n = partial ? Math.max(elapsed, 1) : days;
      const pd = Math.min(n, diffDays(prev.from, prev.to) + 1);
      prevComparable = { from: prev.from, to: ymd(addDays(fromYmd(prev.from), pd - 1)), days: pd, truncated: pd < diffDays(prev.from, prev.to) + 1 };
    }
    return { kind, from: f, to: t, days, elapsed, partial, prev, prevComparable };
  }
  const inPeriod = (d, p) => !!p && d >= p.from && d <= p.to;
  // Variación segura: nunca divide entre cero; distingue "sin dato" (null) de 0.
  function variation(now, before) {
    if (now == null || before == null || isNaN(now) || isNaN(before)) return { abs: null, pct: null };
    const abs = now - before; return { abs, pct: before === 0 ? null : abs / Math.abs(before) * 100 };
  }
  const ppDiff = (a, b) => a == null || b == null ? null : a - b; // diferencia en puntos porcentuales
  const mean = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : null;
  const median = a => { if (!a.length) return null; const s = a.slice().sort((x, y) => x - y), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
  const wmean = (vals, w) => { const t = w.reduce((x, y) => x + y, 0); return t ? vals.reduce((x, v, i) => x + v * w[i], 0) / t : null; };
  const movavg = (a, n) => a.map((_, i) => i + 1 < n ? null : mean(a.slice(i + 1 - n, i + 1)));
  // Pendiente por mínimos cuadrados sobre puntos {x,y}; null si hay pocos datos.
  function slope(pts) {
    const n = pts.length; if (n < 2) return null;
    const mx = mean(pts.map(p => p.x)), my = mean(pts.map(p => p.y)); let nu = 0, de = 0;
    for (const p of pts) { nu += (p.x - mx) * (p.y - my); de += (p.x - mx) ** 2; } return de ? nu / de : 0;
  }
  /* evaluate(def, data) separa dos dimensiones que NO se mezclan:
     - tendencia: ¿mejora, está estable o empeora? (según la dirección favorable)
     - cumplimiento: ¿cumple la meta a esta fecha?
     def: { tipo:'subir'|'bajar'|'mantener'|'rango'|'acumular'|'frecuencia'|'binario', inicio, objetivo, min, max, desde, hasta, tolerancia(0-1), minDatos }
     data: { actual, serie:[{fecha,valor}], hoy } */
  function evaluate(def, data) {
    const hoy = data.hoy || ymd(new Date()), minDatos = def.minDatos == null ? 3 : def.minDatos, tol = def.tolerancia == null ? .1 : def.tolerancia;
    const serie = (data.serie || []).filter(x => x && x.valor != null && !isNaN(x.valor)).sort((a, b) => a.fecha < b.fecha ? -1 : 1);
    const actual = data.actual != null ? +data.actual : serie.length ? serie[serie.length - 1].valor : null;
    const out = { actual, esperado: null, progreso: null, desviacion: null, tendencia: 'insuficiente', cumplimiento: 'insuficiente', estado: 'insuficiente', suficiente: serie.length >= minDatos, proyeccion: null };
    if (actual == null) return out;
    const { tipo, inicio, objetivo } = def;
    // Valor esperado a la fecha: lineal entre inicio y objetivo (las metas con hitos pueden pasar su propio 'esperado').
    if (def.esperado != null) out.esperado = +def.esperado;
    else if (def.desde && def.hasta && inicio != null && objetivo != null && def.hasta > def.desde) {
      const k = Math.min(1, Math.max(0, diffDays(def.desde, hoy) / diffDays(def.desde, def.hasta))); out.esperado = inicio + (objetivo - inicio) * k; }
    if (tipo === 'rango') {
      const dentro = actual >= def.min && actual <= def.max; out.cumplimiento = dentro ? 'dentro' : actual > def.max ? 'sobre_limite' : 'bajo_objetivo';
      out.desviacion = dentro ? 0 : actual > def.max ? actual - def.max : actual - def.min; out.progreso = dentro ? 100 : null;
    } else if (tipo === 'binario') { out.progreso = actual ? 100 : 0; out.cumplimiento = actual ? 'alcanzado' : 'bajo_objetivo'; }
    else if (objetivo != null) {
      const base = inicio != null ? inicio : 0, span = objetivo - base;
      if (tipo === 'mantener') { out.desviacion = actual - objetivo; out.cumplimiento = Math.abs(actual - objetivo) <= Math.abs(objetivo) * tol ? 'dentro' : actual > objetivo ? 'sobre_limite' : 'bajo_objetivo'; }
      else {
        out.progreso = span === 0 ? (actual === objetivo ? 100 : null) : Math.max(0, (actual - base) / span * 100);
        const ok = tipo === 'bajar' ? actual <= objetivo : actual >= objetivo;
        if (ok) out.cumplimiento = 'alcanzado';
        else if (out.esperado != null) { out.desviacion = actual - out.esperado; const fav = tipo === 'bajar' ? -out.desviacion : out.desviacion; const mar = Math.abs(span) * tol;
          out.cumplimiento = fav >= -mar ? 'dentro' : fav >= -2 * mar ? 'bajo_objetivo' : 'en_riesgo'; }
        else out.cumplimiento = 'bajo_objetivo';
      }
    }
    // Tendencia: solo con suficientes observaciones; la dirección favorable depende del tipo.
    if (out.suficiente && serie.length >= 2) {
      const t0 = serie[0].fecha, sl = slope(serie.map(p => ({ x: diffDays(t0, p.fecha), y: p.valor })));
      const m = mean(serie.map(p => Math.abs(p.valor))) || 1, rel = sl * Math.max(1, diffDays(t0, serie[serie.length - 1].fecha)) / m;
      const fav = tipo === 'bajar' ? -rel : rel;
      out.tendencia = tipo === 'mantener' || tipo === 'rango' ? (Math.abs(rel) < .05 ? 'estable' : 'variable') : Math.abs(rel) < .03 ? 'estable' : fav > 0 ? 'mejorando' : 'empeorando';
      if (objetivo != null && sl && (tipo === 'subir' || tipo === 'bajar' || tipo === 'acumular') && (sl > 0) === (objetivo > actual)) {
        const dd = Math.ceil((objetivo - actual) / sl); if (isFinite(dd) && dd >= 0 && dd < 3650) out.proyeccion = { fecha: ymd(addDays(fromYmd(hoy), dd)), supuesto: 'ritmo lineal de los ' + serie.length + ' registros' }; }
    }
    out.estado = out.cumplimiento === 'alcanzado' ? 'alcanzado' : out.cumplimiento;
    return out;
  }
  return { period, inPeriod, variation, ppDiff, mean, median, wmean, movavg, slope, evaluate, merge3, catGuess, when, firstNum, parse, parseOne, plata, setSaldo, money, ymd, fromYmd, addDays, longDate, shortDate, norm, sums, budget, daily, streak, racha, suggestions, review, nextDue, monthOf, prevMonth, weekStart, BOLSILLO, MESES };
})();

export { L };
