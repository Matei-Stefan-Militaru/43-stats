import test from "node:test";
import assert from "node:assert/strict";
import { seal, unseal } from "../src/lib/auth/seal.ts";
import { FtApiError } from "../src/lib/ft-api/errors.ts";
import { fetchMe } from "../src/lib/ft-api/me.ts";
import { ftRequest } from "../src/lib/ft-api/request.ts";

const respond = (...responses: Response[]) => {
  let calls = 0;
  return {
    deps: { fetch: (async () => responses[calls++]) as typeof fetch, sleep: async () => {} },
    calls: () => calls,
  };
};
const hasCode = (code: string) => (error: unknown) => error instanceof FtApiError && error.code === code;

test("200 devuelve el JSON y la segunda vez sale de la caché", async () => {
  const api = respond(Response.json({ login: "a" }));
  const first = await fetchMe("token-cache", api.deps);
  const second = await fetchMe("token-cache", api.deps);
  assert.deepEqual(first.data, { login: "a" });
  assert.equal(first.fromCache, false);
  assert.equal(second.fromCache, true);
  assert.equal(api.calls(), 1);
});

test("401 se marca como sesión caducada", async () => {
  const api = respond(new Response("", { status: 401 }));
  await assert.rejects(ftRequest("/v2/me", {}, api.deps), hasCode("unauthorized"));
});

test("429 se reintenta una vez", async () => {
  const limited = () => new Response("", { status: 429, headers: { "Retry-After": "1" } });
  const ok = respond(limited(), Response.json({ ok: true }));
  assert.deepEqual(await ftRequest("/v2/me", {}, ok.deps), { ok: true });

  const ko = respond(limited(), limited());
  await assert.rejects(ftRequest("/v2/me", {}, ko.deps), hasCode("rate_limited"));
  assert.equal(ko.calls(), 2);
});

test("errores del servidor y respuestas que no son JSON", async () => {
  for (const response of [new Response("", { status: 500 }), new Response("<html>")]) {
    await assert.rejects(ftRequest("/v2/me", {}, respond(response).deps), hasCode("unavailable"));
  }
});

test("la sesión rechaza cookies manipuladas, caducadas o con otra clave", () => {
  const secret = "x".repeat(40);
  const good = seal({ a: 1 }, secret, 60);
  assert.deepEqual(unseal(good, secret), { a: 1 });
  const bytes = Buffer.from(good, "base64url");
  bytes[bytes.length - 1] ^= 1;
  assert.equal(unseal(bytes.toString("base64url"), secret), null);
  assert.equal(unseal(good, "y".repeat(40)), null);
  assert.equal(unseal(seal({ a: 1 }, secret, -1), secret), null);
});
