import { cookies } from "next/headers";
import { getSessionSecret } from "../config/env.ts";
import { SESSION_COOKIE } from "./cookies.ts";
import { unseal } from "./seal.ts";

export type Session = { accessToken: string; login: string };

function isSession(value: unknown): value is Session {
  const s = value as Partial<Session> | null;
  return typeof s?.accessToken === "string" && typeof s.login === "string";
}

/** Sesión actual. Solo se usa en el servidor: el token nunca llega al navegador. */
export async function getSession(): Promise<Session | null> {
  const value = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!value) return null;
  const data = unseal(value, getSessionSecret());
  return isSession(data) ? data : null;
}
