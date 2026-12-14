import type { AppConfig } from "../config/env.ts";
import { FtApiError } from "./errors.ts";
import { FT_API_URL, ftRequest, type RequestDeps } from "./request.ts";

export function redirectUri(config: AppConfig): string {
  return `${config.appUrl}/api/auth/callback`;
}

export function authorizeUrl(config: AppConfig, state: string): string {
  const url = new URL("/oauth/authorize", FT_API_URL);
  url.search = new URLSearchParams({
    client_id: config.clientId,
    redirect_uri: redirectUri(config),
    response_type: "code",
    scope: "public",
    state,
  }).toString();
  return url.href;
}

export async function exchangeCode(
  config: AppConfig,
  code: string,
  deps?: RequestDeps,
): Promise<{ accessToken: string; expiresIn: number }> {
  const body = new URLSearchParams({
    grant_type: "authorization_code",
    client_id: config.clientId,
    client_secret: config.clientSecret,
    code,
    redirect_uri: redirectUri(config),
  });
  const token = (await ftRequest("/oauth/token", { method: "POST", body }, deps)) as {
    access_token?: unknown;
    expires_in?: unknown;
  };
  if (typeof token.access_token !== "string") {
    throw new FtApiError("unavailable", "/oauth/token: respuesta sin token");
  }
  const expiresIn = typeof token.expires_in === "number" ? token.expires_in : 7200;
  return { accessToken: token.access_token, expiresIn };
}
