import ExcelJS from 'exceljs';
import { buildBook } from '../supabase/functions/excel/book.js';
import fs from 'fs';
const rows=[{fecha:'2026-12-01',concepto:'Tinto',tipo:'Gasto',cat:'Comida',bolsillo:'Libre',quien:'Daniel',valor:3000},{fecha:'2026-12-02',concepto:'Arriendo',tipo:'Gasto',cat:'Hogar',bolsillo:'Fijos',quien:'Daniel',valor:650000},{fecha:'2026-12-01',concepto:'Sueldo',tipo:'Ingreso',cat:'Salario',quien:'Daniel',valor:2100000},{fecha:'2026-11-15',concepto:'Mercado',tipo:'Gasto',cat:'Hogar',quien:'Laura',valor:120000,compartido:true},{fecha:'2026-12-02',concepto:'Ahorro viaje',tipo:'Ahorro',cat:'Ahorro',quien:'Daniel',valor:200000}];
const now=new Date('2026-12-02T20:00:00Z');
for (const kind of ['user','couple']) { const wb=buildBook(ExcelJS,{kind,names:['Daniel','Laura'],rows,now}); fs.writeFileSync('/tmp/'+kind+'.xlsx', Buffer.from(await wb.xlsx.writeBuffer())); }
const wb=buildBook(ExcelJS,{kind:'user',names:['Daniel'],rows:[],now}); fs.writeFileSync('/tmp/empty.xlsx', Buffer.from(await wb.xlsx.writeBuffer()));
console.log('ok', fs.statSync('/tmp/user.xlsx').size);
