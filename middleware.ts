import { jwtVerify } from "jose";
import { NextResponse, type NextRequest } from "next/server";

const SESSION_COOKIE = "portfolio_admin_session";

function getSecret(): Uint8Array | null {
  const secret =
    process.env.SESSION_SECRET ?? process.env.ADMIN_PASSWORD ?? "";
  if (!secret || secret.length < 8) return null;
  return new TextEncoder().encode(secret);
}

async function isAuthenticated(request: NextRequest): Promise<boolean> {
  const token = request.cookies.get(SESSION_COOKIE)?.value;
  const secret = getSecret();
  if (!token || !secret) return false;
  try {
    const { payload } = await jwtVerify(token, secret);
    return payload.role === "admin";
  } catch {
    return false;
  }
}

export async function middleware(request: NextRequest): Promise<NextResponse> {
  const { pathname } = request.nextUrl;

  const attachPathname = (response: NextResponse): NextResponse => {
    response.headers.set("x-pathname", pathname);
    return response;
  };

  const isAdminRoute =
    pathname.startsWith("/admin") && pathname !== "/admin/login";
  if (pathname === "/api/admin/health") {
    return NextResponse.next();
  }

  const isAdminApi = pathname.startsWith("/api/admin");

  if (!isAdminRoute && !isAdminApi) {
    return attachPathname(NextResponse.next());
  }

  if (await isAuthenticated(request)) {
    return attachPathname(NextResponse.next());
  }

  if (isAdminApi) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const loginUrl = new URL("/admin/login", request.url);
  loginUrl.searchParams.set(
    "from",
    pathname + request.nextUrl.search
  );
  return attachPathname(NextResponse.redirect(loginUrl));
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
