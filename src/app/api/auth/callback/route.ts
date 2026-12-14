import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE, STATE_COOKIE, cookieOptions } from "@/lib/auth/cookies.ts";
import { seal } from "@/lib/auth/seal.ts";
import { getConfig } from "@/lib/config/env.ts";
import { fetchMe } from "@/lib/ft-api/me.ts";
import { exchangeCode } from "@/lib/ft-api/oauth.ts";
import { toProfile } from "@/lib/domain/profile.ts";

export async function GET(request: NextRequest) {
  const fail = (code: string) => NextResponse.redirect(new URL(`/?error=${code}`, request.url));
  const code = request.nextUrl.searchParams.get("code");
  const state = request.nextUrl.searchParams.get("state");

  if (!code || !state || state !== request.cookies.get(STATE_COOKIE)?.value) {
    return fail("login");
  }

  try {
    const config = getConfig();
    const { accessToken, expiresIn } = await exchangeCode(config, code);
    const { data } = await fetchMe(accessToken);
    const session = { accessToken, login: toProfile(data).login };

    const response = NextResponse.redirect(new URL("/", request.url));
    response.cookies.set(
      SESSION_COOKIE,
      seal(session, config.sessionSecret, expiresIn),
      cookieOptions(expiresIn),
    );
    response.cookies.delete(STATE_COOKIE);
    return response;
  } catch (error) {
    console.error("callback:", error);
    return fail("intra");
  }
}
