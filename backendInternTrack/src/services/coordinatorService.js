import pool from "../config/db.js";
import AppError from "../utils/AppError.js";

const STUDENT_COLUMNS = `
  s.id AS student_id,
  s.student_no,
  s.programme,
  s.faculty,
  s.phone,
  s.skills,
  s.resume_url,
  u.id AS user_id,
  u.name,
  u.email,
  u.status,
  u.created_at,
  u.updated_at
`;

export const getCoordinatorStudents = async ({ search, status } = {}) => {
  const conditions = [];
  const values = [];

  if (search) {
    values.push(`%${search}%`);
    conditions.push(`(
      u.name ILIKE $${values.length}
      OR u.email ILIKE $${values.length}
      OR s.student_no ILIKE $${values.length}
      OR s.programme ILIKE $${values.length}
      OR s.faculty ILIKE $${values.length}
    )`);
  }

  if (status) {
    values.push(status);
    conditions.push(`u.status = $${values.length}`);
  }

  const whereClause = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
  const result = await pool.query(
    `SELECT ${STUDENT_COLUMNS}
     FROM students s
     JOIN users u ON u.id = s.user_id
     ${whereClause}
     ORDER BY u.name ASC, s.id ASC`,
    values,
  );

  return result.rows;
};

export const getCoordinatorStudentById = async (studentId, client = pool) => {
  const result = await client.query(
    `SELECT ${STUDENT_COLUMNS}
     FROM students s
     JOIN users u ON u.id = s.user_id
     WHERE s.id = $1`,
    [studentId],
  );

  if (result.rows.length === 0) {
    throw new AppError("Student not found", 404);
  }

  return result.rows[0];
};

export const updateCoordinatorStudent = async (studentId, data) => {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");
    const current = await client.query(
      "SELECT user_id FROM students WHERE id = $1 FOR UPDATE",
      [studentId],
    );

    if (current.rows.length === 0) {
      throw new AppError("Student not found", 404);
    }

    if (data.name !== undefined) {
      await client.query(
        "UPDATE users SET name = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2",
        [data.name, current.rows[0].user_id],
      );
    }

    const studentFieldMap = {
      student_no: "student_no",
      programme: "programme",
      faculty: "faculty",
      phone: "phone",
      skills: "skills",
      resume_url: "resume_url",
    };
    const assignments = [];
    const values = [];

    for (const [field, column] of Object.entries(studentFieldMap)) {
      if (data[field] !== undefined) {
        values.push(["phone", "skills", "resume_url"].includes(field) && data[field] === "" ? null : data[field]);
        assignments.push(`${column} = $${values.length}`);
      }
    }

    if (assignments.length) {
      values.push(studentId);
      await client.query(
        `UPDATE students
         SET ${assignments.join(", ")}, updated_at = CURRENT_TIMESTAMP
         WHERE id = $${values.length}`,
        values,
      );
    }

    const updated = await getCoordinatorStudentById(studentId, client);
    await client.query("COMMIT");
    return updated;
  } catch (error) {
    await client.query("ROLLBACK");
    if (error?.code === "23505") {
      throw new AppError("That student number is already registered", 409);
    }
    throw error;
  } finally {
    client.release();
  }
};

export const getCoordinatorCompanies = async ({ search, status } = {}) => {
  const conditions = [];
  const values = [];

  if (search) {
    values.push(`%${search}%`);
    conditions.push(`(
      c.company_name ILIKE $${values.length}
      OR u.email ILIKE $${values.length}
      OR u.name ILIKE $${values.length}
      OR c.address ILIKE $${values.length}
      OR c.industry ILIKE $${values.length}
    )`);
  }

  if (status) {
    values.push(status);
    conditions.push(`c.status = $${values.length}`);
  }

  const whereClause = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
  const result = await pool.query(
    `SELECT
       c.id AS company_id,
       c.company_name,
       c.industry,
       c.description,
       c.address,
       c.website,
       c.phone,
       c.status AS company_status,
       u.id AS user_id,
       u.name AS contact_name,
       u.email,
       u.status AS account_status,
       u.created_at
     FROM companies c
     JOIN users u ON u.id = c.user_id
     ${whereClause}
     ORDER BY c.company_name ASC, c.id ASC`,
    values,
  );

  return result.rows;
};
