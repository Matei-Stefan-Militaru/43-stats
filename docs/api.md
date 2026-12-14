# Rutas (borrador)

| Ruta | Uso |
| --- | --- |
| `/` | página principal, o botón "Entrar con 42" si no hay sesión |
| `/api/auth/*` | login y logout con Auth.js (proveedor de 42) |
| `/privacidad` | texto de privacidad |

Con la opción A no hay rutas de datos propias: la página (Server Component) llama a `/v2/me` en el servidor.
No hay rutas de administración.

## Formato si hay rutas de datos
```json
{ "data": {}, "meta": { "synced_at": "2026-01-01T00:00:00Z" } }
```
```json
{ "error": { "code": "not_authenticated", "message": "Inicia sesión con 42." } }
```
Códigos: 200, 401, 403, 429, 500. Los errores no muestran detalles internos.
