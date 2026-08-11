import pool from "../config/db.js";

const getCoordinatorByUserId = async (userId) => {
  const result = await pool.query(
    `
      SELECT id
      FROM coordinators
      WHERE user_id = $1
    `,
    [userId],
  );

  if (result.rows.length === 0) {
    const error = new Error("Coordinator profile not found");

    error.statusCode = 404;
    throw error;
  }

  return result.rows[0];
};

export const getPendingPlacements = async () => {
  const result = await pool.query(
    `
      SELECT
        a.id AS application_id,
        a.status AS application_status,
        a.applied_at,

        s.id AS student_id,
        s.student_no,
        s.programme,
        s.faculty,

        u.name AS student_name,
        u.email AS student_email,

        ip.id AS internship_id,
        ip.title AS internship_title,
        ip.start_date,
        ip.end_date,

        c.id AS company_id,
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

      LEFT JOIN placements p
        ON p.application_id = a.id

      WHERE a.status = 'accepted'
        AND p.id IS NULL

      ORDER BY a.reviewed_at ASC
    `,
  );

  return result.rows;
};

export const createPlacement = async (userId, data) => {
  const coordinator = await getCoordinatorByUserId(userId);

  const { application_id, start_date, end_date } = data;

  if (new Date(end_date) <= new Date(start_date)) {
    const error = new Error("End date must be after start date");

    error.statusCode = 400;
    throw error;
  }

  const applicationResult = await pool.query(
    `
      SELECT
        a.id,
        a.status,
        a.student_id,
        a.internship_position_id
      FROM applications a
      WHERE a.id = $1
    `,
    [application_id],
  );

  if (applicationResult.rows.length === 0) {
    const error = new Error("Application not found");

    error.statusCode = 404;
    throw error;
  }

  const application = applicationResult.rows[0];

  if (application.status !== "accepted") {
    const error = new Error("Only accepted applications can become placements");

    error.statusCode = 400;
    throw error;
  }

  const existingPlacement = await pool.query(
    `
      SELECT id
      FROM placements
      WHERE application_id = $1
    `,
    [application_id],
  );

  if (existingPlacement.rows.length > 0) {
    const error = new Error("A placement already exists for this application");

    error.statusCode = 409;
    throw error;
  }

  const result = await pool.query(
    `
      INSERT INTO placements (
        application_id,
        coordinator_id,
        status,
        approved_at,
        start_date,
        end_date
      )
      VALUES (
        $1,
        $2,
        'approved',
        CURRENT_TIMESTAMP,
        $3,
        $4
      )
      RETURNING *
    `,
    [application_id, coordinator.id, start_date, end_date],
  );

  return result.rows[0];
};

export const getMyPlacement = async (userId) => {
  const result = await pool.query(
    `
      SELECT
        p.id,
        p.status,
        p.approved_at,
        p.start_date,
        p.end_date,

        a.id AS application_id,

        ip.id AS internship_id,
        ip.title AS internship_title,
        ip.location,
        ip.allowance,

        c.id AS company_id,
        c.company_name,
        c.industry,
        c.address,

        coord_user.name
          AS coordinator_name

      FROM placements p

      JOIN applications a
        ON p.application_id = a.id

      JOIN students s
        ON a.student_id = s.id

      JOIN internship_positions ip
        ON a.internship_position_id = ip.id

      JOIN companies c
        ON ip.company_id = c.id

      JOIN coordinators co
        ON p.coordinator_id = co.id

      JOIN users coord_user
        ON co.user_id = coord_user.id

      WHERE s.user_id = $1

      ORDER BY p.created_at DESC

      LIMIT 1
    `,
    [userId],
  );

  if (result.rows.length === 0) {
    const error = new Error("Placement not found");

    error.statusCode = 404;
    throw error;
  }

  return result.rows[0];
};
