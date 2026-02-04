// import NextAuth from "next-auth";
// import { options } from './options'

// const handler = NextAuth(options);


// export { handler as GET, handler as POST}

// import NextAuth from 'next-auth';
// import Google from 'next-auth/providers/google';
// import type { NextAuthConfig } from 'next-auth';

// export const authConfig: NextAuthConfig = {
//   providers: [
//     Google({
//       clientId: process.env.GOOGLE_ID!,
//       clientSecret: process.env.GOOGLE_SECRET!,
//     }),
//   ],
//   callbacks: {
//     async session({ session }) {
//       return session;
//     },
//     async jwt({ token }) {
//       return token;
//     },
//   },
// };

// const handler = NextAuth(authConfig);

// export { handler as GET, handler as POST };


import type { NextAuthConfig } from 'next-auth';

export const options: NextAuthConfig = {
  providers: [],
};