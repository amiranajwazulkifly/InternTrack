import app from "./app.js";
import env from "./config/env.js";

import pool, { testDatabaseConnection } from "./config/db.js";

const startServer = async () => {
  try {
    const database = await testDatabaseConnection();

    console.log("Database connection successful:", database);

    const server = app.listen(env.port, () => {
      console.log(`InternTrack API running at http://localhost:${env.port}`);
    });

    let shuttingDown = false;

    const shutdown = (signal) => {
      if (shuttingDown) {
        return;
      }

      shuttingDown = true;
      console.log(`Received ${signal}. Shutting down InternTrack...`);

      server.close(async () => {
        try {
          await pool.end();
          console.log("Database pool closed");
          process.exit(0);
        } catch (poolError) {
          console.error("Error while closing PostgreSQL pool:", poolError);
          process.exit(1);
        }
      });
    };

    process.once("SIGINT", () => shutdown("SIGINT"));

    process.once("SIGTERM", () => shutdown("SIGTERM"));
  } catch (error) {
    console.error("Failed to start server:", error);

    process.exit(1);
  }
};

startServer();
