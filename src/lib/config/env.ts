export type AppConfig = {
  clientId: string;
  clientSecret: string;
  sessionSecret: string;
  appUrl: string;
};

export class ConfigError extends Error {}

function required(name: string): string {
  const value = process.env[name];
  if (!value) throw new ConfigError(`Falta la variable de entorno ${name}`);
  return value;
}

export function getSessionSecret(): string {
  const secret = required("SESSION_SECRET");
  if (secret.length < 32) throw new ConfigError("SESSION_SECRET debe tener 32 caracteres o más");
  return secret;
}

export function getConfig(): AppConfig {
  return {
    clientId: required("FT_CLIENT_ID"),
    clientSecret: required("FT_CLIENT_SECRET"),
    sessionSecret: getSessionSecret(),
    appUrl: required("APP_URL").replace(/\/+$/, ""),
  };
}
