# 43-stats

Cada persona entra con su cuenta de 42 y ve sus propios datos. Sin base de datos.
Proyecto personal, no oficial y no afiliado a 42.

## Probar en local
Requiere Node 22.18 o superior.

1. Crea una app en https://profile.intra.42.fr/oauth/applications/new con
   redirect URI `http://localhost:3000/` y permiso `public`. En `FT_AUTHORIZE_URL`
   pon la URL de login con esa redirect URI.
2. `cp .env.example .env.local` y rellena las variables.
3. `npm install`
4. `npm run dev` y abre http://localhost:3000

Comprobaciones: `npm test`, `npm run typecheck`, `npm run lint`, `npm run build`.

## Publicar en Vercel
1. Sube el repositorio a GitHub (incluye `package-lock.json`).
2. En Vercel: *Add New > Project* e importa el repositorio.
3. Variables de entorno: `FT_AUTHORIZE_URL` (la URL de login de la intra, sin comillas),
   `FT_CLIENT_SECRET` y `SESSION_SECRET`.
4. La redirect URI de esa URL debe ser la raíz de la web: `https://tu-proyecto.vercel.app/`.
5. Si cambias variables, vuelve a desplegar.

Sin sesión, `/` manda directamente al login de 42. La sesión dura lo que el token (unas 2 h).

Si el login deja de funcionar, comprueba si el secret de 42 ha caducado.

## Estructura
```
src/
  app/
    (inicio)/            página principal (/)
      _components/       sus apartados
    privacidad/
      _components/
    api/auth/            login, callback, logout
  components/general/    cabecera, pie, botones, tarjeta, aviso
  lib/                   sesión, API de 42 y cálculos (sin React)
  styles/                tokens y estilos
tests/
docs/
```
Las carpetas `_components` no generan rutas. `(inicio)` tampoco aparece en la URL.
