import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";

export async function proxy(request: NextRequest) {
  const token = await getToken({
    req: request,
    secret: process.env.AUTH_SECRET ?? process.env.NEXTAUTH_SECRET,
  });

  if (token?.token) {
    return NextResponse.next();
  }

  const loginUrl = new URL("/LogIn", request.url);
  loginUrl.searchParams.set(
    "callbackUrl",
    request.nextUrl.pathname + request.nextUrl.search,
  );

  return NextResponse.redirect(loginUrl);
}

export const config = {
  matcher: [
    "/cart",
    "/Wishlist",
    "/allorders",
    "/Profile",
    "/Profile/Settings",
    "/Profile/Address",
  ],
};
