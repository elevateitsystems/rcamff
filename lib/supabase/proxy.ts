import { NextResponse, type NextRequest } from "next/server";

export async function updateSession(request: NextRequest) {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  // In frontend-only demo mode (or missing Supabase credentials), permit smooth UI navigation
  if (!supabaseUrl || !supabaseKey) {
    return NextResponse.next({ request });
  }

  try {
    const { createServerClient } = await import("@supabase/ssr");
    let supabaseResponse = NextResponse.next({ request });

    const supabase = createServerClient(supabaseUrl, supabaseKey, {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value),
          );
          supabaseResponse = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options),
          );
        },
      },
    });

    const {
      data: { user },
    } = await supabase.auth.getUser();

    const { pathname } = request.nextUrl;
    const demoCookie = request.cookies.get("writexray_demo_role")?.value;
    const isDemoUser = !!demoCookie;

    // /reset-password stays reachable while signed in: the recovery link signs the user in first.
    const AUTH_ROUTES = ["/login", "/signup", "/forgot-password"];
    const PUBLIC_ROUTES = [
      ...AUTH_ROUTES,
      "/reset-password",
      "/",
      "/how-it-works",
      "/pricing",
      "/faq",
      "/about",
      "/support",
      "/terms",
      "/privacy",
      "/legal",
      "/toolkit",
      "/glossary",
      "/knowledge-base",
      "/auth/confirm",
      "/auth/callback",
    ];

    const isPublicRoute = PUBLIC_ROUTES.some(
      (route) => pathname === route || pathname.startsWith(`${route}/`),
    );
    const isAuthRoute = AUTH_ROUTES.some(
      (route) => pathname === route || pathname.startsWith(`${route}/`),
    );

    if (!user && !isDemoUser && !isPublicRoute) {
      const url = request.nextUrl.clone();
      url.pathname = "/login";
      url.search = "";
      url.searchParams.set("redirectTo", pathname);
      return NextResponse.redirect(url);
    }

    if ((user || isDemoUser) && isAuthRoute) {
      const url = request.nextUrl.clone();
      url.pathname = "/dashboard";
      url.search = "";
      return NextResponse.redirect(url);
    }

    return supabaseResponse;
  } catch {
    return NextResponse.next({ request });
  }
}
