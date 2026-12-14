import { createHash } from "node:crypto";
import { ftRequest, type RequestDeps } from "./request.ts";

const TTL_MS = 60_000;
const MAX_ENTRIES = 200;

export type MeResult = { data: unknown; fetchedAt: number; fromCache: boolean };

// Caché por persona y por instancia del servidor; en Vercel puede vaciarse en cualquier momento.
const cache = new Map<string, { data: unknown; fetchedAt: number }>();

export async function fetchMe(accessToken: string, deps?: RequestDeps): Promise<MeResult> {
  const key = createHash("sha256").update(accessToken).digest("hex");
  const hit = cache.get(key);
  if (hit && Date.now() - hit.fetchedAt < TTL_MS) return { ...hit, fromCache: true };

  const data = await ftRequest("/v2/me", { headers: { Authorization: `Bearer ${accessToken}` } }, deps);
  const entry = { data, fetchedAt: Date.now() };
  if (cache.size >= MAX_ENTRIES) cache.clear();
  cache.set(key, entry);
  return { ...entry, fromCache: false };
}
