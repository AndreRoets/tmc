// src/app.ts

import fastifyCors from "@fastify/cors";
import fastifySensible from "@fastify/sensible";
import fastifyJwt from "@fastify/jwt";

import authRoutes from "./modules/auth/auth.routes.js";
import roleRoutes from "./modules/roles/roles.routes.js";

import { prisma } from "./config/prisma.js";
import { roleService } from "./modules/roles/roles.service.js";

export default async function app(server, opts) {
  // Enable CORS
  server.register(fastifyCors, { origin: "*" });
  server.register(fastifySensible);

  // JWT plugin
  server.register(fastifyJwt, {
    secret: process.env.JWT_SECRET || "supersecret",
  });

  // JWT auth decorator
  server.decorate("authenticate", async (req, reply) => {
    try {
      const token = req.headers.authorization?.replace("Bearer ", "");
      if (!token) {
        return reply.unauthorized("No token provided");
      }

      const decoded = server.jwt.verify(token);

      const user = await prisma.user.findUnique({
        where: { id: decoded.id },
      });

      if (!user) {
        return reply.unauthorized("User not found");
      }

      // Load permissions
      const permissions = await roleService.getRolePermissions(user.roleId);

      req.user = { ...user, permissions };

    } catch (err) {
      return reply.unauthorized("Invalid token");
    }
  });

  // Register routes
  server.register(authRoutes, { prefix: "/auth" });
  server.register(roleRoutes, { prefix: "/api" });

  // ? THIS WAS THE MISSING LINE
  return;
}
