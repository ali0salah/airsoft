import { jwtDecode } from "jwt-decode";
import { NextAuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";

interface SignInResponse {
  message?: string;
  token?: string;
  user?: {
    name: string;
    email: string;
    role: string;
  };
}

export const AuthOptions: NextAuthOptions = {
  secret: process.env.AUTH_SECRET ?? process.env.NEXTAUTH_SECRET,
  providers: [
    Credentials({
      name: "NextAuth",
      credentials: {
        email: {
          label: "Email",
          type: "email",
          placeholder: "you@example.com",
        },
        password: {
          label: "Password",
          type: "password",
          placeholder: "Enter your password",
        },
      },

      async authorize(credentials) {
        if (!credentials?.email || !credentials.password) {
          return null;
        }

        const req = await fetch(
          `https://ecommerce.routemisr.com/api/v1/auth/signin`,
          {
            method: "POST",
            body: JSON.stringify({
              email: credentials.email,
              password: credentials.password,
            }),
            headers: {
              "content-type": "application/json",
            },
          },
        );

        const res: SignInResponse = await req.json().catch(() => ({}));

        if (!req.ok || !res.token || !res.user) {
          throw new Error(res.message ?? "Invalid email or password");
        }

        const decoded = jwtDecode<{ id: string }>(res.token);

        return {
          id: decoded.id,
          email: res.user.email,
          name: res.user.name,
          token: res.token,
          role: res.user.role,
        };
      },
    }),
  ],

  pages: {
    signIn: "/LogIn",
  },

  callbacks: {
    jwt({ user, token }) {
      if (user) {
        token.id = user.id;
        token.token = user.token;
        token.role = user.role;
      }

      return token;
    },
    session({ token, session }) {
      if (token) {
        session.user.id = token.id;
        session.user.role = token.role;
      }

      return session;
    },
  },
};
