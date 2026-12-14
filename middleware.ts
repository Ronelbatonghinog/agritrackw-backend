import { NextRequest, NextResponse } from "next/server"

export async function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname
  if (pathname === "/admin/login") return NextResponse.next()

  const requiredRole = pathname.startsWith("/admin") ? "ADMIN" : "USER"
  const sessionRole = request.cookies.get("agritrack-role")?.value
  if (sessionRole === requiredRole) return NextResponse.next()

  const destination = sessionRole ? "/unauthorized" : requiredRole === "ADMIN" ? "/admin/login" : "/login"
  return NextResponse.redirect(new URL(destination, request.url))
}

export const config = {
  matcher: ["/admin/:path*", "/dashboard/:path*"],
}
