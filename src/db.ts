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
}

export default fastifyPlugin(connectDB);
