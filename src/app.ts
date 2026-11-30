import Fastify, { type FastifyInstance } from "fastify";
import { gamesRoutes } from "./routes/games.routes.js";

export const buildApp = (): FastifyInstance => {
  const app = Fastify({
    logger: true,
  });

  app.get("/ping", async (request, reply) => {
    return "pong\n";
  });

  app.register(gamesRoutes, { prefix: "/games" });
  return app;
};
