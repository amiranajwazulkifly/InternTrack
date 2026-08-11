import asyncHandler from "../utils/asyncHandler.js";
import AppError from "../utils/AppError.js";
import { verifyToken } from "../utils/jwt.js";
import pool from "../config/db.js";

export const authenticate = asyncHandler(async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    throw new AppError("Authentication required", 401);
  }

  const token = authHeader.slice(7).trim();

  if (!token) {
    throw new AppError("Authentication required", 401);
  }

  let decoded;

  try {
    decoded = verifyToken(token);
  } catch (error) {
    if (error?.name === "TokenExpiredError") {
      throw new AppError("Invalid or expired token", 401);
    }

    throw new AppError("Invalid or expired token", 401);
  }

  const result = await pool.query(
    `
      SELECT
        id,
        name,
        email,
        role,
        status
      FROM users
      WHERE id = $1
    `,
    [decoded.id],
  );

  if (result.rows.length === 0) {
    throw new AppError("Invalid or expired token", 401);
  }

  const user = result.rows[0];

  if (user.status !== "active") {
    throw new AppError("Account is inactive", 403);
  }

  req.user = user;

  next();
});
