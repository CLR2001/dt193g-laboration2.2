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
    methods: ["GET", "HEAD", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  });

  app.route({
    method: ["GET", "HEAD"],
    url: "/",
    handler: async () => {
      return {
        ok: true,
        message: "API is running",
      };
    },
  });

  app.route({
    method: ["GET", "HEAD"],
    url: "/health",
    handler: async () => {
      return { status: "ok" };
    },
  });

  app.get("/ping", async (request, reply) => {
    return "pong\n";
  });

  await app.register(connectDB);
  await app.register(gamesRoutes, { prefix: "/games" });

  return app;
};
