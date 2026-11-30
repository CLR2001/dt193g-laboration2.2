import { FastifyInstance } from "fastify";
import { getGamesController } from "../controllers/games.controller.js";

export async function gamesRoutes(app: FastifyInstance) {
  app.get("/", getGamesController);
}
