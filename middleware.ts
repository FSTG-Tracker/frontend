import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  const token = request.cookies.get("token")?.value
  const role = request.cookies.get("role")?.value

  const isAuthPage = pathname === "/login"
  const isAdminRoute = pathname.startsWith("/admin")
  const isTeacherRoute = pathname.startsWith("/teacher")
  const isProtected = isAdminRoute || isTeacherRoute

  // Pas de token → login
  if (!token && isProtected) {
    return NextResponse.redirect(new URL("/login", request.url))
  }

  // Token présent + page login → rediriger selon rôle
  if (token && isAuthPage) {
    if (role === "ADMIN") return NextResponse.redirect(new URL("/admin/dashboard", request.url))
    if (role === "TEACHER") return NextResponse.redirect(new URL("/teacher/absences", request.url))
    return NextResponse.redirect(new URL("/admin/dashboard", request.url))
  }

  // Un TEACHER essaie d'accéder à /admin → refusé
  if (token && isAdminRoute && role !== "ADMIN") {
    return NextResponse.redirect(new URL("/teacher/absences", request.url))
  }

  // Un ADMIN essaie d'accéder à /teacher → refusé
  if (token && isTeacherRoute && role !== "TEACHER") {
    return NextResponse.redirect(new URL("/admin/dashboard", request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|avatars|images|fonts|.*\\..*).+)",
  ],
}