// Copia el «cerebro» de la app (logic.js) a la API de Vercel como módulo.
// Correr después de cambiar logic.js:  node tools/build-fns.mjs   (npm test lo verifica)
import { readFileSync, writeFileSync } from 'node:fs';
const root = new URL('..', import.meta.url).pathname;
const out = '// GENERADO por tools/build-fns.mjs desde /logic.js — no editar aquí.\n' + readFileSync(root + 'logic.js', 'utf8') + '\nexport { L };\n';
writeFileSync(root + 'api/_lib/logic.mjs', out);
console.log('listo: api/_lib/logic.mjs');
