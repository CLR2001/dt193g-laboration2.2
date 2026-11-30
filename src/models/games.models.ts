import type { FastifyInstance } from "fastify";

export interface Game {
  _id?: unknown;
  title: string;
  platform: string;
}

export async function getAllGames(app: FastifyInstance): Promise<Game[]> {
  const db = app.mongo.db;
  if (!db) {
    throw new Error("Database not available");
  }

  return db.collection<Game>("games").find().toArray();
}
