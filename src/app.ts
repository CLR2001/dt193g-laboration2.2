import Fastify, { type FastifyInstance } from "fastify";
import cors from "@fastify/cors";
import connectDB from "./db.js";
import { gamesRoutes } from "./routes/games.routes.js";

export const buildApp = async (): Promise<FastifyInstance> => {
  const app = Fastify({
    logger: true,
  });

  await app.register(cors, {
    origin: true,
  });

  app.get("/ping", async (request, reply) => {
    return "pong\n";
  });

  app.route({
    method: ["GET", "HEAD"],
    url: "/health",
    handler: async () => {
      return { status: "ok" };
    },
  });

  await app.register(connectDB);
  await app.register(gamesRoutes, { prefix: "/games" });

  return app;
};
