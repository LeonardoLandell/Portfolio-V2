import { NextResponse, type NextRequest } from "next/server";

import { shouldUpdateSession, updateSession } from "./src/lib/supabase/middleware";

export async function middleware(request: NextRequest) {
  if (!shouldUpdateSession(request)) return NextResponse.next();
  return updateSession(request);
}

export const config = {
  matcher: [
    "/((?!api|_next|favicon.ico|robots.txt|sitemap.xml|manifest.json|.*\\.(?:svg|png|jpg|jpeg|gif|webp|avif|ico|css|js|map|txt|xml|json|woff|woff2|ttf|eot|otf|pdf|zip|mp4|webm|mp3|wav)$).*)",
  ],
};
