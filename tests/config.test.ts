import test from "node:test";
import assert from "node:assert/strict";
import { ConfigError, getConfig } from "../src/lib/config/env.ts";
import { authorizeUrl } from "../src/lib/ft-api/oauth.ts";

const URL_42 =
  "https://api.intra.42.fr/oauth/authorize?client_id=abc&redirect_uri=https%3A%2F%2F43-stats.vercel.app%2F&response_type=code";

process.env.FT_CLIENT_SECRET = "secreto";
process.env.SESSION_SECRET = "x".repeat(40);

test("saca client_id y redirect_uri de la URL y añade el state", () => {
  process.env.FT_AUTHORIZE_URL = URL_42;
  const config = getConfig();
  assert.equal(config.clientId, "abc");
  assert.equal(config.redirectUri, "https://43-stats.vercel.app/");

  const url = new URL(authorizeUrl(config, "s1"));
  assert.equal(url.searchParams.get("state"), "s1");
  assert.equal(url.searchParams.get("redirect_uri"), "https://43-stats.vercel.app/");
});

test("rechaza URLs que no sean el login de la intra", () => {
  for (const value of [
    "no es una url",
    "https://otro.example/oauth/authorize?client_id=a&redirect_uri=https%3A%2F%2Fx.dev",
    "https://api.intra.42.fr/oauth/authorize?client_id=a",
  ]) {
    process.env.FT_AUTHORIZE_URL = value;
    assert.throws(getConfig, ConfigError);
  }
});
