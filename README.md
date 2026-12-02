# Daily use app SD

Organizador personal para dos: plata, agenda, movimiento, Nosotros y espacios que se crean según lo que cada uno necesita.

- **Web:** HTML + JavaScript sin compilar (se publica tal cual en Vercel).
- **Datos y cuentas:** Supabase (correo y contraseña). Cualquiera crea su cuenta; cada persona ve solo lo suyo y el espacio Nosotros se comparte con su pareja usando un código.
- **Comentarios:** el botón «Opinar» guarda en la tabla `feedback`.
- **Cuentas sin correos:** se crean ya confirmadas (función `account`) y cada persona recibe un código de recuperación; con correo + código cambia su contraseña.
- **Mi hoja (Excel):** la función `excel` arma el .xlsx al momento con los datos de la persona (o los gastos «de los dos» de la pareja). El enlace lleva una llave secreta que solo aparece en la app y se puede cambiar.
- **Instalar en iPhone:** abrir la web en Safari › Compartir › «Añadir a pantalla de inicio».

## Archivos
| Archivo | Qué es |
|---|---|
| `index.html` | La app completa (diseño, lógica y pantallas) |
| `sd-cloud.js` | Conexión con Supabase: entrada, guardado, tiempo real, modo sin señal |
| `config.js` | Dirección y clave pública de Supabase |
| `supabase/schema.sql` | Tablas y reglas de seguridad |
| `supabase/functions/account` | Crear cuenta y recuperar con código |
| `supabase/functions/excel` | Genera «Mi hoja» en Excel |
| `sw.js`, `manifest.webmanifest`, `icons/` | Para instalarla como app y abrirla sin señal |

## Cómo se trabaja
Daniel pide los cambios a Claude en el proyecto «Daily use app SD». Claude cambia el código, lo prueba y lo sube a `main`; Vercel lo publica solo.
