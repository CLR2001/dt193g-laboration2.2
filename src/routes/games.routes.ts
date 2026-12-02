import { FastifyInstance } from "fastify";
import {
  createGameController,
  deleteGameByIdController,
  getGameByIdController,
  getGamesController,
  updateGameByIdController,
} from "../controllers/games.controller.js";
import { createGameSchema, updateGameSchema } from "./games.opts.js";

export async function gamesRoutes(app: FastifyInstance) {
  app.get("/", getGamesController);

  app.get("/:id", getGameByIdController);

  app.put("/:id", { schema: updateGameSchema }, updateGameByIdController);

  app.post("/", { schema: createGameSchema }, createGameController);

  app.delete("/:id", deleteGameByIdController);
}
