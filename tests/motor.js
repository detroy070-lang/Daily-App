// Motor central de períodos e indicadores: fechas, períodos parciales, ceros, tendencia vs cumplimiento.
const fs = require('fs'), path = require('path'); const vm = require('vm');
const src = fs.readFileSync(path.join(__dirname, '..', 'logic.js'), 'utf8'); const ctx = {}; vm.createContext(ctx); vm.runInContext(src + ';this.L=L', ctx); const L = ctx.L;
const o = {}; const E = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const p = L.period('semana', '2026-12-19', { today: '2026-12-19' }); o.semanaLunes = p.from === '2026-12-14' && p.to === '2026-12-20' && p.elapsed === 6 && p.partial;
o.semanaDomingo = L.period('semana', '2026-12-19', { today: '2026-12-19', weekStart: 0 }).from === '2026-12-13';
const m = L.period('mes', '2026-12-19', { today: '2026-12-19' }); o.mesParcial = m.days === 31 && m.elapsed === 19 && m.prevComparable.days === 19 && m.prevComparable.to === '2026-11-19';
o.febBisiesto = L.period('mes', '2028-02-10', { today: '2028-03-01' }).days === 29 && !L.period('mes', '2028-02-10', { today: '2028-03-01' }).partial;
o.comparaTruncada = L.period('mes', '2026-03-31', { today: '2026-03-31' }).prevComparable.days === 28; // marzo completo vs febrero (28)
o.trimestre = E([L.period('trimestre', '2026-11-05').from, L.period('trimestre', '2026-11-05').to], ['2026-10-01', '2026-12-31']);
o.anio = L.period('anio', '2026-06-01').days === 365 && L.period('anio', '2028-06-01').days === 366;
o.cambioDeAnio = L.period('mes', '2026-01-15', { today: '2026-01-15' }).prev.from === '2025-12-01';
o.rangoInvalido = L.period('rango', null, { from: '2026-02-01', to: '2026-01-01' }) === null;
o.ayer = L.period('ayer', null, { today: '2026-03-01' }).from === '2026-02-28';
o.futuroNoTranscurrido = L.period('mes', '2027-01-10', { today: '2026-12-19' }).elapsed === 0;
o.sinDivCero = L.variation(5, 0).pct === null && L.variation(5, 0).abs === 5 && L.variation(null, 3).abs === null && L.variation(0, 4).pct === -100;
o.ceroNoEsAusencia = L.variation(0, 0).abs === 0 && L.variation(undefined, 0).abs === null;
o.puntosPct = L.ppDiff(35, 30) === 5 && L.ppDiff(null, 3) === null;
o.estadistica = L.mean([1, 2, 3]) === 2 && L.median([5, 1, 3, 2]) === 2.5 && L.mean([]) === null && L.wmean([10, 20], [1, 3]) === 17.5 && E(L.movavg([1, 2, 3, 4], 2), [null, 1.5, 2.5, 3.5]);
const serie = (v, d0 = '2026-12-01') => v.map((x, i) => ({ fecha: L.ymd(L.addDays(L.fromYmd(d0), i * 3)), valor: x }));
// Ahorro: sube y va mejorando pero sigue lejos del objetivo (tendencia ≠ cumplimiento)
const a = L.evaluate({ tipo: 'subir', inicio: 0, objetivo: 1000, desde: '2026-12-01', hasta: '2026-12-31' }, { actual: 300, serie: serie([100, 180, 240, 300]), hoy: '2026-12-16' });
o.mejoraPeroLejos = a.tendencia === 'mejorando' && (a.cumplimiento === 'bajo_objetivo' || a.cumplimiento === 'en_riesgo') && Math.round(a.esperado) === 500 && Math.round(a.progreso) === 30;
// Deuda: baja = favorable; ya cumple pero la tendencia es desfavorable
const d = L.evaluate({ tipo: 'bajar', inicio: 1000, objetivo: 500 }, { actual: 450, serie: serie([300, 350, 400, 450]), hoy: '2026-12-16' });
o.cumpleYEmpeora = d.cumplimiento === 'alcanzado' && d.tendencia === 'empeorando';
o.bajarMejora = L.evaluate({ tipo: 'bajar', inicio: 1000, objetivo: 500 }, { actual: 800, serie: serie([1000, 950, 880, 800]), hoy: '2026-12-16' }).tendencia === 'mejorando';
// Presupuesto: rango
o.rangoDentro = L.evaluate({ tipo: 'rango', min: 100, max: 400 }, { actual: 250 }).cumplimiento === 'dentro';
o.rangoSobre = L.evaluate({ tipo: 'rango', min: 100, max: 400 }, { actual: 520 }).cumplimiento === 'sobre_limite';
// Información insuficiente: no inventa tendencia
const c = L.evaluate({ tipo: 'subir', inicio: 0, objetivo: 10 }, { actual: 3, serie: serie([1, 3]) });
o.pocosDatos = c.tendencia === 'insuficiente' && c.suficiente === false && c.proyeccion === null;
o.sinDatos = L.evaluate({ tipo: 'subir', objetivo: 10 }, { serie: [] }).estado === 'insuficiente';
o.ceroEsDato = L.evaluate({ tipo: 'subir', inicio: 0, objetivo: 10 }, { actual: 0 }).progreso === 0;
o.binario = L.evaluate({ tipo: 'binario' }, { actual: 1 }).cumplimiento === 'alcanzado';
o.proyeccionExplicada = !!a.proyeccion && /lineal/.test(a.proyeccion.supuesto);
console.log(JSON.stringify(Object.assign(o, { errors: [] })));
