# Datos

**Decidido (2026-12-14): opción A.** Cada persona ve solo sus propios datos. Sin base de datos.
Las estadísticas del campus (opción B) quedan para más adelante.

## Fuente
`GET https://api.intra.42.fr/v2/me` con el token de la persona (permiso `public`).
Una sola llamada trae todo lo de la primera pantalla.

## Primera pantalla (propuesta, pendiente de confirmar)
| Cifra | Campo de `/v2/me` |
| --- | --- |
| Nivel en 42cursus | `cursus_users[]` con `cursus.slug == "42cursus"` → `level` |
| Puntos de corrección | `correction_point` |
| Wallet | `wallet` |
| Proyectos en curso | `projects_users[]` con `status == "in_progress"` (y cursus 42cursus) |

Debajo: cabecera con login, nombre, foto y campus; lista de proyectos recientes con estado y nota.

## Estado de la persona (insignia en la cabecera)
**Aplazado:** las reglas se escriben después de ver el JSON real (paso 10 del plan).
Lo de abajo es solo un punto de partida.
Se calcula sobre el `cursus_users` de 42cursus. Se evalúa en este orden y gana el primero que se cumpla:

| Estado | Regla propuesta | Seguridad |
| --- | --- | --- |
| **Blackholed** | `end_at` y `blackholed_at` presentes, y `end_at` ya pasado | Media: viene de `General_data.py`, hay que confirmarlo con casos reales |
| **Freeze** | **Sin decidir.** Hay que averiguar en qué campo o ruta de la API aparece (paso 2b del plan) | Baja |
| **Activo** | `begin_at` pasado y ninguno de los anteriores | Media |
| **Desconocido** | sin 42cursus o datos que no encajan | — |

Además, si `blackholed_at` existe y está en el futuro, se muestra "Black hole en N días" como dato aparte (no es un estado).

Pendiente de confirmar:
- Si en el currículo nuevo (42next) el black hole sigue existiendo y con los mismos campos.
- Si la información de freeze está en `/v2/me`, en otra ruta o necesita otro permiso además de `public`. Si no se puede leer, el estado Freeze no se muestra en lugar de adivinarlo.

## Casos límite que hay que cubrir
- Sin 42cursus (solo piscina): mostrar "Sin 42cursus" en vez de nivel 0.
- Varios cursus: usar el de slug `42cursus`, no el primero de la lista.
- Proyecto sin nota (`final_mark` nulo): mostrar "—".
- Campos ausentes o nulos: nunca romper la página.

## Lecciones de `42_active_users` (Python, no se copia el código)
- Renovar o volver a pedir login ante un 401.
- Limitar los reintentos del 429 y respetar `Retry-After`.
- Si la API falla, mostrar un error claro, no datos a medias como si estuvieran completos.
