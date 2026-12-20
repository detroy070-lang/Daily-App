# Modelo de datos propuesto (adaptado al esquema actual)

No se duplica lo que ya cumple su función: `items` (documento), `couples`, `couple_members`, `shared`, `feedback` y `push_subs` se conservan.

```
usuario (auth.users)
 └─ pilar ──< proposito ──< meta ──< hito
                             ├──< meta_habito >── habito ──< habito_registro
                             ├──< meta_actividad >── actividad (agenda)
                             └──< meta_movimiento >── movimiento
 meta ─ indicador_def (versionada) ─< indicador_valor (serie)
 meta_version (historial de lo planeado: no se sobrescribe)
 recomendacion (motivo, datos, periodo, prioridad, vigencia, estado)
```
- Relaciones **muchos a muchos** en tablas puente (`meta_habito`, `meta_actividad`, `meta_movimiento`): un hábito alimenta varias metas, y un movimiento puede no tener meta.
- **Plata**: `movimiento.tipo` ∈ ingreso | gasto | transferencia | ahorro | pago_tarjeta. Las transferencias y pagos de tarjeta no suman como ingreso/gasto (evita doble conteo). Valores en `numeric(14,2)`, `moneda` explícita, conversión solo con tasa fechada.
- **Separación**: planificado (`meta`, `meta_version`), real (`movimiento`, `habito_registro`), derivado (vistas/RPC, nunca copia de originales), histórico (`*_version`), preferencias, definiciones de métricas.
- **Derivados**: vistas SQL o funciones RPC por período; vistas materializadas solo si la medición lo exige.
- **Seguridad**: toda tabla con `user_id default auth.uid()` + RLS `user_id = auth.uid()`; RPC `security invoker`.
