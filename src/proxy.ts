import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE } from "@/lib/auth/cookies.ts";
import { unseal } from "@/lib/auth/seal.ts";
import { getSessionSecret } from "@/lib/config/env.ts";

function hasSession(request: NextRequest): boolean {
  const value = request.cookies.get(SESSION_COOKIE)?.value;
  if (!value) return false;
  try {
    return unseal(value, getSessionSecret()) !== null;
  } catch (error) {
    console.error("proxy:", error);
    return false;
  }
}

export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();

  // 42 vuelve a la raíz con ?code=…: lo pasa a la ruta que crea la sesión.
  if (url.searchParams.has("code")) {
    url.pathname = "/api/auth/callback";
    return NextResponse.redirect(url);
  }

  // Tras un error o al salir no se redirige: evita bucles y volver a entrar solo.
  if (url.searchParams.has("error") || url.searchParams.has("salir")) return NextResponse.next();

  if (hasSession(request)) return NextResponse.next();
  return NextResponse.redirect(new URL("/api/auth/login", request.url));
}

export const config = { matcher: "/" };
