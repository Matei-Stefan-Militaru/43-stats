# Plan (opción A)

Modo directo: un solo desarrollador, commits en `main`, Vercel publica con cada push.
Cada paso deja algo comprobable; no se empieza el siguiente sin que pase.

| # | Paso | Se comprueba con | Depende de |
| --- | --- | --- | --- |
| 0 | ~~Elegir A o B~~ → A. Confirmar las 4 cifras de `reglas-de-datos.md` | cifras confirmadas | |
| 1 | Crear proyecto Next.js + TypeScript, ESLint, test runner, `.env.example` | `npm run dev` abre `localhost:3000`; `lint`, `test` y `build` pasan | |
| 2 | `lib/domain`: de una respuesta de `/v2/me` a las cifras de pantalla | pruebas con respuestas inventadas: caso normal, sin 42cursus, varios cursus, nota nula, campos ausentes | 1 |
| 3 | Diseño base con datos de ejemplo: barra, 4 tarjetas, lista de proyectos, estados de carga/error | se ve bien en móvil y escritorio; contraste y foco revisados | 1 |
| 4 | Subir a GitHub y conectar con Vercel | la URL `*.vercel.app` muestra la página del paso 3 | 1 |
| 5 | Registrar la app en 42 con redirect de local y de Vercel (**lo hace el usuario**) | UID y secret en `.env.local` y en Vercel, no en git | 4 |
| 6 | Login con 42 (Auth.js), token cifrado en la sesión | sin sesión: botón "Entrar con 42"; con sesión: tu login; logout funciona | 5 |
| 7 | `lib/ft-api`: llamada a `/v2/me` con caché de 60 s, 401 → volver a entrar, 429 con reintento limitado | pruebas con respuestas simuladas 200, 401, 429 | 1 |
| 8 | Unir todo: la página muestra tus datos reales | las 4 cifras coinciden con la intra | 2, 3, 6, 7 |
| 8b | Apartado "Respuesta de la intra" al final de la página (ver abajo) | ves tu JSON completo; no aparece ningún token | 8 |
| 9 | Pulido: nota de privacidad en el pie, metadatos, favicon | revisión manual | 8 |

Tras el paso 1, los pasos 2, 3, 4 y 7 se pueden hacer en paralelo.

## Apartado "Respuesta de la intra" (paso 8b)
Para que el usuario vea exactamente lo que devuelve `/v2/me` y, a partir de ahí, definir las reglas de estado.
- Al final de la página, **plegado por defecto** (se abre con un clic).
- La respuesta de `/v2/me` **tal cual**, sin quitar ni renombrar campos, con sangría de 2 espacios.
- Botones **Copiar** y **Descargar `.json`**.
- Fecha y hora de la respuesta y si viene de la caché de 60 s.
- Texto monoespaciado, scroll propio y ancho completo en móvil.
- Se pinta en el servidor con el mismo dato que ya usa la página: **no hace una segunda llamada** a 42.
- Cada persona solo ve el suyo, porque es su propia sesión.

## Después (cuando el usuario haya visto su JSON)
| # | Paso | Se comprueba con |
| --- | --- | --- |
| 10 | Escribir las reglas de Activo, Blackholed y Freeze en `reglas-de-datos.md`, citando los campos reales vistos en el JSON | reglas aprobadas por el usuario |
| 11 | `lib/domain`: función de estado e insignia en la cabecera | una prueba por estado, más "Desconocido" |

## Criterios de aceptación
- **AC-001:** ningún secreto aparece en git, en los registros ni en el JavaScript del navegador (buscar el secret y el token en el build y en la pestaña de red).
- **AC-002:** sin sesión no se muestra ningún dato de 42.
- **AC-003:** con sesión, nivel, puntos de corrección, wallet y proyectos en curso coinciden con la intra.
- **AC-004:** si 42 falla o devuelve 429, se ve un aviso claro y la página no se rompe.
- **AC-005:** con el token caducado, la web pide entrar otra vez en lugar de mostrar un error.
- **AC-006:** un `git push` a `main` publica sin pasos manuales; `build` y pruebas pasan antes.
- **AC-008:** el apartado de JSON muestra la respuesta completa de `/v2/me` de quien ha entrado, sin el token de acceso, sin cookies y sin el secret; con la sesión cerrada no se ve.
- **AC-009:** con un JSON grande la página sigue respondiendo: el apartado está plegado y tiene scroll propio.

## Fuera de alcance
Datos de otras personas (opción B), base de datos, historial, dominio propio.
