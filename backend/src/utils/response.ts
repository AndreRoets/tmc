export function sendResponse(reply, status, success, data, message) {
  reply.code(status).send({ success, message, data });
}
