import { z } from "zod";

// ---- ZOD SCHEMAS ----
export const CreateRoleSchema = z.object({
  name: z.string().min(2),
  description: z.string().optional(),
});

export const UpdateRoleSchema = z.object({
  name: z.string().min(2).optional(),
  description: z.string().optional(),
});

export const AssignPermissionsSchema = z.object({
  permissionIds: z.array(z.string()).nonempty(),
});

// ---- FASTIFY JSON SCHEMAS ----
export const CreateRoleJson = {
  body: {
    type: "object",
    properties: {
      name: { type: "string" },
      description: { type: "string" },
    },
    required: ["name"],
  },
};

export const UpdateRoleJson = {
  body: {
    type: "object",
    properties: {
      name: { type: "string" },
      description: { type: "string" },
    },
  },
};

export const AssignPermissionsJson = {
  body: {
    type: "object",
    properties: {
      permissionIds: {
        type: "array",
        items: { type: "string" },
      },
    },
    required: ["permissionIds"],
  },
};
