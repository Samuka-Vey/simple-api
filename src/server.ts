import Fastify from "fastify";
import cors from "@fastify/cors";
import { router } from "./routes";

const app = Fastify({ logger: true });

app.setErrorHandler((error, request, reply) => {
  const message = error instanceof Error ? error.message : "Unexpected error";
  reply.code(400).send({ message });
});

const start = async () => {
  await app.register(cors);
  await app.register(router);
  try {
    await app.listen({ port: 3333 });
  } catch (err) {
    process.exit(1);
  }
};

start();
