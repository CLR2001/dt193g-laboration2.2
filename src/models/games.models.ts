import type { FastifyInstance, FastifyRequest } from "fastify";
import { ObjectId, type Db } from "mongodb";
import { Game } from "../interfaces/game.interface.js";

const COLLECTION_NAME = "games";

function getDb(app: FastifyInstance): Db {
  const db = app.mongo.db;
  if (!db) {
    throw new Error("Database not available");
  }
  return db;
}

/* -------------------------------------------------------------------------- */
/*                                 getAllGames                                */
/* -------------------------------------------------------------------------- */
export async function getAllGames(app: FastifyInstance): Promise<Game[]> {
  const db = getDb(app);

  return db.collection<Game>(COLLECTION_NAME).find().toArray();
}

/* -------------------------------------------------------------------------- */
/*                                 getGameById                                */
/* -------------------------------------------------------------------------- */
export async function getGameById(
  app: FastifyInstance,
  id: string,
): Promise<Game | null> {
  const db = getDb(app);

  if (!ObjectId.isValid(id)) return null;

  return db
    .collection<Game>(COLLECTION_NAME)
    .findOne({ _id: new ObjectId(id) });
}

/* -------------------------------------------------------------------------- */
/*                               updateGameById                               */
/* -------------------------------------------------------------------------- */
export async function updateGameById(
  app: FastifyInstance,
  id: string,
  updates: Partial<Omit<Game, "_id">>,
): Promise<Game | null> {
  const db = getDb(app);

  if (!ObjectId.isValid(id)) return null;

  return db
    .collection<Game>(COLLECTION_NAME)
    .findOneAndUpdate(
      { _id: new ObjectId(id) },
      { $set: updates },
      { returnDocument: "after" },
    );
}
