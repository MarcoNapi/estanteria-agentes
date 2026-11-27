import type { NextRequest } from "next/server";
import { redirectWithCookies, updateSession } from "@/lib/supabase/proxy";

const PRIVATE_PREFIX = "/estanteria";
const PUBLIC_ONLY_PATHS = new Set(["/", "/entrar", "/registro"]);

function isPrivatePath(pathname: string) {
  return pathname === PRIVATE_PREFIX || pathname.startsWith(`${PRIVATE_PREFIX}/`);
}

export async function proxy(request: NextRequest) {
  const { response, user } = await updateSession(request);
  const { pathname, search } = request.nextUrl;

  if (!user && isPrivatePath(pathname)) {
    const target = new URL("/entrar", request.url);
    target.searchParams.set("next", `${pathname}${search}`);
    return redirectWithCookies(target, response);
  }

  if (user && PUBLIC_ONLY_PATHS.has(pathname)) {
    return redirectWithCookies(new URL(PRIVATE_PREFIX, request.url), response);
  }

  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|icon.svg|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)",
  ],
};
