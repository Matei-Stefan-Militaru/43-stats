import { randomBytes } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import { STATE_COOKIE, cookieOptions } from "@/lib/auth/cookies.ts";
import { getConfig } from "@/lib/config/env.ts";
import { authorizeUrl } from "@/lib/ft-api/oauth.ts";

export function GET(request: NextRequest) {
  try {
    const config = getConfig();
    const state = randomBytes(16).toString("hex");
    const response = NextResponse.redirect(authorizeUrl(config, state));
    response.cookies.set(STATE_COOKIE, state, cookieOptions(600));
    return response;
  } catch (error) {
    console.error("login:", error);
    return NextResponse.redirect(new URL("/?error=config", request.url));
  }
}
