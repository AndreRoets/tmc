import { prisma } from "../config/prisma.js";

export async function logAudit(action: string, entityId?: string) {
  await prisma.auditLog.create({
    data: { action, entityId }
  });
}
