import bcrypt from "bcrypt";
import pool from "../config/db.js";

export const registerStudent = async (data) => {
  const { name, email, password, student_no, programme, faculty } = data;

  const existingUser = await pool.query(
    "SELECT id FROM users WHERE LOWER(email) = LOWER($1)",
    [email],
  );

  if (existingUser.rows.length > 0) {
    const error = new Error("Email is already registered");
    error.statusCode = 409;
    throw error;
  }

  const existingStudent = await pool.query(
    "SELECT id FROM students WHERE student_no = $1",
    [student_no],
  );

  if (existingStudent.rows.length > 0) {
    const error = new Error("Student number is already registered");
    error.statusCode = 409;
    throw error;
  }

  const hashedPassword = await bcrypt.hash(password, 12);

  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const userResult = await client.query(
      `
        INSERT INTO users (
          name,
          email,
          password,
          role
        )
        VALUES ($1, $2, $3, 'student')
        RETURNING id, name, email, role, status
      `,
      [name, email.toLowerCase(), hashedPassword],
    );

    const user = userResult.rows[0];

    const studentResult = await client.query(
      `
        INSERT INTO students (
          user_id,
          student_no,
          programme,
          faculty
        )
        VALUES ($1, $2, $3, $4)
        RETURNING *
      `,
      [user.id, student_no, programme, faculty],
    );

    await client.query("COMMIT");

    return {
      user,
      student: studentResult.rows[0],
    };
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
};

export const loginUser = async (email, password) => {
  const result = await pool.query(
    `
      SELECT
        id,
        name,
        email,
        password,
        role,
        status
      FROM users
      WHERE LOWER(email) = LOWER($1)
    `,
    [email],
  );

  if (result.rows.length === 0) {
    const error = new Error("Invalid email or password");
    error.statusCode = 401;
    throw error;
  }

  const user = result.rows[0];

  if (user.status !== "active") {
    const error = new Error("Account is inactive");
    error.statusCode = 403;
    throw error;
  }

  if (user.role === "company") {
    const companyResult = await pool.query(
      "SELECT status FROM companies WHERE user_id = $1",
      [user.id],
    );

    if (
      companyResult.rows.length === 0 ||
      companyResult.rows[0].status !== "approved"
    ) {
      const error = new Error(
        "Company account is awaiting administrator approval",
      );
      error.statusCode = 403;
      throw error;
    }
  }

  const passwordMatches = await bcrypt.compare(password, user.password);

  if (!passwordMatches) {
    const error = new Error("Invalid email or password");
    error.statusCode = 401;
    throw error;
  }

  delete user.password;

  return user;
};

export const registerCompany = async (data) => {
  const { name, email, password, company_name, industry } = data;

  const existingUser = await pool.query(
    "SELECT id FROM users WHERE LOWER(email) = LOWER($1)",
    [email],
  );

  if (existingUser.rows.length > 0) {
    const error = new Error("Email is already registered");
    error.statusCode = 409;
    throw error;
  }

  const hashedPassword = await bcrypt.hash(password, 12);

  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const userResult = await client.query(
      `
        INSERT INTO users (
          name,
          email,
          password,
          role,
          status
        )
        VALUES ($1, $2, $3, 'company', 'inactive')
        RETURNING id, name, email, role, status
      `,
      [name, email.toLowerCase(), hashedPassword],
    );

    const user = userResult.rows[0];

    const companyResult = await client.query(
      `
        INSERT INTO companies (
          user_id,
          company_name,
          industry
        )
        VALUES ($1, $2, $3)
        RETURNING *
      `,
      [user.id, company_name, industry || null],
    );

    await client.query("COMMIT");

    return {
      user,
      company: companyResult.rows[0],
    };
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
};

export const registerCoordinator = async (data) => {
  const { name, email, password, staff_no, department } = data;

  const existingUser = await pool.query(
    `
      SELECT id
      FROM users
      WHERE LOWER(email) = LOWER($1)
    `,
    [email],
  );

  if (existingUser.rows.length > 0) {
    const error = new Error("Email is already registered");

    error.statusCode = 409;
    throw error;
  }

  const hashedPassword = await bcrypt.hash(password, 12);

  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const userResult = await client.query(
      `
        INSERT INTO users (
          name,
          email,
          password,
          role
        )
        VALUES (
          $1,
          $2,
          $3,
          'coordinator'
        )
        RETURNING
          id,
          name,
          email,
          role,
          status
      `,
      [name, email.toLowerCase(), hashedPassword],
    );

    const user = userResult.rows[0];

    const coordinatorResult = await client.query(
      `
          INSERT INTO coordinators (
            user_id,
            staff_no,
            department
          )
          VALUES ($1, $2, $3)
          RETURNING *
        `,
      [user.id, staff_no, department],
    );

    await client.query("COMMIT");

    return {
      user,
      coordinator: coordinatorResult.rows[0],
    };
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
};
