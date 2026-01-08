// src/modules/roles/roles.service.ts

import { prisma } from "../../config/prisma.js";

export const roleService = {

  // CREATE ROLE
  async createRole(data) {
    return prisma.role.create({
      data
    });
  },

  // GET ALL ROLES (with permissions)
  async getRoles() {
    return prisma.role.findMany({
      include: {
        rolePermissions: {
          include: { permission: true },
        },
      },
    });
  },

  // GET A SINGLE ROLE
  async getRoleById(id) {
    return prisma.role.findUnique({
      where: { id },   // string ID
      include: {
        rolePermissions: {
          include: { permission: true },
        },
      },
    });
  },

  // UPDATE ROLE
  async updateRole(id, data) {
    return prisma.role.update({
      where: { id },
      data,
    });
  },

  // DELETE ROLE
  async deleteRole(id) {
    return prisma.role.delete({
      where: { id },
    });
  },

  // ASSIGN A PERMISSION TO A ROLE
  async assignPermission(roleId, permissionId) {
    return prisma.rolePermission.create({
      data: {
        roleId,        // string
        permissionId,  // string
      },
    });
  },

  // REMOVE A PERMISSION FROM A ROLE
  async removePermission(roleId, permissionId) {
    return prisma.rolePermission.deleteMany({
      where: {
        roleId,
        permissionId,
      },
    });
  },

  // ? RETURN ALL PERMISSIONS FOR A ROLE
  async getRolePermissions(roleId) {
    const permissions = await prisma.rolePermission.findMany({
      where: { roleId },
      include: { permission: true },
    });

    // return array of permission names
    return permissions.map((p) => p.permission.name);
  },
};
