/**
 * Daily use app SD · Hojas de economía
 * Se pega en script.google.com con la cuenta de Google de la app y se publica como "App web".
 * Crea una hoja por persona (y una por pareja), la comparte en solo lectura con su correo
 * y la mantiene al día con lo que se registra en la app.
 */
const TOKEN = '__APPS_TOKEN__';
const FOLDER = 'Daily use app SD';
const HEAD = ['Fecha', 'Concepto', 'Tipo', 'Categoría', 'Bolsillo', 'Medio', 'Quién', 'Valor', 'De los dos', 'ID'];
const CATS = ['Hogar', 'Servicios', 'Transporte', 'Comida', 'Gustos', 'Salud', 'Otros'];
const MONEY = '"$"#,##0';
const APP_URL = 'https://dailyapp-murex.vercel.app';

function doGet() { return out({ ok: true, app: 'Daily use app SD', time: new Date().toISOString() }); }

function doPost(e) {
  let req;
  try { req = JSON.parse(e.postData.contents); } catch (x) { return out({ ok: false, code: 'bad_json' }); }
  if (!req || req.token !== TOKEN) return out({ ok: false, code: 'unauthorized' });
  const lock = LockService.getScriptLock();
  try { lock.waitLock(60000); } catch (x) { return out({ ok: false, code: 'busy', message: 'Otra actualización en curso' }); }
  try {
    switch (req.action) {
      case 'ping': return out({ ok: true, owner: Session.getEffectiveUser().getEmail() });
      case 'setup': return out(setup(req));
      case 'apply': return out(apply(req));
      case 'replaceAll': return out(replaceAll(req));
      case 'share': return out(share(req));
      case 'alert': return out(alert(req));
      default: return out({ ok: false, code: 'unknown_action' });
    }
  } catch (err) {
    const m = String(err && err.message || err);
    const notFound = /not found|No item with the given ID|Requested entity was not found|does not exist|Bad value|trashed/i.test(m);
    return out({ ok: false, code: notFound ? 'not_found' : 'error', message: m.slice(0, 400) });
  } finally { lock.releaseLock(); }
}

function out(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
const props = () => PropertiesService.getScriptProperties();

function openSheet(id) {
  const f = DriveApp.getFileById(id);
  if (f.isTrashed()) throw new Error('trashed');
  return SpreadsheetApp.openById(id);
}
function fileOk(id) { try { openSheet(id); return true; } catch (x) { return false; } }

function folder() {
  const it = DriveApp.getFoldersByName(FOLDER);
  return it.hasNext() ? it.next() : DriveApp.createFolder(FOLDER);
}

/* ---------- Crear (idempotente: la misma clave nunca crea dos hojas) ---------- */
function setup(req) {
  const key = 'sheet:' + req.key;
  const prev = props().getProperty(key);
  if (prev && fileOk(prev) && !req.force) {
    const ss = SpreadsheetApp.openById(prev);
    const sh = share({ id: prev, emails: req.emails, title: req.title, kind: req.kind });
    return { ok: true, id: prev, url: ss.getUrl(), existed: true, shared: sh.shared };
  }
  const ss = SpreadsheetApp.create(req.title || 'Mi economía · Daily use app SD');
  try { ss.setSpreadsheetLocale('es_CO'); } catch (x) {}
  try { ss.setSpreadsheetTimeZone('America/Bogota'); } catch (x) {}
  build(ss, req.kind === 'couple', req.names || []);
  const file = DriveApp.getFileById(ss.getId());
  try { folder().addFile(file); DriveApp.getRootFolder().removeFile(file); } catch (x) {}
  props().setProperty(key, ss.getId());
  const sh = share({ id: ss.getId(), emails: req.emails, title: req.title, kind: req.kind });
  return { ok: true, id: ss.getId(), url: ss.getUrl(), existed: false, shared: sh.shared };
}

function build(ss, couple, names) {
  const mv = ss.getSheets()[0]; mv.setName('Movimientos');
  mv.getRange(1, 1, 1, HEAD.length).setValues([HEAD]).setFontWeight('bold').setBackground('#1F2430').setFontColor('#FFFFFF');
  mv.setFrozenRows(1);
  mv.getRange('A:A').setNumberFormat('dd/mm/yyyy');
  mv.getRange('H:H').setNumberFormat(MONEY);
  mv.setColumnWidths(1, 1, 95); mv.setColumnWidth(2, 220); mv.setColumnWidths(3, 5, 105); mv.setColumnWidth(8, 110); mv.setColumnWidth(9, 85);
  mv.hideColumns(10);
  if (mv.getMaxRows() > 1000) mv.deleteRows(1001, mv.getMaxRows() - 1000);

  const r = ss.insertSheet('Resumen', 0);
  r.setColumnWidth(1, 210); r.setColumnWidths(2, 4, 130);
  r.getRange('A1').setValue(couple ? 'Economía de pareja' : 'Mi economía').setFontSize(18).setFontWeight('bold');
  r.getRange('A2').setValue('Se actualiza sola desde la app. No hace falta escribir aquí.').setFontColor('#666666');
  r.getRange('A4').setValue('Mes'); r.getRange('B4').setFormula('=DATE(YEAR(TODAY()),MONTH(TODAY()),1)').setNumberFormat('mmmm yyyy').setFontWeight('bold');
  const M = 'Movimientos!';
  const inMonth = (tipo, ref) => '=SUMIFS(' + M + 'H:H,' + M + 'C:C,"' + tipo + '",' + M + 'A:A,">="&' + ref + ',' + M + 'A:A,"<="&EOMONTH(' + ref + ',0))';
  const kp = [['Entró', inMonth('Ingreso', 'B4')], ['Gastado', inMonth('Gasto', 'B4')], ['Ahorrado', inMonth('Ahorro', 'B4')], ['Disponible', '=B5-B6-B7'], ['Gastado el mes pasado', inMonth('Gasto', 'EDATE(B4,-1)')]];
  r.getRange(5, 1, kp.length, 1).setValues(kp.map(k => [k[0]]));
  r.getRange(5, 2, kp.length, 1).setFormulas(kp.map(k => [k[1]])).setNumberFormat(MONEY).setFontWeight('bold');
  if (couple) {
    r.getRange(5, 3, 1, 1).setValue('Solo los gastos marcados «de los dos»').setFontColor('#666666');
  }

  r.getRange('A11').setValue('Gasto por categoría (este mes)').setFontWeight('bold');
  r.getRange('A12:C12').setValues([['Categoría', 'Gastado', '% del mes']]).setFontWeight('bold').setBackground('#EEF1F6');
  CATS.forEach((c, i) => {
    const row = 13 + i;
    r.getRange(row, 1).setValue(c);
    r.getRange(row, 2).setFormula('=SUMIFS(' + M + 'H:H,' + M + 'C:C,"Gasto",' + M + 'D:D,A' + row + ',' + M + 'A:A,">="&$B$4,' + M + 'A:A,"<="&EOMONTH($B$4,0))').setNumberFormat(MONEY);
    r.getRange(row, 3).setFormula('=IF($B$6=0,0,B' + row + '/$B$6)').setNumberFormat('0%');
  });

  const y0 = 22;
  r.getRange(y0, 1).setValue('Últimos 12 meses').setFontWeight('bold');
  r.getRange(y0 + 1, 1, 1, 4).setValues([['Mes', 'Entró', 'Gastado', 'Ahorrado']]).setFontWeight('bold').setBackground('#EEF1F6');
  for (let i = 0; i < 12; i++) {
    const row = y0 + 2 + i;
    r.getRange(row, 1).setFormula('=EDATE($B$4,-' + i + ')').setNumberFormat('mmmm yyyy');
    r.getRange(row, 2).setFormula(inMonth('Ingreso', 'A' + row).slice(0)).setNumberFormat(MONEY);
    r.getRange(row, 3).setFormula(inMonth('Gasto', 'A' + row)).setNumberFormat(MONEY);
    r.getRange(row, 4).setFormula(inMonth('Ahorro', 'A' + row)).setNumberFormat(MONEY);
  }
  if (couple) {
    const p0 = 37;
    r.getRange(p0, 1).setValue('Quién pagó (este mes)').setFontWeight('bold');
    r.getRange(p0 + 1, 1, 1, 2).setValues([['Persona', 'Pagó']]).setFontWeight('bold').setBackground('#EEF1F6');
    (names.length ? names : ['Persona 1', 'Persona 2']).slice(0, 2).forEach((n, i) => {
      const row = p0 + 2 + i;
      r.getRange(row, 1).setValue(n);
      r.getRange(row, 2).setFormula('=SUMIFS(' + M + 'H:H,' + M + 'C:C,"Gasto",' + M + 'G:G,A' + row + ',' + M + 'A:A,">="&$B$4,' + M + 'A:A,"<="&EOMONTH($B$4,0))').setNumberFormat(MONEY);
    });
  }
  r.setFrozenRows(0);
  ss.setActiveSheet(r);
}

/* ---------- Compartir en solo lectura y avisar por correo una sola vez ---------- */
function share(req) {
  const file = DriveApp.getFileById(req.id);
  const want = (req.emails || []).map(e => String(e || '').trim().toLowerCase()).filter(e => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e));
  const owner = Session.getEffectiveUser().getEmail().toLowerCase();
  const have = file.getViewers().map(u => u.getEmail().toLowerCase());
  const shared = [];
  for (const e of want) {
    if (e === owner) continue;
    if (have.indexOf(e) < 0) { try { file.addViewer(e); } catch (x) { /* correo sin cuenta de Google: igual se envía el aviso */ } }
    shared.push(e);
    const mk = 'mailed:' + req.id + ':' + e;
    if (!props().getProperty(mk)) {
      try { mail(e, file.getUrl(), req.kind === 'couple'); props().setProperty(mk, String(Date.now())); } catch (x) {}
    }
  }
  for (const e of have) if (want.indexOf(e) < 0) { try { file.removeViewer(e); } catch (x) {} }
  try { file.setShareableByEditors(false); } catch (x) {}
  return { ok: true, shared };
}

function mail(to, url, couple) {
  const t = couple ? 'Su hoja de economía de pareja' : 'Tu hoja de economía';
  MailApp.sendEmail({
    to, name: 'Daily use app SD',
    subject: t + ' · Daily use app SD',
    htmlBody: '<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.5;color:#1F2430;max-width:520px">' +
      '<h2 style="margin:0 0 8px">' + t + ' ya está lista</h2>' +
      '<p>' + (couple ? 'Aquí verán los gastos que marquen como «de los dos» en la app.' : 'Aquí verás tus ingresos, gastos y ahorro.') +
      ' Se actualiza sola cada vez que registras algo en la app; no tienes que escribir nada en ella.</p>' +
      '<p><a href="' + url + '" style="display:inline-block;background:#5EE6B0;color:#0B0C10;padding:12px 18px;border-radius:22px;text-decoration:none;font-weight:bold">Abrir la hoja</a></p>' +
      '<p style="color:#666">Guarda este correo: el enlace siempre es el mismo. Es de solo lectura para cuidar las fórmulas; si quieres hacer cuentas propias, usa Archivo › Hacer una copia.</p>' +
      '<p style="color:#666">La app: <a href="' + APP_URL + '">' + APP_URL + '</a></p></div>'
  });
}

/* ---------- Escribir movimientos ---------- */
function toRow(m) {
  const p = String(m.fecha || '').split('-').map(Number);
  const d = p.length === 3 && p[0] ? new Date(p[0], p[1] - 1, p[2], 12) : new Date();
  return [d, String(m.concepto || ''), String(m.tipo || ''), String(m.cat || ''), String(m.bolsillo || ''), String(m.medio || ''), String(m.quien || ''), Number(m.valor) || 0, m.compartido ? 'Sí' : 'No', String(m.id)];
}
function movSheet(ss) {
  let sh = ss.getSheetByName('Movimientos');
  if (!sh) { build(ss, false, []); sh = ss.getSheetByName('Movimientos'); }
  return sh;
}
function apply(req) {
  const ss = openSheet(req.id); const sh = movSheet(ss);
  const last = sh.getLastRow();
  const ids = last > 1 ? sh.getRange(2, 10, last - 1, 1).getValues().map(r => String(r[0])) : [];
  const pos = {}; ids.forEach((v, i) => { if (v) pos[v] = i + 2; });
  const add = [];
  for (const m of req.upserts || []) { const row = toRow(m); if (pos[row[9]]) sh.getRange(pos[row[9]], 1, 1, HEAD.length).setValues([row]); else add.push(row); }
  const delRows = (req.deletes || []).map(String).filter(id => pos[id]).map(id => pos[id]).sort((a, b) => b - a);
  for (const r of delRows) sh.deleteRow(r);
  if (add.length) { ensureRows(sh, sh.getLastRow() + add.length); sh.getRange(sh.getLastRow() + 1, 1, add.length, HEAD.length).setValues(add); }
  sortSheet(sh);
  return { ok: true, added: add.length, updated: (req.upserts || []).length - add.length, deleted: delRows.length };
}
function replaceAll(req) {
  const ss = openSheet(req.id); const sh = movSheet(ss);
  const last = sh.getLastRow();
  if (last > 1) sh.getRange(2, 1, last - 1, HEAD.length).clearContent();
  const rows = (req.rows || []).map(toRow);
  if (rows.length) { ensureRows(sh, rows.length + 1); sh.getRange(2, 1, rows.length, HEAD.length).setValues(rows); }
  sortSheet(sh);
  return { ok: true, rows: rows.length };
}
function ensureRows(sh, n) { const max = sh.getMaxRows(); if (n > max) sh.insertRowsAfter(max, n - max + 200); }
function sortSheet(sh) { const last = sh.getLastRow(); if (last > 2) sh.getRange(2, 1, last - 1, HEAD.length).sort([{ column: 1, ascending: false }]); }

/* ---------- Aviso de emergencia al dueño de la app ---------- */
function alert(req) {
  const to = Session.getEffectiveUser().getEmail();
  MailApp.sendEmail({ to, name: 'Daily use app SD', subject: '⚠️ Daily use app SD: hay ' + (req.errors || 0) + ' envíos a hojas con error',
    body: 'El sincronizador de hojas tiene errores que no se resolvieron solos.\n\n' + JSON.stringify(req.detail || {}, null, 2) +
      '\n\nPídele a Claude en el proyecto "Daily use app SD": "revisa los errores de las hojas".' });
  return { ok: true };
}

/** Ejecútala una vez desde el editor (botón ▶ Ejecutar) para dar los permisos. */
function autorizar() {
  const ss = SpreadsheetApp.create('Prueba Daily use app SD');
  DriveApp.getFileById(ss.getId()).setTrashed(true);
  MailApp.getRemainingDailyQuota();
  Logger.log('Listo. Ahora publica: Implementar › Nueva implementación › App web.');
}
