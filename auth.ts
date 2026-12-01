import NextAuth from "next-auth";
import Google from "next-auth/providers/google";
import { PrismaAdapter } from "@auth/prisma-adapter";
import WelcomeEmail from "@/emails/welcome";
import { db } from "@/lib/db";
import { appUrl, sendEmail } from "@/lib/email";
import { env } from "@/lib/env";

export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter: PrismaAdapter(db),
  secret: env.AUTH_SECRET,
  session: { strategy: "database" },
  providers: [
    Google({
      clientId: env.AUTH_GOOGLE_ID,
      clientSecret: env.AUTH_GOOGLE_SECRET,
    }),
  ],
  pages: {
    signIn: "/sign-in",
  },
  events: {
    async createUser({ user }) {
      if (!user.email) return;
      try {
        await sendEmail({
          to: user.email,
          subject: "Welcome to Closely",
          react: WelcomeEmail({ name: user.name ?? null, appUrl: appUrl("/dashboard") }),
        });
      } catch (error) {
        // A failed welcome email must never block sign-in.
        console.error("[auth] welcome email failed", error);
      }
    },
  },
  callbacks: {
    session({ session, user }) {
      session.user.id = user.id;
      return session;
    },
  },
});
