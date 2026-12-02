import type { FastifyInstance, FastifyRequest } from "fastify";
import { ObjectId, type Db } from "mongodb";
import {
  CreateGameInput,
  Game,
  UpdateGameInput,
} from "../interfaces/game.interface.js";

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
  updates: UpdateGameInput,
): Promise<Game | null> {
  const db = getDb(app);

  if (!ObjectId.isValid(id)) return null;

  return db
    .collection<Game>(COLLECTION_NAME)
    .findOneAndUpdate(
      { _id: new ObjectId(id) },
      { $set: { ...updates, updatedAt: new Date() } },
      { returnDocument: "after" },
    );
}

/* -------------------------------------------------------------------------- */
/*                                 createGame                                 */
/* -------------------------------------------------------------------------- */
export async function createGame(
  app: FastifyInstance,
  input: CreateGameInput,
): Promise<Game> {
  const db = getDb(app);
  const now = new Date();

  const document = { ...input, createdAt: now, updatedAt: now };

  const result = await db
    .collection<Omit<Game, "_id">>(COLLECTION_NAME)
    .insertOne(document);
  return {
    _id: result.insertedId,
    ...document,
  };
}

/* -------------------------------------------------------------------------- */
/*                                 deleteGame                                 */
/* -------------------------------------------------------------------------- */
export async function deleteGame(
  app: FastifyInstance,
  id: string,
): Promise<Game | null> {
  const db = getDb(app);

  if (!ObjectId.isValid(id)) return null;

  return db
    .collection<Game>(COLLECTION_NAME)
    .findOneAndDelete({ _id: new ObjectId(id) });
}
