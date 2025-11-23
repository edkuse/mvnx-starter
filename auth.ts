import NextAuth from "next-auth"
import { PrismaAdapter } from "@auth/prisma-adapter"
import authConfig from "@/auth.config"
import { db } from "@/lib/db"

export const {
  handlers: { GET, POST },
  auth,
  signIn,
  signOut
} = NextAuth({
  callbacks: {
    async signIn({ user, account }) {
      // const existingUser = await getUserById(user.id)

      return true
    },
    async session({ token, session }) {
      if (token.sub && session.user) {
        session.user.id = token.sub
      }

      if (session.user) {
        session.user.name = token.name
        session.user.email = token.email || ""
      }

      return session
    },
    async jwt({ token }) {
      if (!token.sub) return token

      // const existingUser = await getUserById(token.sub)

      // if (!existingUser) return token

      // const existingAccount = await getAccountByUserId(
      //   existingUser.id
      // )

      // token.name = existingUser.name
      // token.email = existingUser.email
      // token.role = existingUser.role

      return token
    }
  },
  pages: {
    signIn: "/auth/signin"
  },
  adapter: PrismaAdapter(db),
  session: {
    strategy: "jwt"
  },
  ...authConfig
})
