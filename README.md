# 43-stats

Cada persona entra con su cuenta de 42 y ve sus propios datos. Sin base de datos.
Proyecto personal, no oficial y no afiliado a 42.

## Probar en local
Requiere Node 22.18 o superior.

1. Crea una app en https://profile.intra.42.fr/oauth/applications/new con
   redirect URI `http://localhost:3000/api/auth/callback` y permiso `public`.
2. `cp .env.example .env.local` y rellena las variables.
3. `npm install`
4. `npm run dev` y abre http://localhost:3000

Comprobaciones: `npm test`, `npm run typecheck`, `npm run lint`, `npm run build`.

## Publicar en Vercel
1. Sube el repositorio a GitHub (incluye `package-lock.json`).
2. En Vercel: *Add New > Project* e importa el repositorio.
3. Variables de entorno: `FT_CLIENT_ID`, `FT_CLIENT_SECRET`, `SESSION_SECRET` y
   `APP_URL` (`https://tu-proyecto.vercel.app`).
4. En la app de 42 añade `https://tu-proyecto.vercel.app/api/auth/callback`.
5. Si cambias variables, vuelve a desplegar.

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
