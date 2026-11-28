import type { DefaultSession, User } from "next-auth";
import type { JWT } from "next-auth/jwt";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      role: string;
      address?: string;
    } & DefaultSession["user"];
  }

  interface User {
    id: string;
    token: string;
    role: string;
  }
}

declare module "next-auth/jwt" {
  type JWT = User;
}


