# 0001. Tecnología y hosting

**Estado:** aceptada (2026-12-14).

## Decisión
- **Next.js (React) con TypeScript**, publicado en **Vercel** (plan Hobby).
- Login con 42 **propio** (tres rutas en `app/api/auth` y cookie cifrada), sin Auth.js:
  así el token nunca se expone al navegador y no se depende de una versión beta.
- Solo una persona actualiza el código. No hay panel ni rol de administración.

## Por qué
- React es lo que el usuario prefiere y Next.js es la opción nativa de Vercel.
- Next.js permite tener la página y el servidor (login y llamadas a 42) en el mismo proyecto,
  así el secret de 42 nunca llega al navegador.

## Alternativas descartadas
| Opción | Por qué no |
| --- | --- |
| FastAPI | el usuario prefiere React |
| Streamlit | poco control del diseño; login de 42 a mano |
| React solo (Vite) | el secret de 42 necesita un servidor; habría que montarlo aparte |

## Consecuencias
- El código de `42_active_users` (Python) no se reutiliza tal cual; solo sus lecciones.
- Límites de Vercel Hobby (consultado el 2026-12-14): tareas programadas como mucho una
  vez al día, funciones de hasta 300 s, sin disco persistente.
  Fuentes: https://vercel.com/docs/plans/hobby y https://vercel.com/docs/functions/limitations
