# Arquitectura

**Opción A** (decidida): cada persona ve sus propios datos. Sin base de datos.

```
navegador ──> Next.js en Vercel ──> login 42 ──> /v2/me ──> página
```

## Flujo
1. "Entrar con 42" → `api.intra.42.fr/oauth/authorize` (permiso `public`).
2. `/api/auth/callback` cambia el código por un token y lo guarda **cifrado en la cookie de sesión** (no en base de datos).
3. La página (Server Component) llama a `/v2/me` con ese token, con una caché corta por persona (≈60 s) para no gastar el límite de la API.
4. Si 42 responde 401 (token caducado, ~2 h): se cierra la sesión y se pide entrar de nuevo.

## Límite de la API
Unas 2 peticiones/s y 1200/h **para toda la app**. Con 1 llamada por visita y caché de 60 s
sobra para uso personal y de amigos. Si se queda corto, se pide más límite a 42 o se pasa a B.

## Carpetas
Ver la sección *Estructura* del README. Regla: primero componentes pequeños; cada página
tiene su carpeta con sus apartados en `_components/`; lo común va en `components/general/`.

## Reglas
- El secret de 42 y el token de la persona solo se usan en el servidor; nunca en componentes de cliente.
- Ningún secreto con prefijo `NEXT_PUBLIC_`.

## Despliegue
`git push` a GitHub y Vercel publica. Secretos en las variables de entorno de Vercel y,
en local, en `.env.local` (fuera de git).

## Privacidad
Solo se enseñan los datos de quien entra, a esa misma persona, y no se guardan.
Basta una nota breve en el pie (qué se lee de 42 y que no se guarda nada).

## Más adelante (opción B)
Postgres + descarga diaria con Vercel Cron, página de privacidad completa y forma de no aparecer.
