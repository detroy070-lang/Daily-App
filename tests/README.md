# Pruebas de Daily use app SD

Corren la app en un navegador simulado con una base de datos de mentira (no tocan datos reales).

```
cd tests
npm install
npm test
```

| Prueba | Qué revisa |
|---|---|
| `phrases.js` | Que la captura entienda ~60 frases reales (gastos, ingresos, tareas, planes, hábitos, combinadas) |
| `pareja.js` | Cuentas, código de recuperación, pareja con código, qué se comparte, Excel, cambiar contraseña, intrusos |
| `data.js` | Dos teléfonos con la misma cuenta, sin señal, recargar, editar/borrar/deshacer |
| `excel.mjs` | Que el Excel se genere con sus fórmulas |
| `teclado.js` | Que el teclado no se cierre solo: lo que llega por detrás no borra el campo donde se escribe |
| `datos.js` | Que no se pierdan datos: dos celulares con la misma cuenta se unen y lo que la nube rechace se queda y se reintenta |
| `crawl.js` | Recorre todas las pantallas, toca cada botón, llena cada formulario y busca errores o textos rotos |

Regla: antes de subir cualquier cambio a `main`, `npm test` debe decir **Todo bien**.
