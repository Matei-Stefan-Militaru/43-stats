import { FtApiError } from "./errors.ts";

export const FT_API_URL = "https://api.intra.42.fr";

const TIMEOUT_MS = 8000;
const MAX_ATTEMPTS = 2;
const MAX_WAIT_SECONDS = 3;

export type RequestDeps = {
  fetch?: typeof fetch;
  sleep?: (ms: number) => Promise<unknown>;
};

/** Llama a la API de 42, reintenta un 429 corto y traduce los fallos a FtApiError. */
export async function ftRequest(
  path: string,
  init: RequestInit,
  { fetch: fetchImpl = fetch, sleep = (ms) => new Promise((r) => setTimeout(r, ms)) }: RequestDeps = {},
): Promise<unknown> {
  for (let attempt = 1; ; attempt++) {
    let response: Response;
    try {
      response = await fetchImpl(`${FT_API_URL}${path}`, {
        ...init,
        cache: "no-store",
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });
    } catch (error) {
      throw new FtApiError("unavailable", `${path}: sin respuesta`, { cause: error });
    }

    if (response.status === 429) {
      const wait = Number(response.headers.get("Retry-After") ?? 1);
      if (attempt < MAX_ATTEMPTS && wait <= MAX_WAIT_SECONDS) {
        await sleep(wait * 1000);
        continue;
      }
      throw new FtApiError("rate_limited", `${path}: límite de peticiones`);
    }
    if (response.status === 401) throw new FtApiError("unauthorized", `${path}: 401`);
    if (!response.ok) throw new FtApiError("unavailable", `${path}: ${response.status}`);

    try {
      return await response.json();
    } catch (error) {
      throw new FtApiError("unavailable", `${path}: respuesta no es JSON`, { cause: error });
    }
  }
}
