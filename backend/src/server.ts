import Fastify from "fastify";
import app from "./app.js";

const server = Fastify({ logger: true });

const start = async () => {
  try {
    await server.register(app);

    await server.listen({ port: 5007, host: "0.0.0.0" });
    console.log("TMC backend running on port 5007");
  } catch (err) {
    server.log.error(err);
    process.exit(1);
  }
};

start();
