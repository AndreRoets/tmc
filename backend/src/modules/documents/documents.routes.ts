import {
  createDocument,
  listDocuments
} from "./documents.controller.js";

export default async function documentRoutes(server) {
  server.post("/", { preHandler: [server.authenticate] }, createDocument);
  server.get("/", { preHandler: [server.authenticate] }, listDocuments);
}
