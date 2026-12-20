# Diagnóstico de Daily App (19 dic 2026)

Auditoría pedida en el prompt de arquitectura. Solo se afirma lo que se verificó en el código.

## Qué es hoy
PWA estática (sin framework): `index.html` + `app.js` (~270 KB) + `logic.js` (~45 KB, lógica pura), `sd-cloud.js` (capa Supabase), `sw.js`. Funciones serverless en `/api` (Vercel) que reutilizan `logic.js` (build con `tools/build-fns.mjs`). Backend: Supabase.

## Funcionalidades del prompt: existe / pendiente
| Funcionalidad | Estado | Evidencia |
|---|---|---|
| Versículo diario | Existe (editable) | tarjeta "Palabra del día" en Inicio |
| Pilares de vida | Parcial: "Espacios" (Plata, Movimiento, Agenda, Mente) hacen de pilares, sin jerarquía | `TPL`, `tileOf`, `vSpace` |
| Propósitos | Pendiente | no hay entidad |
| Metas | Parcial: metas de ahorro/espacios, sin indicador, hitos ni versiones | `app.js` |
| Planes de acción / hitos | Pendiente | no hay entidad |
| Hábitos | Existe (registro diario + racha) | `logic.js: streak, racha` |
| Frecuencias, pausas, excepciones de hábitos | Pendiente | solo diario |
| Ingresos, gastos, ahorro, deudas | Existe | `vPlata`, `vMov`, `sums`, `budget` |
| Presupuesto | Existe (topes por categoría y plan 50/30/20) | `DEF().topes/plan` |
| Transferencias entre cuentas / tarjeta de crédito | Pendiente (riesgo de doble conteo) | no hay tipo "Transferencia" |
| Agenda, recordatorios, notificaciones push | Existe | `vAgenda`, `vRem`, `push_user` |
| Calendario externo | Parcial (`.ics`) | `api/cal.mjs` |
| Salud / apps financieras | Pendiente | |
| Estadísticas y evaluación del cumplimiento | Parcial: resumen y "review" semanal, sin motor común | `logic.js: review, suggestions` |
| Recomendaciones explicables | Parcial: reglas simples sin motivo/vigencia | `suggestions` |
| Selector de períodos unificado | **Nuevo en este PR** (motor, aún sin conectar a pantallas) | `L.period` |

## Hallazgos (con evidencia)
1. **Modelo documental, no relacional.** Casi todo vive en `public.items(user_id, col, id, data jsonb)`; el documento `app` guarda ajustes, topes, hábitos y espacios juntos. Consecuencia: no hay claves foráneas entre meta/hábito/movimiento, no se puede agregar en SQL y no hay forma de evitar doble conteo por integridad. *(supabase/schema.sql)*
2. **Movimientos y registros se cargan completos en memoria** (`S.movs`, `S.recs`, `S.log`) y los resúmenes se calculan en el cliente. Con 10 000+ registros crece el arranque y la pantalla. *(app.js L74)*
3. **Sin índices ni RLS versionados en el repo.** `schema.sql` no tiene `create index` ni `enable row level security`; remite a una migración de Supabase que no está en `supabase/migrations`. No se puede auditar la seguridad desde el repo. **Pendiente verificar contra la base real (solo lectura).**
4. **Un solo `app` crece con todo** (ajustes + hábitos + espacios): conflictos al editar desde dos celulares.
5. **Fórmulas repartidas**: `sums`, `budget`, `review`, `suggestions` y partes de `app.js` calculan por su lado; no hay definición común de indicador ni de "favorable".
6. **Comparaciones de períodos parciales**: no había lógica que compare "10 días de este mes" con los mismos 10 del anterior (ahora resuelto en `L.period().prevComparable`).
7. **Pantallas que crecen con el historial**: listas de movimientos y registros sin paginación del servidor.
8. **Sin zona horaria por usuario**: fechas locales del dispositivo (2 referencias a `tz`). Riesgo al viajar o en funciones del servidor (UTC).
9. **Pruebas**: buena cobertura funcional (jsdom, 13 archivos) pero ninguna de exactitud estadística ni de rendimiento con volumen (se agrega `tests/motor.js`).
10. **CI/CD**: Vercel despliega desde `main`; no hay workflow de GitHub Actions que corra `npm test` antes del merge (recomendado).

## Identidad visual
Se conserva. Este mismo PR trae el tema Calma (diseño aprobado por Daniel) como tema por defecto; Noche, Grafito, Niebla y Arena siguen disponibles.
