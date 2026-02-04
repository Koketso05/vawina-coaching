// export const { GET, POST } = handlers
// export { GET, POST } from "@/auth"


import NextAuth from 'next-auth';
import { options } from './options';

const handler = NextAuth(options);

export { handler as GET, handler as POST };
