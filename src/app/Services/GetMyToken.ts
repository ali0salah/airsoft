"use server";
import { decode } from "next-auth/jwt";
import { cookies } from "next/headers";

const SESSION_COOKIE_NAMES = [
  "__Secure-next-auth.session-token",
  "next-auth.session-token",
];

export async function getToken() {
  const cookieStore = await cookies();
  const encryptedToken = SESSION_COOKIE_NAMES.map((name) =>
    cookieStore.get(name),
  )
    .map((cookie) => cookie?.value)
    .find(Boolean);

  const secret = process.env.AUTH_SECRET ?? process.env.NEXTAUTH_SECRET;

  if (!encryptedToken || !secret) {
    return undefined;
  }

  try {
    const decoded = await decode({ token: encryptedToken, secret });
    return decoded?.token as string | undefined;
  } catch {
    return undefined;
  }
}
