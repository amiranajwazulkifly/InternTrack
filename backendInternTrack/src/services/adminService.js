import pool from "../config/db.js";

export const getAllUsers = async (filters = {}) => {
  const { search, role, status } = filters;

  const conditions = [];
  const values = [];

  let index = 1;

  if (search) {
    conditions.push(`
      (
        LOWER(name) LIKE LOWER($${index})
        OR
        LOWER(email) LIKE LOWER($${index})
      )
    `);

    values.push(`%${search}%`);
    index++;
  }

  if (role) {
    conditions.push(`role = $${index}`);
    values.push(role);
    index++;
  }

  if (status) {
    conditions.push(`status = $${index}`);
    values.push(status);
    index++;
  }

  const whereClause =
    conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";

  const result = await pool.query(
    `
      SELECT
        id,
        name,
        email,
        role,
        status,
        created_at,
        updated_at
      FROM users

      ${whereClause}

      ORDER BY created_at DESC
    `,
    values,
  );

  return result.rows;
};

export const getUserById = async (id) => {
  const result = await pool.query(
    `
      SELECT
        id,
        name,
        email,
        role,
        status,
        created_at,
        updated_at
      FROM users
      WHERE id = $1
    `,
    [id],
  );

  if (result.rows.length === 0) {
    const error = new Error("User not found");

    error.statusCode = 404;
    throw error;
  }

  return result.rows[0];
};

export const updateUserStatus = async (adminUserId, userId, status) => {
  if (Number(adminUserId) === Number(userId)) {
    const error = new Error(
      "You cannot change the status of your own admin account",
    );

    error.statusCode = 400;
    throw error;
  }

  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const result = await client.query(
      `
        UPDATE users
        SET
          status = $1,
          updated_at = CURRENT_TIMESTAMP
        WHERE id = $2
        RETURNING
          id,
          name,
          email,
          role,
          status,
          updated_at
      `,
      [status, userId],
    );

    if (result.rows.length === 0) {
      const error = new Error("User not found");

      error.statusCode = 404;
      throw error;
    }

    const user = result.rows[0];

    if (user.role === "company" && status === "active") {
      await client.query(
        `
          UPDATE companies
          SET
            status = 'approved',
            updated_at = CURRENT_TIMESTAMP
          WHERE user_id = $1
        `,
        [userId],
      );
    }

    await client.query("COMMIT");

    return user;
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
};

export const getAllStudents = async () => {
  const result = await pool.query(
    `
      SELECT
        s.id AS student_id,
        s.student_no,
        s.programme,
        s.faculty,
        s.phone,
        s.skills,

        u.id AS user_id,
        u.name,
        u.email,
        u.status,
        u.created_at

      FROM students s

      JOIN users u
        ON s.user_id = u.id

      ORDER BY u.created_at DESC
    `,
  );

  return result.rows;
};

export const getAllCompanies = async () => {
  const result = await pool.query(
    `
      SELECT
        c.id AS company_id,
        c.company_name,
        c.industry,
        c.description,
        c.address,
        c.website,
        c.phone,

        u.id AS user_id,
        u.name,
        u.email,
        u.status,
        u.created_at

      FROM companies c

      JOIN users u
        ON c.user_id = u.id

      ORDER BY u.created_at DESC
    `,
  );

  return result.rows;
};

export const getAllCoordinators = async () => {
  const result = await pool.query(
    `
      SELECT
        co.id AS coordinator_id,
        co.staff_no,
        co.department,

        u.id AS user_id,
        u.name,
        u.email,
        u.status,
        u.created_at

      FROM coordinators co

      JOIN users u
        ON co.user_id = u.id

      ORDER BY u.created_at DESC
    `,
  );

  return result.rows;
};

export const getAdminStats = async () => {
  const result = await pool.query(
    `
      SELECT

        (
          SELECT COUNT(*)
          FROM students
        ) AS total_students,

        (
          SELECT COUNT(*)
          FROM companies
        ) AS total_companies,

        (
          SELECT COUNT(*)
          FROM coordinators
        ) AS total_coordinators,

        (
          SELECT COUNT(*)
          FROM internship_positions
        ) AS total_internships,

        (
          SELECT COUNT(*)
          FROM internship_positions
          WHERE status = 'open'
        ) AS open_internships,

        (
          SELECT COUNT(*)
          FROM applications
        ) AS total_applications,

        (
          SELECT COUNT(*)
          FROM applications
          WHERE status = 'accepted'
        ) AS accepted_applications,

        (
          SELECT COUNT(*)
          FROM placements
        ) AS total_placements
    `,
  );

  return result.rows[0];
};
