import { createCipheriv, createDecipheriv, createHash, randomBytes } from "node:crypto";

const IV_BYTES = 12;
const TAG_BYTES = 16;

function keyFrom(secret: string): Buffer {
  return createHash("sha256").update(secret).digest();
}

/** Cifra y firma `data` (AES-256-GCM) con caducidad incluida. */
export function seal(data: unknown, secret: string, maxAgeSeconds: number): string {
  const iv = randomBytes(IV_BYTES);
  const cipher = createCipheriv("aes-256-gcm", keyFrom(secret), iv);
  const payload = JSON.stringify({ data, exp: Date.now() + maxAgeSeconds * 1000 });
  const body = Buffer.concat([cipher.update(payload, "utf8"), cipher.final()]);
  return Buffer.concat([iv, cipher.getAuthTag(), body]).toString("base64url");
}

/** Devuelve null si el valor está manipulado, caducado o mal formado. */
export function unseal(token: string | undefined, secret: string): unknown {
  if (!token) return null;
  try {
    const raw = Buffer.from(token, "base64url");
    const decipher = createDecipheriv("aes-256-gcm", keyFrom(secret), raw.subarray(0, IV_BYTES), {
      authTagLength: TAG_BYTES,
    });
    decipher.setAuthTag(raw.subarray(IV_BYTES, IV_BYTES + TAG_BYTES));
    const text = Buffer.concat([
      decipher.update(raw.subarray(IV_BYTES + TAG_BYTES)),
      decipher.final(),
    ]).toString("utf8");
    const { data, exp } = JSON.parse(text) as { data: unknown; exp: number };
    return exp > Date.now() ? data : null;
  } catch {
    // Una cookie ilegible equivale a no tener sesión.
    return null;
  }
}
