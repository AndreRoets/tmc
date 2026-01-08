import { registerSchema, loginSchema } from "./auth.schema.js";
import { createUser, findUserByEmail } from "./auth.service.js";
import { sendResponse } from "../../utils/response.js";
import bcrypt from "bcryptjs";
import { prisma } from "../../config/prisma.js";

export async function registerUser(req, reply) {
  const body = registerSchema.parse(req.body);
  const exists = await findUserByEmail(body.email);

  if (exists) {
    return sendResponse(reply, 400, false, null, "Email already exists");
  }

  await createUser(body);
  return sendResponse(reply, 201, true, null, "User registered");
}

export async function loginUser(req, reply) {
  const body = loginSchema.parse(req.body);
  const user = await findUserByEmail(body.email);

  if (!user) return reply.unauthorized("Invalid credentials");

  const valid = await bcrypt.compare(body.password, user.password);
  if (!valid) return reply.unauthorized("Invalid credentials");

  const token = await reply.jwtSign({ id: user.id });

  return sendResponse(reply, 200, true, { token }, "Login successful");
}

export async function getProfile(req, reply) {
  await req.jwtVerify();
  const user = await prisma.user.findUnique({ where: { id: req.user.id } });
  const { password, ...safeUser } = user;
return sendResponse(reply, 200, true, safeUser, "Profile loaded");

}
