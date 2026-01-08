import { prisma } from "../../config/prisma.js";
import { sendResponse } from "../../utils/response.js";

export async function createDocument(req, reply) {
  await req.jwtVerify();

  const doc = await prisma.document.create({
    data: {
      title: req.body.title,
      content: req.body.content,
      userId: req.user.id
    }
  });

  sendResponse(reply, 201, true, doc, "Document created");
}

export async function listDocuments(req, reply) {
  await req.jwtVerify();

  const docs = await prisma.document.findMany({
    where: { userId: req.user.id }
  });

  sendResponse(reply, 200, true, docs, "Documents loaded");
}
