import dotenv from "dotenv";

dotenv.config();

const requiredVariables = ["DATABASE_URL", "JWT_SECRET"];

for (const variable of requiredVariables) {
  if (!process.env[variable]) {
    throw new Error(`Missing required environment variable: ${variable}`);
  }
}

const parsedPort = Number(process.env.PORT ?? 5002);

if (!Number.isInteger(parsedPort) || parsedPort <= 0) {
  throw new Error("PORT must be a positive integer");
}

const env = {
  port: parsedPort || 5002,

  frontendUrl: process.env.FRONTEND_URL || "http://localhost:5174",

  databaseUrl: process.env.DATABASE_URL?.trim(),

  jwtSecret: process.env.JWT_SECRET?.trim(),

  jwtExpiresIn: process.env.JWT_EXPIRES_IN || "1d",
};

export default env;
