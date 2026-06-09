import NextAuth from "next-auth";
import { env } from "@/lib/env";

export const { auth: edgeAuth } = NextAuth({
  secret: env.AUTH_SECRET,
  session: {
    strategy: "jwt",
  },
  pages: {
    signIn: "/login",
  },
  providers: [],
});
