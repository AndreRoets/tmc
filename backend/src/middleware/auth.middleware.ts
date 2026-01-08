export const requireAuth = async (req, reply) => {
  try {
    await req.jwtVerify();
  } catch {
    return reply.unauthorized("Invalid or expired token");
  }
};
