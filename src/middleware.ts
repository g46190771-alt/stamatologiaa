import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE, verifySession } from "@/lib/jwt";

// Эти адреса доступны без входа
const OPEN = ["/admin/login", "/api/admin/login", "/api/admin/invite/accept"];

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (OPEN.includes(pathname) || pathname.startsWith("/admin/invite/")) return NextResponse.next();

  // Здесь быстрая проверка подписи; отзыв сессии проверяется на сервере в isAdmin()
  if (await verifySession(request.cookies.get(SESSION_COOKIE)?.value)) return NextResponse.next();

  if (pathname.startsWith("/api/")) return NextResponse.json({ error: "Требуется вход" }, { status: 401 });
  return NextResponse.redirect(new URL("/admin/login", request.url));
}

export const config = { matcher: ["/admin/:path*", "/api/admin/:path*"] };
