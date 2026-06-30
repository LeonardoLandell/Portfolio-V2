import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

import type { Database } from "../../types/database";

const PUBLIC_FILE_PATTERN = /\.(?:svg|png|jpg|jpeg|gif|webp|avif|ico|css|js|map|txt|xml|json|woff|woff2|ttf|eot|otf|pdf|zip|mp4|webm|mp3|wav)$/i;

function hasSupabaseCookie(request: NextRequest): boolean {
  return request.cookies.getAll().some(({ name }) => name.startsWith("sb-"));
}

export function shouldUpdateSession(request: NextRequest): boolean {
  const pathname = request.nextUrl.pathname;

  if (pathname === "/api" || pathname.startsWith("/api/")) return false;
  if (pathname === "/_next" || pathname.startsWith("/_next/")) return false;
  if (["/favicon.ico", "/robots.txt", "/sitemap.xml", "/manifest.json"].includes(pathname)) return false;
  if (PUBLIC_FILE_PATTERN.test(pathname)) return false;

  return hasSupabaseCookie(request);
}

function getMiddlewareSupabaseConfig(): { supabaseUrl: string; supabaseAnonKey: string } | null {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (supabaseUrl && supabaseAnonKey) return { supabaseUrl, supabaseAnonKey };

  console.error("Supabase middleware skipped: missing environment variable(s).", {
    NEXT_PUBLIC_SUPABASE_URL: Boolean(supabaseUrl),
    NEXT_PUBLIC_SUPABASE_ANON_KEY: Boolean(supabaseAnonKey),
  });

  return null;
}

export async function updateSession(request: NextRequest) {
  try {
    if (!shouldUpdateSession(request)) return NextResponse.next({ request });

    const config = getMiddlewareSupabaseConfig();
    if (!config) return NextResponse.next({ request });

    let supabaseResponse = NextResponse.next({ request });

    const supabase = createServerClient<Database>(config.supabaseUrl, config.supabaseAnonKey, {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          supabaseResponse = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) => {
            supabaseResponse.cookies.set(name, value, options);
          });
        },
      },
    });

    await supabase.auth.getClaims();

    return supabaseResponse;
  } catch (error) {
    console.error("Supabase middleware skipped after runtime error.", error);
    return NextResponse.next({ request });
  }
}
