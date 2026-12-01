import { FastifyInstance } from "fastify";
import {
  getGameByIdController,
  getGamesController,
  updateGameByIdController,
} from "../controllers/games.controller.js";
import { updateGameSchema } from "./games.opts.js";

export async function gamesRoutes(app: FastifyInstance) {
  app.get("/", getGamesController);

  app.get("/:id", getGameByIdController);

  app.put("/:id", { schema: updateGameSchema }, updateGameByIdController);
}
