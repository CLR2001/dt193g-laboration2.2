import pc from "picocolors";
import { buildApp } from "./app.js";

const app = await buildApp();
const port = Number(process.env.PORT ?? 5000);
const host = "0.0.0.0";
const isDev = process.env.NODE_ENV === "development";

const start = async () => {
  try {
    await app.listen({ port, host });

    console.log("\n-------------------------------------------");
    console.log(`  ● Server is running on port ${port}!`);
    if (isDev) {
      console.log(`  › ${pc.blue(pc.underline(`http://localhost:${port}/`))}`);
    }
    console.log("-------------------------------------------");
  } catch (error) {
    app.log.error(error);
    process.exit(1);
  }
};
start();
