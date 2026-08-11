import pg from "pg";
import env from "./env.js";

const { Pool } = pg;

const pool = new Pool({
  //this is the connection pool for PostgreSQL database
  connectionString: env.databaseUrl,
});

pool.on("connect", () => {
  console.log("Connected to PostgreSQL database");
});

pool.on("error", (error) => {
  console.error("Unexpected PostgreSQL error:", error);
});

export const testDatabaseConnection = async () => {
  const result = await pool.query(`
    SELECT
      current_database() AS database_name,
      NOW() AS connected_at
  `);

  return result.rows[0];
};

export default pool;
