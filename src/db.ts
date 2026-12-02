import fastifyPlugin from "fastify-plugin";
import type { FastifyInstance } from "fastify";
import fastifyMongo from "@fastify/mongodb";

async function connectDB(fastify: FastifyInstance) {
  const url = process.env.MONGO_URI;
  if (!url) {
    throw new Error("MONGO_URI saknas i miljövariablerna");
  }

  await fastify.register(fastifyMongo, {
    url: url,
    forceClose: true,
  });

  if (!fastify.mongo.db) {
    throw new Error("MongoDB database instance is not available");
  }

  await fastify.mongo.db.collection("games").createIndexes([
    {
      key: { title: 1 },
      unique: true,
      collation: { locale: "sv", strength: 2 },
    },
  ]);
}

export default fastifyPlugin(connectDB);
