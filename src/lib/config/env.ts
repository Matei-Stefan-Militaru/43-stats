export type AppConfig = {
  authorizeUrl: string;
  clientId: string;
  redirectUri: string;
  clientSecret: string;
  sessionSecret: string;
};

export class ConfigError extends Error {}

function required(name: string): string {
  const value = process.env[name]?.trim();
  if (!value) throw new ConfigError(`Falta la variable de entorno ${name}`);
  return value;
}

export function getSessionSecret(): string {
  const secret = required("SESSION_SECRET");
  if (secret.length < 32) throw new ConfigError("SESSION_SECRET debe tener 32 caracteres o más");
  return secret;
}

/** Lee la URL de login que muestra la intra; de ella salen el client_id y la redirect_uri. */
function parseAuthorizeUrl(value: string) {
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    throw new ConfigError("FT_AUTHORIZE_URL no es una URL válida");
  }
  // Solo la intra: a esta dirección se redirige a la gente.
  if (url.origin !== "https://api.intra.42.fr" || url.pathname !== "/oauth/authorize") {
    throw new ConfigError("FT_AUTHORIZE_URL debe empezar por https://api.intra.42.fr/oauth/authorize");
  }
  const clientId = url.searchParams.get("client_id");
  const redirectUri = url.searchParams.get("redirect_uri");
  if (!clientId || !redirectUri || !URL.canParse(redirectUri)) {
    throw new ConfigError("FT_AUTHORIZE_URL necesita client_id y redirect_uri");
  }
  return { authorizeUrl: url.href, clientId, redirectUri };
}

export function getConfig(): AppConfig {
  return {
    ...parseAuthorizeUrl(required("FT_AUTHORIZE_URL")),
    clientSecret: required("FT_CLIENT_SECRET"),
    sessionSecret: getSessionSecret(),
  };
}
