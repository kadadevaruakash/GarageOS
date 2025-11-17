import { createServerClient } from "@supabase/ssr"
import { type NextRequest, NextResponse } from "next/server"

export async function middleware(request: NextRequest) {
  // Skip auth check for auth endpoints
  if (request.nextUrl.pathname.startsWith("/auth/")) {
    return NextResponse.next()
  }

  // Skip auth for public pages and most API routes (allow them through quickly)
  if (
    request.nextUrl.pathname === "/" ||
    request.nextUrl.pathname.startsWith("/api/health") ||
    request.nextUrl.pathname.startsWith("/api/customers") ||
    request.nextUrl.pathname.startsWith("/api/bookings") ||
    request.nextUrl.pathname.startsWith("/api/jobs") ||
    request.nextUrl.pathname.startsWith("/api/vehicles") ||
    request.nextUrl.pathname.startsWith("/api/payments/history") ||
    request.nextUrl.pathname.startsWith("/api/technicians") ||
    request.nextUrl.pathname.startsWith("/api/amc") ||
    request.nextUrl.pathname.startsWith("/customer") ||
    request.nextUrl.pathname.startsWith("/api/auth/login")
  ) {
    return NextResponse.next()
  }

  // Only check auth for admin/tech routes
  if (request.nextUrl.pathname.startsWith("/admin") || request.nextUrl.pathname.startsWith("/tech")) {
    // Skip Supabase check if not configured - allow through
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
      return NextResponse.next()
    }

    try {
      const response = NextResponse.next()
      const supabase = createServerClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
        {
          cookies: {
            getAll() {
              return request.cookies.getAll()
            },
            setAll(cookiesToSet) {
              cookiesToSet.forEach(({ name, value, options }) => {
                response.cookies.set(name, value, options)
              })
            },
          },
        }
      )

      // Only check auth for protected admin/tech API routes
      if (request.nextUrl.pathname.startsWith("/api/admin") || request.nextUrl.pathname.startsWith("/api/tech")) {
        const token = request.cookies.get("auth_token")?.value
        if (!token || !token.startsWith("demo_token_")) {
          return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
        }
      }

      return response
    } catch (error) {
      // If Supabase fails, allow through (demo mode)
      return NextResponse.next()
    }
  }

  return NextResponse.next()
}

export const config = {
  // Only run middleware on specific routes - exclude most API routes for speed
  matcher: [
    "/admin/:path*",
    "/tech/:path*",
    // Only specific protected API routes
    "/api/admin/:path*",
    "/api/tech/:path*",
  ],
}
