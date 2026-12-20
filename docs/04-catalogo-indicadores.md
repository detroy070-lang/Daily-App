# Catálogo de indicadores y reglas de evaluación

Motor: `logic.js` → `L.period`, `L.variation`, `L.ppDiff`, `L.mean/median/wmean/movavg/slope`, `L.evaluate`. Pruebas: `tests/motor.js`.

## Reglas estadísticas
No dividir entre cero (`pct = null`) · cero ≠ ausencia (`null`) · un período en curso se compara con los **mismos días** del anterior (`prevComparable`) · puntos porcentuales ≠ porcentaje · sin tendencia con menos de 3 observaciones (configurable) · proyecciones con el supuesto escrito · nada de causalidad.

## Evaluación (dos dimensiones separadas)
- **Tendencia**: mejorando · estable · empeorando · variable (mantener/rango) · insuficiente. Depende de la **dirección favorable** del tipo (`bajar` invierte).
- **Cumplimiento**: alcanzado · dentro · bajo_objetivo · en_riesgo · sobre_limite · insuficiente.
Se puede estar mejorando y lejos del objetivo, o cumpliendo con tendencia desfavorable (probado).

## Tipos de objetivo
subir · bajar · mantener · rango · acumular · frecuencia · binario. Valor esperado a la fecha = lineal entre inicio y objetivo, o el que entregue un plan con hitos (`esperado`).

## Indicadores iniciales (Plata)
| id | Mide | Fórmula | Favorable | Fuente |
|---|---|---|---|---|
| ingresos | Dinero que entró | Σ ingreso en el período (sin transferencias) | subir | movimientos |
| gastos | Dinero gastado | Σ gasto en el período (sin transferencias ni pago de tarjeta) | rango (presupuesto) | movimientos |
| flujo | Flujo de caja | ingresos − gastos | subir | derivado |
| tasa_ahorro | Ahorro real / ingresos | ahorro ÷ ingresos (null si ingresos = 0) | subir | derivado |
| gasto_diario | Gasto medio por día | gastos ÷ días transcurridos | bajar | derivado |
| presupuesto_usado | % del tope usado | gastado ÷ tope (por categoría) | rango | movimientos + topes |
| cierre_mes | Proyección de cierre | gasto a la fecha + compromisos conocidos, supuesto explícito | rango | derivado |
Cada uno expone: qué mide, fórmula, período, comparación, registros origen y por qué es favorable. Hábitos, metas y agenda se añaden en las fases 8-9 con el mismo formato.
