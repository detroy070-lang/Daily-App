import ExcelJS from 'exceljs';
import { buildBook } from '../supabase/functions/excel/book.js';
import fs from 'fs';
const rows=[{fecha:'2026-12-01',concepto:'Tinto',tipo:'Gasto',cat:'Comida',bolsillo:'Libre',quien:'Daniel',valor:3000},{fecha:'2026-12-02',concepto:'Arriendo',tipo:'Gasto',cat:'Hogar',bolsillo:'Fijos',quien:'Daniel',valor:650000},{fecha:'2026-12-01',concepto:'Sueldo',tipo:'Ingreso',cat:'Salario',quien:'Daniel',valor:2100000},{fecha:'2026-11-15',concepto:'Mercado',tipo:'Gasto',cat:'Hogar',quien:'Laura',valor:120000,compartido:true},{fecha:'2026-12-02',concepto:'Ahorro viaje',tipo:'Ahorro',cat:'Ahorro',quien:'Daniel',valor:200000}];
const now=new Date('2026-12-02T20:00:00Z');
for (const kind of ['user','couple']) { const plan={pagos:[{id:'p1',nombre:'Internet',valor:85000,fecha:'2026-12-10',hecho:false}],fijos:[{id:'f1',nombre:'Arriendo',valor:900000,dia:5,pagado:{}}],deudas:[{id:'d1',dir:'debo',quien:'Mamá',total:200000,abonos:[{valor:50000}],fecha:'2026-12-30'},{id:'d2',dir:'meDeben',quien:'Juan',total:30000,abonos:[]}]};
  const wb=buildBook(ExcelJS,{kind,names:['Daniel','Laura'],rows,plan,now}); fs.writeFileSync('/tmp/'+kind+'.xlsx', Buffer.from(await wb.xlsx.writeBuffer())); }
const wb=buildBook(ExcelJS,{kind:'user',names:['Daniel'],rows:[],now}); fs.writeFileSync('/tmp/empty.xlsx', Buffer.from(await wb.xlsx.writeBuffer()));
const chk=new ExcelJS.Workbook(); await chk.xlsx.readFile('/tmp/user.xlsx'); const P=chk.getWorksheet('Por pagar y deudas'); if(!P) throw new Error('falta la hoja Por pagar y deudas');
const vals=[]; P.eachRow(r=>vals.push(r.values.slice(1).map(v=>v&&v.result!==undefined?v.result:v))); const flat=JSON.stringify(vals); for (const w of ['Internet','Arriendo','Mamá','Juan',150000,30000]) if(!flat.includes(String(w))) throw new Error('falta '+w+' en Por pagar y deudas');
console.log('ok', fs.statSync('/tmp/user.xlsx').size);
