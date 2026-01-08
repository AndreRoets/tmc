import bcrypt from "bcryptjs";
import { prisma } from "../../config/prisma.js";

export async function createUser(data) {
  const hashed = await bcrypt.hash(data.password, 10);

  return prisma.user.create({
    data: {
      email: data.email,
      password: hashed,
      fullName: data.fullName
    }
  });
}

export async function findUserByEmail(email) {
  return prisma.user.findUnique({ where: { email } });
}
