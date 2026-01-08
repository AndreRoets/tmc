import { logAudit } from "../utils/audit.js";

export async function audit(req, reply) {
  reply.addHook("onSend", async () => {
   await logAudit(`${req.method} ${req.url}`);

  });
}
