// src/middleware/hasPermission.ts
export function hasPermission(requiredPermission: string) {
  return async function (req, reply) {
    const user = req.user;

    if (!user) {
      return reply.code(401).send({
        success: false,
        message: "Unauthorized",
      });
    }

    if (!user.permissions || !Array.isArray(user.permissions)) {
      return reply.code(403).send({
        success: false,
        message: "Forbidden: No permissions assigned",
      });
    }

    if (!user.permissions.includes(requiredPermission)) {
      return reply.code(403).send({
        success: false,
        message: `Forbidden: Missing permission '${requiredPermission}'`,
      });
    }

    return;
  };
}
