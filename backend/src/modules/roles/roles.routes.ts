import { roleController } from "./roles.controller.js";

import {
  CreateRoleJson,
  UpdateRoleJson,
  AssignPermissionsJson,
} from "./roles.schema.js";

import { hasPermission } from "../../middleware/hasPermission.js";

export default async function roleRoutes(fastify) {
  fastify.post(
    "/roles",
    {
      schema: CreateRoleJson,
      preHandler: [fastify.authenticate, hasPermission("roles.create")],
    },
    roleController.createRole
  );

  fastify.get(
    "/roles",
    {
      preHandler: [fastify.authenticate, hasPermission("roles.read")],
    },
    roleController.getRoles
  );

  fastify.get(
    "/roles/:id",
    {
      preHandler: [fastify.authenticate, hasPermission("roles.read")],
    },
    roleController.getRoleById
  );

  fastify.put(
    "/roles/:id",
    {
      schema: UpdateRoleJson,
      preHandler: [fastify.authenticate, hasPermission("roles.update")],
    },
    roleController.updateRole
  );

  fastify.delete(
    "/roles/:id",
    {
      preHandler: [fastify.authenticate, hasPermission("roles.delete")],
    },
    roleController.deleteRole
  );

  fastify.post(
    "/roles/:id/permissions",
    {
      schema: AssignPermissionsJson,
      preHandler: [
        fastify.authenticate,
        hasPermission("roles.assignPermissions"),
      ],
    },
    roleController.assignPermissions
  );

  fastify.delete(
    "/roles/:id/permissions/:permissionId",
    {
      preHandler: [
        fastify.authenticate,
        hasPermission("roles.assignPermissions"),
      ],
    },
    roleController.removePermission
  );
}
