# Plan por fases (alineado a las 10 fases del prompt)

Regla: incremental, sin tocar producción ni datos reales sin OK de Daniel. Todo por PR.

| Fase | Entrega | Estado |
|---|---|---|
| 1 Auditoría | `01-diagnostico.md` | Hecha |
| 2 Mapa de entidades | `03-modelo-de-datos.md` | Hecha (propuesta) |
| 3 Arquitectura de información | niveles Hoy › Pilar › Análisis › Historial › Detalle sobre la navegación actual | Propuesta abajo |
| 4 Catálogo de indicadores | `04-catalogo-indicadores.md` | Hecha |
| 5 Modelo de datos / backend | `supabase/migrations/20261219_dominio_propuesto.sql` | **Aplicada el 19 dic 2026** (backup en `backup_20261219`) |
| 6 Piloto en Plata | conectar `L.period` + `L.evaluate` a Tu plata (comparar "a la fecha" vs mes anterior) | Siguiente |
| 7 Validación del patrón | pruebas + capturas antes/después | Siguiente |
| 8 Metas, hábitos, agenda | extender el patrón | Después |
| 9 Recomendaciones explicables | reglas con motivo, datos, vigencia, descartar/posponer | Después |
| 10 Pruebas integrales y rendimiento | 10 a 100 000 registros sintéticos en base aislada | Después |

## Arquitectura de información (sobre lo que ya existe)
- **Hoy** = Inicio: versículo, "Tus 3 de hoy", hábitos, resumen de plata, recordatorios.
- **Pilar** = cada Espacio (resumen compacto).
- **Análisis** = pestaña/sección dentro del espacio, con el selector de período único (`L.period`).
- **Historial** = lista paginada con filtros bajo demanda (hoy es lista completa).
- **Detalle** = hoja de edición existente.
Sin pantallas nuevas: se añade un selector de período compartido y secciones plegables.

## Decisiones que necesito de Daniel antes de la Fase 5
1. ¿Aplico la migración propuesta en una **rama de Supabase** (aislada) para probarla? No toca tus datos reales.
2. ¿Migramos los datos del `jsonb` a tablas por etapas (primero movimientos), o dejamos el `jsonb` y solo añadimos tablas nuevas para metas/propósitos?
