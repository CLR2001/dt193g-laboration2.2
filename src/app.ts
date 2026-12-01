import Fastify, { type FastifyInstance } from "fastify";
import connectDB from "./db.js";
import { gamesRoutes } from "./routes/games.routes.js";

export const buildApp = async (): Promise<FastifyInstance> => {
  const app = Fastify({
    logger: true,
  });

  app.get("/ping", async (request, reply) => {
    return "pong\n";
  });

  await app.register(connectDB);

  app.register(gamesRoutes, { prefix: "/games" });
  return app;
};
