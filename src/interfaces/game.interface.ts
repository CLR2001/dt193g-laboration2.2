import { ObjectId } from "@fastify/mongodb";

export interface Game {
  _id?: ObjectId;
  title: string;
  developer: string;
  release_year: number;
  available_pc: boolean;
  available_xbox: boolean;
  available_ps: boolean;
  available_nintendo: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export type UpdateGameInput = Partial<
  Omit<Game, "_id" | "createdAt" | "updatedAt">
>;

export type CreateGameInput = Omit<Game, "_id" | "createdAt" | "updatedAt">;
