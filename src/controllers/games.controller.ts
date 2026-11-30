import { FastifyReply, FastifyRequest } from "fastify";
import { getAllGames } from "../models/games.models.js";
import { ApiResponse } from "../interfaces/api-response.interface.js";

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
