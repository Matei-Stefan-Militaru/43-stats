import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE } from "@/lib/auth/cookies.ts";

export function POST(request: NextRequest) {
  // 303: el navegador sigue la redirección con GET.
  const response = NextResponse.redirect(new URL("/?salir=1", request.url), 303);
  response.cookies.delete(SESSION_COOKIE);
  return response;
}
