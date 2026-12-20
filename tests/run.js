// Corre todas las pruebas: `npm test` (dentro de la carpeta tests).
// Sale con error si algo falla, para no publicar cambios rotos.
const { execFileSync } = require('child_process');
const path = require('path');
const run = (f, parse) => { const t = Date.now(); let out = '';
  try { out = execFileSync(process.execPath, [path.join(__dirname, f)], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], timeout: 600000 }); }
  catch (e) { return { f, ok: false, msg: 'se cayó: ' + String(e.message).slice(0, 200) }; }
  const r = parse(out); r.f = f; r.secs = Math.round((Date.now() - t) / 1000); return r; };
const results = [
  run('phrases.js', o => { const m = o.match(/(\d+) de (\d+)/); return { ok: m && m[1] === m[2], msg: o.trim().split('\n').slice(0, 6).join('\n') }; }),
  run('pareja.js', o => { const d = JSON.parse(o); const bad = d.errors.flat().length; const checks = ['gateGone', 'danielSeesLauraPlan', 'lauraSeesEmpanadas', 'danielSeesFrenos', 'linkRotated', 'passChanged', 'recLoggedIn'].filter(k => d[k] !== true);
    return { ok: !bad && !checks.length && !d.lauraSeesDanielMovs && !d.amigoSeesCine, msg: bad ? 'errores JS: ' + bad : checks.length ? 'fallan: ' + checks.join(', ') : 'parejas, compartir, cuentas y Excel bien' }; }),
  run('data.js', o => { const d = JSON.parse(o); const keys = ['otroTelefonoVe', 'sinSenalSeVeLocal', 'alVolverSube', 'recargaConserva', 'otroVeEdicion', 'borraEnServidor', 'deshacerRestaura']; const bad = keys.filter(k => d[k] !== true);
    return { ok: !bad.length && !d.sinSenalEnServidor && d.errors.flat().length === 0, msg: bad.length ? 'fallan: ' + bad.join(', ') : 'sincronización, sin señal, recarga, editar/borrar/deshacer bien' }; }),
  run('plata.js', o => { const d = JSON.parse(o); const bad = Object.keys(d).filter(k => k !== 'errors' && d[k] !== true);
    return { ok: !bad.length && !d.errors.length, msg: bad.length ? 'fallan: ' + bad.join(', ') : d.errors.length ? 'errores JS: ' + d.errors.length : 'gasto ya, pago agendado, deudas y abonos bien' }; }),
  run('recordatorios.js', o => { const d = JSON.parse(o); const bad = Object.keys(d).filter(k => k !== 'errors' && d[k] !== true);
    return { ok: !bad.length && !d.errors.length, msg: bad.length ? 'fallan: ' + bad.join(', ') : d.errors.length ? 'errores JS: ' + d.errors.length : 'dictar, guardar, sonar, posponer y marcar hecho bien' }; }),
  run('guia.js', o => { const d = JSON.parse(o); const bad = Object.keys(d).filter(k => k !== 'errors' && d[k] !== true);
    return { ok: !bad.length && !d.errors.length, msg: bad.length ? 'fallan: ' + bad.join(', ') : d.errors.length ? 'errores JS: ' + d.errors.length : 'guía, micrófono del teclado, envío solo e instalar bien' }; }),
  run('rapido.js', o => { const d = JSON.parse(o); const bad = Object.keys(d).filter(k => k !== 'errors' && d[k] !== true);
    return { ok: !bad.length && !d.errors.length, msg: bad.length ? 'fallan: ' + bad.join(', ') : d.errors.length ? 'errores JS: ' + d.errors.length : 'guardar al instante, preguntas, búsqueda, personalizar y avisos bien' }; }),
  run('tuplata.js', o => { const d = JSON.parse(o); const bad = Object.keys(d).filter(k => k !== 'errors' && d[k] !== true);
    return { ok: !bad.length && !d.errors.length, msg: bad.length ? 'fallan: ' + bad.join(', ') : d.errors.length ? 'errores JS: ' + d.errors.length : 'tu plata: ingresos suman, gastos restan, saldo por cuenta' }; }),
  run('ideas.js', o => { const d = JSON.parse(o); const bad = Object.keys(d).filter(k => k !== 'errors' && d[k] !== true);
    return { ok: !bad.length && !d.errors.length, msg: bad.length ? 'fallan: ' + bad.join(', ') : d.errors.length ? 'errores JS: ' + d.errors.length : 'mis ideas: barra de pasos, detalle, aviso en el inicio y enlace' }; }),
  run('racha.js', o => { const d = JSON.parse(o); const bad = Object.keys(d).filter(k => !['errors', 'secuencia'].includes(k) && d[k] !== true);
    return { ok: !bad.length && !d.errors.length, msg: bad.length ? 'fallan: ' + bad.join(', ') : d.errors.length ? 'errores JS: ' + d.errors.length : 'racha: encender, día 7, protector, medallas, rota y congelada bien' }; }),
  run('faceid.js', o => { const d = JSON.parse(o); const bad = Object.keys(d).filter(k => k !== 'errors' && d[k] !== true);
    return { ok: !bad.length && !d.errors.length, msg: bad.length ? 'fallan: ' + bad.join(', ') : d.errors.length ? 'errores JS: ' + d.errors[0] : 'Face ID: botón primero, contraseña de respaldo, activar y entrar con la cara' }; }),
  run('calma.js', o => { const d = JSON.parse(o); const bad = Object.keys(d).filter(k => k !== 'errors' && d[k] !== true);
    return { ok: !bad.length && !d.errors.length, msg: bad.length ? 'fallan: ' + bad.join(', ') : d.errors.length ? 'errores JS: ' + d.errors[0] : 'calma: logo y Face ID, gota con frase y brillo, 2 cuadros, avisos, líquido en vivo, estrellitas y Plata ordenada' }; }),
  run('teclado.js', o => { const d = JSON.parse(o); const bad = Object.keys(d).filter(k => k !== 'errors' && d[k] !== true);
    return { ok: !bad.length && !d.errors.length, msg: bad.length ? 'fallan: ' + bad.join(', ') : d.errors.length ? 'errores JS: ' + d.errors[0] : 'teclado: escribir sin que se cierre, buscar, enviar y avisos bien' }; }),
  run('datos.js', o => { const d = JSON.parse(o); const bad = Object.keys(d).filter(k => k !== 'errors' && d[k] !== true);
    return { ok: !bad.length && !d.errors.length, msg: bad.length ? 'fallan: ' + bad.join(', ') : d.errors.length ? 'errores JS: ' + d.errors[0] : 'datos: dos celulares se unen, nada se pierde si la nube rechaza' }; }),
  run('scriptable.mjs', o => { const d = JSON.parse(o); const bad = Object.keys(d).filter(k => k !== 'errors' && d[k] !== true);
    return { ok: !bad.length && !d.errors.length, msg: bad.length ? 'fallan: ' + bad.join(', ') : d.errors.length ? 'error: ' + d.errors[0] : 'widget de iPhone (Scriptable): todos los estados bien' }; }),
  run('api.mjs', o => { const d = JSON.parse(o); const bad = Object.keys(d).filter(k => k !== 'errors' && d[k] !== true);
    return { ok: !bad.length && !d.errors.length, msg: bad.length ? 'fallan: ' + bad.join(', ') : d.errors.length ? 'error: ' + d.errors[0] : 'Siri/Atajos: anotar, preguntar, resumen, calendario y llaves bien' }; }),
  (() => { const t = Date.now(); try { const o = execFileSync(process.execPath, [path.join(__dirname, 'excel.mjs')], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }); return { f: 'excel.mjs', ok: /^ok \d+/.test(o.trim()), msg: 'Excel generado (' + o.trim() + ' bytes)', secs: Math.round((Date.now() - t) / 1000) }; } catch (e) { return { f: 'excel.mjs', ok: false, msg: 'se cayó' }; } })(),
  run('crawl.js', o => { const d = JSON.parse(o); return { ok: !d.issues.length, msg: d.clicks + ' botones, ' + d.fields + ' campos, ' + d.forms + ' formularios en ' + d.routes + ' pantallas' + (d.issues.length ? '\n' + d.issues.map(x => '  - ' + x.where + ': ' + x.what).join('\n') : '') }; }),
  run('orden.js', o => { const d = JSON.parse(o); const bad = Object.keys(d).filter(k => k !== 'errors' && d[k] !== true);
    return { ok: !bad.length && !d.errors.length, msg: bad.length ? 'fallan: ' + bad.join(', ') : d.errors.length ? 'errores JS: ' + d.errors[0] : 'orden: planea tu día sale solo una vez, saludo con nombre y burbujita que se va sola' }; }),
  run('gota.js', o => { const d = JSON.parse(o); const bad = Object.keys(d).filter(k => k !== 'errors' && d[k] !== true);
    return { ok: !bad.length && !d.errors.length, msg: bad.length ? 'fallan: ' + bad.join(', ') : d.errors.length ? 'errores JS: ' + d.errors[0] : 'orden: tu día paso a paso, guía, objetivos, carita a la derecha, plata en orden, muñeco y saludo sin correo bien' }; }),
  run('ronda6.js', o => { const d = JSON.parse(o); const bad = Object.keys(d).filter(k => k !== 'errors' && d[k] !== true);
    return { ok: !bad.length && !d.errors.length, msg: bad.length ? 'fallan: ' + bad.join(', ') : d.errors.length ? 'errores JS: ' + d.errors[0] : 'ronda 6: gimnasio por días con aviso tipo chat, plata paso a paso y Gota (anota, deshace, ayuda) bien' }; }),
  run('paneles.js', o => { const d = JSON.parse(o); const bad = Object.keys(d).filter(k => k !== 'errors' && d[k] !== true);
    return { ok: !bad.length && !d.errors.length, msg: bad.length ? 'fallan: ' + bad.join(', ') : d.errors.length ? 'errores JS: ' + d.errors[0] : 'paneles: estrellas, emociones, pastillas, rutina y voz bien' }; }),
];
let failed = 0;
for (const r of results) { console.log((r.ok ? '✓ ' : '✗ ') + r.f + (r.secs !== undefined ? ' (' + r.secs + ' s)' : '') + '\n  ' + String(r.msg).replace(/\n/g, '\n  ')); if (!r.ok) failed++; }
console.log(failed ? '\n' + failed + ' prueba(s) fallaron' : '\nTodo bien');
process.exit(failed ? 1 : 0);
