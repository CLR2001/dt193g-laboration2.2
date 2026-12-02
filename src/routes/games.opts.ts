import { FastifySchema } from "fastify";

const updateGameParams = {
  type: "object",
  required: ["id"],
  properties: {
    id: { type: "string", pattern: "^[0-9a-fA-F]{24}$" },
  },
};

const updateGameBody = {
  type: "object",
  additionalProperties: false,
  minProperties: 1,
  properties: {
    title: { type: "string", minLength: 1 },
    developer: { type: "string", minLength: 1 },
    release_year: { type: "integer" },
    available_pc: { type: "boolean" },
    available_xbox: { type: "boolean" },
    available_ps: { type: "boolean" },
    available_nintendo: { type: "boolean" },
  },
};

export const updateGameSchema = {
  params: updateGameParams,
  body: updateGameBody,
} satisfies FastifySchema;

const createGameBody = {
  type: "object",
  additionalProperties: false,
  required: [
    "title",
    "developer",
    "release_year",
    "available_pc",
    "available_xbox",
    "available_ps",
    "available_nintendo",
  ],
  properties: {
    title: { type: "string", minLength: 1 },
    developer: { type: "string", minLength: 1 },
    release_year: { type: "integer" },
    available_pc: { type: "boolean" },
    available_xbox: { type: "boolean" },
    available_ps: { type: "boolean" },
    available_nintendo: { type: "boolean" },
  },
};

export const createGameSchema = {
  body: createGameBody,
} satisfies FastifySchema;
