import type { AppConfig } from "../config/env.ts";
import { FtApiError } from "./errors.ts";
import { ftRequest, type RequestDeps } from "./request.ts";

/** La URL configurada más un `state` distinto cada vez, contra inicios de sesión falsificados. */
export function authorizeUrl(config: AppConfig, state: string): string {
  const url = new URL(config.authorizeUrl);
  url.searchParams.set("response_type", "code");
  url.searchParams.set("state", state);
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
    redirect_uri: config.redirectUri,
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
