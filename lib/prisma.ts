
import "server-only";
export const runtime = "nodejs";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/app/generated/prisma/client";

const adapter = new PrismaPg(
    {
        connectionString: process.env.DATABASE_URL,
    }
);

const prismaClientSingleton = () => {
    return new PrismaClient({ 
        
        adapter: adapter,
    });
}

declare const globalThis: {
    prismaGlobal: ReturnType<typeof prismaClientSingleton>;
} & typeof global;
const prisma = globalThis.prismaGlobal ?? prismaClientSingleton();
export default prisma;