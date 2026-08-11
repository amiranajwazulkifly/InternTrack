import pool from "../config/db.js";

export const getStudentDashboard = async (userId) => {
  const studentResult = await pool.query(
    `
      SELECT
        s.id,
        s.student_no,
        s.programme,
        s.faculty,
        u.name,
        u.email
      FROM students s
      JOIN users u
        ON s.user_id = u.id
      WHERE s.user_id = $1
    `,
    [userId],
  );

  if (studentResult.rows.length === 0) {
    const error = new Error("Student profile not found");

    error.statusCode = 404;
    throw error;
  }

  const student = studentResult.rows[0];

  const statsResult = await pool.query(
    `
      SELECT
        COUNT(*) AS total_applications,

        COUNT(*) FILTER (
          WHERE status = 'submitted'
        ) AS submitted,

        COUNT(*) FILTER (
          WHERE status = 'under_review'
        ) AS under_review,

        COUNT(*) FILTER (
          WHERE status = 'accepted'
        ) AS accepted,

        COUNT(*) FILTER (
          WHERE status = 'rejected'
        ) AS rejected

      FROM applications
      WHERE student_id = $1
    `,
    [student.id],
  );

  const recentApplicationsResult = await pool.query(
    `
        SELECT
          a.id,
          a.status,
          a.applied_at,

          ip.title AS internship_title,

          c.company_name

        FROM applications a

        JOIN internship_positions ip
          ON a.internship_position_id = ip.id

        JOIN companies c
          ON ip.company_id = c.id

        WHERE a.student_id = $1

        ORDER BY a.applied_at DESC

        LIMIT 5
      `,
    [student.id],
  );

  const placementResult = await pool.query(
    `
      SELECT
        p.id,
        p.status,
        p.start_date,
        p.end_date,

        ip.title AS internship_title,

        c.company_name

      FROM placements p

      JOIN applications a
        ON p.application_id = a.id

      JOIN internship_positions ip
        ON a.internship_position_id = ip.id

      JOIN companies c
        ON ip.company_id = c.id

      WHERE a.student_id = $1

      ORDER BY p.created_at DESC

      LIMIT 1
    `,
    [student.id],
  );

  return {
    profile: student,
    stats: statsResult.rows[0],
    recent_applications: recentApplicationsResult.rows,
    placement: placementResult.rows[0] || null,
  };
};

export const getCompanyDashboard = async (userId) => {
  const companyResult = await pool.query(
    `
      SELECT
        c.id,
        c.company_name,
        c.industry,

        u.name,
        u.email

      FROM companies c

      JOIN users u
        ON c.user_id = u.id

      WHERE c.user_id = $1
    `,
    [userId],
  );

  if (companyResult.rows.length === 0) {
    const error = new Error("Company profile not found");

    error.statusCode = 404;
    throw error;
  }

  const company = companyResult.rows[0];

  const internshipStatsResult = await pool.query(
    `
        SELECT
          COUNT(*) AS total_internships,

          COUNT(*) FILTER (
            WHERE status = 'open'
          ) AS open_internships,

          COUNT(*) FILTER (
            WHERE status = 'closed'
          ) AS closed_internships

        FROM internship_positions

        WHERE company_id = $1
      `,
    [company.id],
  );

  const applicationStatsResult = await pool.query(
    `
        SELECT
          COUNT(*) AS total_applications,

          COUNT(*) FILTER (
            WHERE a.status = 'submitted'
          ) AS submitted,

          COUNT(*) FILTER (
            WHERE a.status = 'under_review'
          ) AS under_review,

          COUNT(*) FILTER (
            WHERE a.status = 'accepted'
          ) AS accepted,

          COUNT(*) FILTER (
            WHERE a.status = 'rejected'
          ) AS rejected

        FROM applications a

        JOIN internship_positions ip
          ON a.internship_position_id = ip.id

        WHERE ip.company_id = $1
      `,
    [company.id],
  );

  const recentApplicationsResult = await pool.query(
    `
        SELECT
          a.id,
          a.status,
          a.applied_at,

          u.name AS student_name,

          s.student_no,
          s.programme,

          ip.title AS internship_title

        FROM applications a

        JOIN students s
          ON a.student_id = s.id

        JOIN users u
          ON s.user_id = u.id

        JOIN internship_positions ip
          ON a.internship_position_id = ip.id

        WHERE ip.company_id = $1

        ORDER BY a.applied_at DESC

        LIMIT 5
      `,
    [company.id],
  );

  return {
    profile: company,

    internship_stats: internshipStatsResult.rows[0],

    application_stats: applicationStatsResult.rows[0],

    recent_applications: recentApplicationsResult.rows,
  };
};

export const getCoordinatorDashboard = async (userId) => {
  const coordinatorResult = await pool.query(
    `
      SELECT
        co.id,
        co.staff_no,
        co.department,

        u.name,
        u.email

      FROM coordinators co

      JOIN users u
        ON co.user_id = u.id

      WHERE co.user_id = $1
    `,
    [userId],
  );

  if (coordinatorResult.rows.length === 0) {
    const error = new Error("Coordinator profile not found");

    error.statusCode = 404;
    throw error;
  }

  const coordinator = coordinatorResult.rows[0];

  const statsResult = await pool.query(
    `
      SELECT

        (
          SELECT COUNT(*)
          FROM applications a

          LEFT JOIN placements p
            ON p.application_id = a.id

          WHERE a.status = 'accepted'
            AND p.id IS NULL

        ) AS pending_placements,

        (
          SELECT COUNT(*)
          FROM placements
          WHERE status = 'approved'

        ) AS approved_placements,

        (
          SELECT COUNT(*)
          FROM applications
          WHERE status = 'accepted'

        ) AS accepted_applications
    `,
  );

  const recentPlacementsResult = await pool.query(
    `
        SELECT
          p.id,
          p.status,
          p.approved_at,
          p.start_date,
          p.end_date,

          student_user.name
            AS student_name,

          ip.title
            AS internship_title,

          c.company_name

        FROM placements p

        JOIN applications a
          ON p.application_id = a.id

        JOIN students s
          ON a.student_id = s.id

        JOIN users student_user
          ON s.user_id = student_user.id

        JOIN internship_positions ip
          ON a.internship_position_id = ip.id

        JOIN companies c
          ON ip.company_id = c.id

        ORDER BY p.created_at DESC

        LIMIT 5
      `,
  );

  return {
    profile: coordinator,
    stats: statsResult.rows[0],
    recent_placements: recentPlacementsResult.rows,
  };
};

export const getAdminDashboard = async () => {
  const statsResult = await pool.query(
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
          FROM placements
        ) AS total_placements,

        (
          SELECT COUNT(*)
          FROM users
          WHERE status = 'active'
        ) AS active_users,

        (
          SELECT COUNT(*)
          FROM users
          WHERE status = 'inactive'
        ) AS inactive_users
    `,
  );

  const recentUsersResult = await pool.query(
    `
      SELECT
        id,
        name,
        email,
        role,
        status,
        created_at
      FROM users

      ORDER BY created_at DESC

      LIMIT 5
    `,
  );

  const recentApplicationsResult = await pool.query(
    `
        SELECT
          a.id,
          a.status,
          a.applied_at,

          u.name AS student_name,

          ip.title AS internship_title,

          c.company_name

        FROM applications a

        JOIN students s
          ON a.student_id = s.id

        JOIN users u
          ON s.user_id = u.id

        JOIN internship_positions ip
          ON a.internship_position_id = ip.id

        JOIN companies c
          ON ip.company_id = c.id

        ORDER BY a.applied_at DESC

        LIMIT 5
      `,
  );

  return {
    stats: statsResult.rows[0],
    recent_users: recentUsersResult.rows,
    recent_applications: recentApplicationsResult.rows,
  };
};
