import {
  FastifyInstance,
  FastifyPluginOptions,
  FastifyRequest,
  FastifyReply,
} from "fastify";

import { CreateCustomerController } from "./controllers/create-customer-controller";
import { ListCustomerController } from "./controllers/list-customer-controller";
import { DeleteCustomerController } from "./controllers/delete-customer-controller";
import { UpdateCustomerController } from "./controllers/update-customer-controller";

export async function router(
  fastify: FastifyInstance,
  options: FastifyPluginOptions,
) {
  fastify.get("/test", async (req: FastifyRequest, res: FastifyReply) => {
    return { message: "Hello World!" };
  });

  fastify.post("/customer", async (req: FastifyRequest, res: FastifyReply) => {
    return new CreateCustomerController().handle(req, res);
  });

  fastify.get("/customers", async (req: FastifyRequest, res: FastifyReply) => {
    return new ListCustomerController().handle(req, res);
  });

  fastify.delete(
    "/customer",
    async (req: FastifyRequest, res: FastifyReply) => {
      return new DeleteCustomerController().handle(req, res);
    },
  );
  fastify.put("/customer", async (req: FastifyRequest, res: FastifyReply) => {
    return new UpdateCustomerController().handle(req, res);
  });
}
