import { NextRequest, NextResponse } from "next/server"
import { readSessionToken } from "@/lib/session"

export async function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname
  if (pathname === "/admin/login") return NextResponse.next()

  const requiredRole = pathname.startsWith("/admin") ? "ADMIN" : "USER"
  const session = await readSessionToken(request.cookies.get("agritrack-session")?.value)
  const sessionRole = session?.role
  if (sessionRole === requiredRole) return NextResponse.next()

  const destination = sessionRole ? "/unauthorized" : requiredRole === "ADMIN" ? "/admin/login" : "/login"
  return NextResponse.redirect(new URL(destination, request.url))
}

export const config = {
  matcher: ["/admin/:path*", "/dashboard/:path*"],
}
