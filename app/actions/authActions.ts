'use server';

// import { prisma } from "@/lib/prisma";
import { registerSchema, RegisterSchema } from "@/lib/schemas/registerSchema";
import prisma from "@/prisma/lib/prisma";
import bcrypt from "bcryptjs";

export async function registerUser(data: RegisterSchema) {
  const validated = registerSchema.safeParse(data);
  if (!validated.success) {
    return {error: validated.error.message};
  }

  const {name, email, password} = validated.data;

  const hashedPassword = await bcrypt.hash(password, 12);

  const existingUser = await prisma.user.findUnique({
    where: {email},
  });

  if(existingUser) {
    return {error: 'User with this email already exists'};
  }

  return prisma.user.create({
    data: {
      name,
      email,
      passwordHash: hashedPassword,
    },
  });
}