// Arma el Excel "Mi economía" / "Economía de pareja" con los datos del momento.
// Cada fórmula lleva también su resultado ya calculado, para que se vea bien
// incluso en visores que no recalculan (vista previa del iPhone).
export const CATS = ["Hogar", "Servicios", "Transporte", "Comida", "Gustos", "Salud", "Otros"];
const MONEY = '"$"#,##0';
const MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];

const ymdParts = s => { const p = String(s || "").split("-").map(Number); return p.length === 3 && p[0] ? p : null; };
const utc = (y, m, d) => new Date(Date.UTC(y, m - 1, d));
export function bogotaToday(now = new Date()) {
  const f = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Bogota", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(now);
  const g = t => +f.find(x => x.type === t).value;
  return { y: g("year"), m: g("month"), d: g("day"), hh: g("hour") % 24, mi: g("minute") };
}

export function buildBook(ExcelJS, { kind, names, rows, now = new Date() }) {
  const couple = kind === "couple";
  const T = bogotaToday(now);
  const wb = new ExcelJS.Workbook();
  wb.creator = "Daily use app SD"; wb.created = now; wb.calcProperties.fullCalcOnLoad = true;

  // ---- datos ----
  const data = rows.map(r => { const p = ymdParts(r.fecha) || [T.y, T.m, T.d];
    return { date: utc(p[0], p[1], p[2]), y: p[0], m: p[1], concepto: String(r.concepto || ""), tipo: String(r.tipo || ""), cat: String(r.cat || ""), bolsillo: String(r.bolsillo || ""), medio: String(r.medio || ""), quien: String(r.quien || ""), valor: Number(r.valor) || 0, comp: !!r.compartido }; })
    .sort((a, b) => b.date - a.date);
  const sum = (f) => data.filter(f).reduce((a, x) => a + x.valor, 0);
  const inMonth = (x, y, m) => x.y === y && x.m === m;
  const prev = (y, m, k) => { let mm = m - k, yy = y; while (mm < 1) { mm += 12; yy--; } return [yy, mm]; };

  // ---- Resumen ----
  const R = wb.addWorksheet("Resumen", { views: [{ showGridLines: false }] });
  R.columns = [{ width: 30 }, { width: 16 }, { width: 16 }, { width: 16 }];
  R.getCell("A1").value = couple ? "Economía de pareja" : "Mi economía";
  R.getCell("A1").font = { size: 18, bold: true };
  R.getCell("A2").value = (couple ? names.join(" y ") + " · solo gastos «de los dos» · " : "") + "Actualizado el " + String(T.d).padStart(2, "0") + "/" + String(T.m).padStart(2, "0") + "/" + T.y + " a las " + String(T.hh).padStart(2, "0") + ":" + String(T.mi).padStart(2, "0");
  R.getCell("A2").font = { color: { argb: "FF666666" } };

  const M = "Movimientos!";
  const f = (tipo, ref, extra = "") => `SUMIFS(${M}$H:$H,${M}$C:$C,"${tipo}",${M}$A:$A,">="&${ref},${M}$A:$A,"<="&EOMONTH(${ref},0)${extra})`;
  R.getCell("A4").value = "Mes"; R.getCell("A4").font = { bold: true };
  R.getCell("B4").value = utc(T.y, T.m, 1); R.getCell("B4").numFmt = "mmmm yyyy"; R.getCell("B4").font = { bold: true };

  const [py, pm] = prev(T.y, T.m, 1);
  const ing = sum(x => x.tipo === "Ingreso" && inMonth(x, T.y, T.m));
  const gas = sum(x => x.tipo === "Gasto" && inMonth(x, T.y, T.m));
  const aho = sum(x => x.tipo === "Ahorro" && inMonth(x, T.y, T.m));
  const kp = couple
    ? [["Gastado juntos", f("Gasto", "$B$4"), gas], ["Gastado el mes pasado", f("Gasto", "EDATE($B$4,-1)"), sum(x => x.tipo === "Gasto" && inMonth(x, py, pm))]]
    : [["Entró", f("Ingreso", "$B$4"), ing], ["Gastado", f("Gasto", "$B$4"), gas], ["Ahorrado", f("Ahorro", "$B$4"), aho], ["Disponible", "B5-B6-B7", ing - gas - aho], ["Gastado el mes pasado", f("Gasto", "EDATE($B$4,-1)"), sum(x => x.tipo === "Gasto" && inMonth(x, py, pm))]];
  kp.forEach(([label, formula, result], i) => {
    const r = 5 + i; R.getCell("A" + r).value = label;
    const c = R.getCell("B" + r); c.value = { formula, result }; c.numFmt = MONEY; c.font = { bold: true };
  });
  const gasRow = couple ? 5 : 6;

  const head = (cells) => cells.forEach(a => { const c = R.getCell(a); c.font = { bold: true }; c.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FFEEF1F6" } }; });
  R.getCell("A11").value = "Gasto por categoría (este mes)"; R.getCell("A11").font = { bold: true, size: 13 };
  ["Categoría", "Gastado", "% del mes"].forEach((t, i) => { R.getRow(12).getCell(i + 1).value = t; }); head(["A12", "B12", "C12"]);
  CATS.forEach((cat, i) => {
    const r = 13 + i; const v = sum(x => x.tipo === "Gasto" && x.cat === cat && inMonth(x, T.y, T.m));
    R.getCell("A" + r).value = cat;
    R.getCell("B" + r).value = { formula: f("Gasto", "$B$4", `,${M}$D:$D,A${r}`), result: v }; R.getCell("B" + r).numFmt = MONEY;
    R.getCell("C" + r).value = { formula: `IF($B$${gasRow}=0,0,B${r}/$B$${gasRow})`, result: gas ? v / gas : 0 }; R.getCell("C" + r).numFmt = "0%";
  });

  R.getCell("A22").value = "Últimos 12 meses"; R.getCell("A22").font = { bold: true, size: 13 };
  (couple ? ["Mes", "Gastado juntos"] : ["Mes", "Entró", "Gastado", "Ahorrado"]).forEach((t, i) => { R.getRow(23).getCell(i + 1).value = t; });
  head(couple ? ["A23", "B23"] : ["A23", "B23", "C23", "D23"]);
  for (let i = 0; i < 12; i++) {
    const r = 24 + i; const [yy, mm] = prev(T.y, T.m, i);
    R.getCell("A" + r).value = { formula: `EDATE($B$4,-${i})`, result: utc(yy, mm, 1) }; R.getCell("A" + r).numFmt = "mmmm yyyy";
    const cols = couple ? [["B", "Gasto"]] : [["B", "Ingreso"], ["C", "Gasto"], ["D", "Ahorro"]];
    for (const [col, tipo] of cols) { const c = R.getCell(col + r); c.value = { formula: f(tipo, "A" + r), result: sum(x => x.tipo === tipo && inMonth(x, yy, mm)) }; c.numFmt = MONEY; }
  }

  if (couple) {
    R.getCell("A38").value = "Quién pagó (este mes)"; R.getCell("A38").font = { bold: true, size: 13 };
    R.getRow(39).getCell(1).value = "Persona"; R.getRow(39).getCell(2).value = "Pagó"; R.getRow(39).getCell(3).value = "Le corresponde"; head(["A39", "B39", "C39"]);
    names.slice(0, 2).forEach((n, i) => {
      const r = 40 + i; const v = sum(x => x.tipo === "Gasto" && x.quien === n && inMonth(x, T.y, T.m));
      R.getCell("A" + r).value = n;
      R.getCell("B" + r).value = { formula: f("Gasto", "$B$4", `,${M}$G:$G,A${r}`), result: v }; R.getCell("B" + r).numFmt = MONEY;
      R.getCell("C" + r).value = { formula: `$B$5/2`, result: gas / 2 }; R.getCell("C" + r).numFmt = MONEY;
    });
    R.getCell("A43").value = "Si alguien pagó más de lo que le corresponde, el otro le debe la diferencia.";
    R.getCell("A43").font = { color: { argb: "FF666666" } };
  }

  // ---- Movimientos ----
  const S = wb.addWorksheet("Movimientos", { views: [{ state: "frozen", ySplit: 1 }] });
  S.columns = [
    { header: "Fecha", key: "date", width: 12, style: { numFmt: "dd/mm/yyyy" } },
    { header: "Concepto", key: "concepto", width: 30 },
    { header: "Tipo", key: "tipo", width: 11 },
    { header: "Categoría", key: "cat", width: 14 },
    { header: "Bolsillo", key: "bolsillo", width: 11 },
    { header: "Medio", key: "medio", width: 14 },
    { header: "Quién", key: "quien", width: 14 },
    { header: "Valor", key: "valor", width: 14, style: { numFmt: MONEY } },
    { header: "De los dos", key: "comp", width: 11 },
  ];
  for (const x of data) S.addRow({ ...x, comp: x.comp ? "Sí" : "No" });
  const h = S.getRow(1); h.font = { bold: true, color: { argb: "FFFFFFFF" } }; h.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FF1F2430" } };
  S.autoFilter = { from: "A1", to: "I1" };
  if (!data.length) S.addRow({ concepto: "Aún no hay movimientos. Regístralos en la app y vuelve a abrir este archivo." });
  return wb;
}
