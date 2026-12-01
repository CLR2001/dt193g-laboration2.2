import { FastifyReply, FastifyRequest } from "fastify";
import {
  getAllGames,
  getGameById,
  updateGameById,
} from "../models/games.models.js";
import { ApiResponse } from "../interfaces/api-response.interface.js";
import { Game } from "../interfaces/game.interface.js";

/* -------------------------------------------------------------------------- */
/*                                 getAllGames                                */
/* -------------------------------------------------------------------------- */
export async function getGamesController(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  try {
    const games = await getAllGames(request.server);

    const successResponse: ApiResponse<typeof games> = {
      success: true,
      code: "OK",
      message: "Games fetched",
      data: games,
    };

    return reply.code(200).send(successResponse);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Database not available";

    const errorResponse: ApiResponse<null> = {
      success: false,
      code: "DB_UNAVAILABLE",
      message,
    };
    return reply.code(503).send(errorResponse);
  }
}

/* -------------------------------------------------------------------------- */
/*                                 getGameById                                */
/* -------------------------------------------------------------------------- */
export async function getGameByIdController(
  request: FastifyRequest<{ Params: { id: string } }>,
  reply: FastifyReply,
) {
  try {
    const game = await getGameById(request.server, request.params.id);

    if (!game) {
      const notFoundResponse: ApiResponse<null> = {
        success: false,
        code: "NOT_FOUND",
        message: "Game not found",
      };
      return reply.code(404).send(notFoundResponse);
    }

    const successResponse: ApiResponse<typeof game> = {
      success: true,
      code: "OK",
      message: "Games fetched",
      data: game,
    };

    return reply.code(200).send(successResponse);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Database not available";

    const errorResponse: ApiResponse<null> = {
      success: false,
      code: "DB_UNAVAILABLE",
      message,
    };
    return reply.code(503).send(errorResponse);
  }
}

/* -------------------------------------------------------------------------- */
/*                               updateGameById                               */
/* -------------------------------------------------------------------------- */
export async function updateGameByIdController(
  request: FastifyRequest<{
    Params: { id: string };
    Body: Partial<Omit<Game, "_id">>;
  }>,
  reply: FastifyReply,
) {
  try {
    const { id } = request.params;
    const updates = request.body;
    const updatedGame = await updateGameById(request.server, id, updates);

    if (!updatedGame) {
      const notFoundResponse: ApiResponse<null> = {
        success: false,
        code: "NOT_FOUND",
        message: "Game not found",
      };
      return reply.code(404).send(notFoundResponse);
    }

    const successResponse: ApiResponse<typeof updatedGame> = {
      success: true,
      code: "OK",
      message: "Game updated",
      data: updatedGame,
    };

    return reply.code(200).send(successResponse);
  } catch (error) {
    request.log.error(error);

    const message =
      error instanceof Error ? error.message : "Database not available";

    const errorResponse: ApiResponse<null> = {
      success: false,
      code: "DB_UNAVAILABLE",
      message,
    };

    return reply.code(503).send(errorResponse);
  }
}
