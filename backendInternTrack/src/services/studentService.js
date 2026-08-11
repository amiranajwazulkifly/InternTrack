import pool from "../config/db.js";

export const getStudentProfile = async (userId) => {
  const result = await pool.query(
    `
      SELECT
        s.id,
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
        u.created_at
      FROM students s
      JOIN users u
        ON s.user_id = u.id
      WHERE s.user_id = $1
    `,
    [userId],
  );

  if (result.rows.length === 0) {
    const error = new Error("Student profile not found");
    error.statusCode = 404;
    throw error;
  }

  return result.rows[0];
};

export const updateStudentProfile = async (userId, data) => {
  const { name, programme, faculty, phone, skills, resume_url } = data;

  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const userResult = await client.query(
      `
        UPDATE users
        SET
          name = $1,
          updated_at = CURRENT_TIMESTAMP
        WHERE id = $2
        RETURNING id, name, email, role, status
      `,
      [name, userId],
    );

    if (userResult.rows.length === 0) {
      const error = new Error("User not found");
      error.statusCode = 404;
      throw error;
    }

    const studentResult = await client.query(
      `
        UPDATE students
        SET
          programme = $1,
          faculty = $2,
          phone = $3,
          skills = $4,
          resume_url = $5,
          updated_at = CURRENT_TIMESTAMP
        WHERE user_id = $6
        RETURNING *
      `,
      [
        programme,
        faculty,
        phone || null,
        skills || null,
        resume_url || null,
        userId,
      ],
    );

    if (studentResult.rows.length === 0) {
      const error = new Error("Student profile not found");

      error.statusCode = 404;
      throw error;
    }

    await client.query("COMMIT");

    return {
      user: userResult.rows[0],
      student: studentResult.rows[0],
    };
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
};
