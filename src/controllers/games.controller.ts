import { FastifyReply, FastifyRequest } from "fastify";
import {
  createGame,
  deleteGame,
  getAllGames,
  getGameById,
  updateGameById,
} from "../models/games.models.js";
import { ApiResponse } from "../interfaces/api-response.interface.js";
import {
  CreateGameInput,
  Game,
  UpdateGameInput,
} from "../interfaces/game.interface.js";

/* -------------------------------------------------------------------------- */
/*                                 getAllGames                                */
/* -------------------------------------------------------------------------- */
export async function getGamesController(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  try {
    const games = await getAllGames(request.server);

    const successResponse: ApiResponse<Game[]> = {
      success: true,
      code: "OK",
      message: "Games fetched",
      data: games,
    };

    return reply.code(200).send(successResponse);
  } catch (error) {
    request.log.error(error);

    const errorResponse: ApiResponse<null> = {
      success: false,
      code: "DB_UNAVAILABLE",
      message: "Database not available",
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

    const successResponse: ApiResponse<Game> = {
      success: true,
      code: "OK",
      message: "Game fetched",
      data: game,
    };

    return reply.code(200).send(successResponse);
  } catch (error) {
    request.log.error(error);

    const errorResponse: ApiResponse<null> = {
      success: false,
      code: "DB_UNAVAILABLE",
      message: "Database not available",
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
    Body: UpdateGameInput;
  }>,
  reply: FastifyReply,
) {
  try {
    if (!request.body || Object.keys(request.body).length === 0) {
      return reply.code(400).send({
        success: false,
        code: "NO_VALID_FIELDS",
        message: "Provide at least one valid field to update",
      } satisfies ApiResponse<null>);
    }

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

    const successResponse: ApiResponse<Game> = {
      success: true,
      code: "OK",
      message: "Game updated",
      data: updatedGame,
    };

    return reply.code(200).send(successResponse);
  } catch (error) {
    request.log.error(error);

    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === 11000
    ) {
      const conflictResponse: ApiResponse<null> = {
        success: false,
        code: "DUPLICATE_GAME",
        message: "A game with this title already exists",
      };

      return reply.code(409).send(conflictResponse);
    }

    const errorResponse: ApiResponse<null> = {
      success: false,
      code: "DB_UNAVAILABLE",
      message: "Database not available",
    };

    return reply.code(503).send(errorResponse);
  }
}

/* -------------------------------------------------------------------------- */
/*                                 createGame                                 */
/* -------------------------------------------------------------------------- */

export async function createGameController(
  request: FastifyRequest<{
    Body: CreateGameInput;
  }>,
  reply: FastifyReply,
) {
  try {
    const input = request.body;
    const createdGame = await createGame(request.server, input);

    const successResponse: ApiResponse<Game> = {
      success: true,
      code: "CREATED",
      message: "Game created",
      data: createdGame,
    };

    return reply.code(201).send(successResponse);
  } catch (error) {
    request.log.error(error);

    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === 11000
    ) {
      const conflictResponse: ApiResponse<null> = {
        success: false,
        code: "DUPLICATE_GAME",
        message: "A game with this title already exists",
      };

      return reply.code(409).send(conflictResponse);
    }

    const errorResponse: ApiResponse<null> = {
      success: false,
      code: "DB_UNAVAILABLE",
      message: "Database not available",
    };

    return reply.code(503).send(errorResponse);
  }
}

/* -------------------------------------------------------------------------- */
/*                                 deleteGame                                 */
/* -------------------------------------------------------------------------- */
export async function deleteGameByIdController(
  request: FastifyRequest<{ Params: { id: string } }>,
  reply: FastifyReply,
) {
  try {
    const game = await deleteGame(request.server, request.params.id);

    if (!game) {
      const notFoundResponse: ApiResponse<null> = {
        success: false,
        code: "NOT_FOUND",
        message: "Game not found",
      };
      return reply.code(404).send(notFoundResponse);
    }

    const successResponse: ApiResponse<Game> = {
      success: true,
      code: "OK",
      message: "Game deleted",
      data: game,
    };

    return reply.code(200).send(successResponse);
  } catch (error) {
    request.log.error(error);

    const errorResponse: ApiResponse<null> = {
      success: false,
      code: "DB_UNAVAILABLE",
      message: "Database not available",
    };

    return reply.code(503).send(errorResponse);
  }
}
