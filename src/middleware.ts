import { NextRequest, NextResponse } from "next/server";

import { ENDPOINTS } from "@/shared/config/endpoints";
import { ROUTES } from "@/shared/config/routes";

const PUBLIC_PATHS = [
  `${ROUTES.AUTH}${ENDPOINTS.SIGN_IN}`,
  `${ROUTES.AUTH}${ENDPOINTS.SIGN_UP}`,
];

export async function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname;

  if (PUBLIC_PATHS.some((publicPath) => path.startsWith(publicPath))) {
    return NextResponse.next();
  }

  const accessToken = request.cookies.get("accessToken")?.value;

  if (!accessToken) {
    const url = new URL(ROUTES.AUTH + ENDPOINTS.SIGN_IN, request.url);
    return NextResponse.redirect(url);
  }

  if (path === "/") {
    return NextResponse.redirect(new URL(ROUTES.NEWS, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|.next/static|.next/image|favicon.ico).*)"],
};
