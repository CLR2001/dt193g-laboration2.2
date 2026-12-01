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
}
