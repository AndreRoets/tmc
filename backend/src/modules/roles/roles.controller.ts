// src/modules/roles/roles.controller.ts

import { roleService } from "./roles.service.js";

export const roleController = {

  async createRole(req, reply) {
    const result = await roleService.createRole(req.body);
    return reply.send(result);
  },

  async getRoles(req, reply) {
    const roles = await roleService.getRoles();
    return reply.send(roles);
  },

  async getRoleById(req, reply) {
    const role = await roleService.getRoleById(req.params.id);
    return reply.send(role);
  },

  async updateRole(req, reply) {
    const updated = await roleService.updateRole(req.params.id, req.body);
    return reply.send(updated);
  },

  async deleteRole(req, reply) {
    const deleted = await roleService.deleteRole(req.params.id);
    return reply.send(deleted);
  },

  // ? FIXED: MATCH SERVICE FUNCTION NAME
  async assignPermissions(req, reply) {
    const result = await roleService.assignPermission(
      req.params.id,
      req.body.permissionId
    );
    return reply.send(result);
  },

  async removePermission(req, reply) {
    const result = await roleService.removePermission(
      req.params.id,
      req.params.permissionId
    );
    return reply.send(result);
  },
};
