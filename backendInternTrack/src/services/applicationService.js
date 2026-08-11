import pool from "../config/db.js";

const getStudentByUserId = async (userId) => {
  const result = await pool.query(
    `
      SELECT id
      FROM students
      WHERE user_id = $1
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

export const createApplication = async (userId, data) => {
  const student = await getStudentByUserId(userId);

  const { internship_position_id, cover_letter } = data;

  const internshipResult = await pool.query(
    `
      SELECT
        id,
        status,
        application_deadline
      FROM internship_positions
      WHERE id = $1
    `,
    [internship_position_id],
  );

  if (internshipResult.rows.length === 0) {
    const error = new Error("Internship not found");

    error.statusCode = 404;
    throw error;
  }

  const internship = internshipResult.rows[0];

  if (internship.status !== "open") {
    const error = new Error("Applications are not open for this internship");

    error.statusCode = 400;
    throw error;
  }

  if (
    internship.application_deadline &&
    new Date(internship.application_deadline) < new Date()
  ) {
    const error = new Error("The application deadline has passed");

    error.statusCode = 400;
    throw error;
  }

  const duplicateResult = await pool.query(
    `
      SELECT id
      FROM applications
      WHERE student_id = $1
        AND internship_position_id = $2
    `,
    [student.id, internship_position_id],
  );

  if (duplicateResult.rows.length > 0) {
    const error = new Error("You have already applied for this internship");

    error.statusCode = 409;
    throw error;
  }

  const result = await pool.query(
    `
      INSERT INTO applications (
        student_id,
        internship_position_id,
        cover_letter,
        status
      )
      VALUES ($1, $2, $3, 'submitted')
      RETURNING *
    `,
    [student.id, internship_position_id, cover_letter || null],
  );

  return result.rows[0];
};

export const getMyApplications = async (userId) => {
  const student = await getStudentByUserId(userId);

  const result = await pool.query(
    `
      SELECT
        a.id,
        a.status,
        a.cover_letter,
        a.applied_at,
        a.reviewed_at,

        ip.id AS internship_position_id,
        ip.title,
        ip.location,
        ip.allowance,

        c.id AS company_id,
        c.company_name

      FROM applications a

      JOIN internship_positions ip
        ON a.internship_position_id = ip.id

      JOIN companies c
        ON ip.company_id = c.id

      WHERE a.student_id = $1

      ORDER BY a.applied_at DESC
    `,
    [student.id],
  );

  return result.rows;
};

const getCompanyByUserId = async (userId) => {
  const result = await pool.query(
    `
      SELECT id
      FROM companies
      WHERE user_id = $1
    `,
    [userId],
  );

  if (result.rows.length === 0) {
    const error = new Error("Company profile not found");

    error.statusCode = 404;
    throw error;
  }

  return result.rows[0];
};

export const getInternshipApplications = async (userId, internshipId) => {
  const company = await getCompanyByUserId(userId);

  const ownershipResult = await pool.query(
    `
      SELECT id
      FROM internship_positions
      WHERE id = $1
        AND company_id = $2
    `,
    [internshipId, company.id],
  );

  if (ownershipResult.rows.length === 0) {
    const error = new Error(
      "Internship not found or you do not own this internship",
    );

    error.statusCode = 403;
    throw error;
  }

  const result = await pool.query(
    `
      SELECT
        a.id,
        a.status,
        a.cover_letter,
        a.applied_at,
        a.reviewed_at,

        s.id AS student_id,
        s.student_no,
        s.programme,
        s.faculty,
        s.skills,

        u.name,
        u.email

      FROM applications a

      JOIN students s
        ON a.student_id = s.id

      JOIN users u
        ON s.user_id = u.id

      WHERE a.internship_position_id = $1

      ORDER BY a.applied_at DESC
    `,
    [internshipId],
  );

  return result.rows;
};

export const updateApplicationStatus = async (
  userId,
  applicationId,
  status,
) => {
  const company = await getCompanyByUserId(userId);

  const applicationResult = await pool.query(
    `
      SELECT
        a.id,
        a.status,
        ip.company_id
      FROM applications a

      JOIN internship_positions ip
        ON a.internship_position_id = ip.id

      WHERE a.id = $1
    `,
    [applicationId],
  );

  if (applicationResult.rows.length === 0) {
    const error = new Error("Application not found");

    error.statusCode = 404;
    throw error;
  }

  const application = applicationResult.rows[0];

  if (application.company_id !== company.id) {
    const error = new Error(
      "You do not have permission to review this application",
    );

    error.statusCode = 403;
    throw error;
  }

  const allowedTransitions = {
    submitted: ["under_review", "accepted", "rejected"],

    under_review: ["accepted", "rejected"],
  };

  const allowed = allowedTransitions[application.status] || [];

  if (!allowed.includes(status)) {
    const error = new Error(
      `Cannot change application from ${application.status} to ${status}`,
    );

    error.statusCode = 400;
    throw error;
  }

  const result = await pool.query(
    `
      UPDATE applications
      SET
        status = $1,
        reviewed_at = CURRENT_TIMESTAMP,
        updated_at = CURRENT_TIMESTAMP
      WHERE id = $2
      RETURNING *
    `,
    [status, applicationId],
  );

  return result.rows[0];
};

export const withdrawApplication = async (userId, applicationId) => {
  const student = await getStudentByUserId(userId);

  const result = await pool.query(
    `
      UPDATE applications
      SET
        status = 'withdrawn',
        updated_at = CURRENT_TIMESTAMP
      WHERE id = $1
        AND student_id = $2
        AND status IN (
          'submitted',
          'under_review'
        )
      RETURNING *
    `,
    [applicationId, student.id],
  );

  if (result.rows.length === 0) {
    const error = new Error("Application not found or cannot be withdrawn");

    error.statusCode = 400;
    throw error;
  }

  return result.rows[0];
};
