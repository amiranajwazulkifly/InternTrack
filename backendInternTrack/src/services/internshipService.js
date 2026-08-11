import pool from "../config/db.js";

const getCompanyByUserId = async (userId) => {
  const result = await pool.query(
    `
      SELECT id, status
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

export const createInternship = async (userId, data) => {
  const company = await getCompanyByUserId(userId);

  const {
    title,
    description,
    location,
    allowance,
    duration_months,
    positions_available,
    requirements,
    application_deadline,
    start_date,
    end_date,
    status,
  } = data;

  const result = await pool.query(
    `
      INSERT INTO internship_positions (
        company_id,
        title,
        description,
        location,
        allowance,
        duration_months,
        positions_available,
        requirements,
        application_deadline,
        start_date,
        end_date,
        status
      )
      VALUES (
        $1, $2, $3, $4, $5, $6,
        $7, $8, $9, $10, $11, $12
      )
      RETURNING *
    `,
    [
      company.id,
      title,
      description,
      location || null,
      allowance ?? null,
      duration_months ?? null,
      positions_available,
      requirements || null,
      application_deadline || null,
      start_date || null,
      end_date || null,
      status || "draft",
    ],
  );

  return result.rows[0];
};

export const getInternships = async (filters = {}) => {
  const { search, location, status, min_allowance } = filters;

  const conditions = [];
  const values = [];

  let index = 1;

  if (search) {
    conditions.push(`
      (
        LOWER(ip.title) LIKE LOWER($${index})
        OR LOWER(ip.description) LIKE LOWER($${index})
        OR LOWER(c.company_name) LIKE LOWER($${index})
      )
    `);

    values.push(`%${search}%`);
    index++;
  }

  if (location) {
    conditions.push(`LOWER(ip.location) LIKE LOWER($${index})`);

    values.push(`%${location}%`);
    index++;
  }

  if (status) {
    conditions.push(`ip.status = $${index}`);
    values.push(status);
    index++;
  } else {
    conditions.push(`ip.status = 'open'`);
  }

  if (min_allowance !== undefined) {
    conditions.push(`ip.allowance >= $${index}`);
    values.push(min_allowance);
    index++;
  }

  const whereClause =
    conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";

  const result = await pool.query(
    `
      SELECT
        ip.id,
        ip.title,
        ip.description,
        ip.location,
        ip.allowance,
        ip.duration_months,
        ip.positions_available,
        ip.requirements,
        ip.status,
        ip.application_deadline,
        ip.start_date,
        ip.end_date,
        ip.created_at,

        c.id AS company_id,
        c.company_name,
        c.industry

      FROM internship_positions ip

      JOIN companies c
        ON ip.company_id = c.id

      ${whereClause}

      ORDER BY ip.created_at DESC
    `,
    values,
  );

  return result.rows;
};

export const getInternshipById = async (id) => {
  const result = await pool.query(
    `
      SELECT
        ip.*,
        c.company_name,
        c.industry,
        c.description AS company_description,
        c.website
      FROM internship_positions ip
      JOIN companies c
        ON ip.company_id = c.id
      WHERE ip.id = $1
    `,
    [id],
  );

  if (result.rows.length === 0) {
    const error = new Error("Internship not found");
    error.statusCode = 404;
    throw error;
  }

  return result.rows[0];
};

export const getMyInternships = async (userId) => {
  const company = await getCompanyByUserId(userId);

  const result = await pool.query(
    `
      SELECT *
      FROM internship_positions
      WHERE company_id = $1
      ORDER BY created_at DESC
    `,
    [company.id],
  );

  return result.rows;
};

export const updateInternship = async (userId, internshipId, data) => {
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

  const {
    title,
    description,
    location,
    allowance,
    duration_months,
    positions_available,
    requirements,
    application_deadline,
    start_date,
    end_date,
    status,
  } = data;

  const result = await pool.query(
    `
      UPDATE internship_positions
      SET
        title = $1,
        description = $2,
        location = $3,
        allowance = $4,
        duration_months = $5,
        positions_available = $6,
        requirements = $7,
        application_deadline = $8,
        start_date = $9,
        end_date = $10,
        status = $11,
        updated_at = CURRENT_TIMESTAMP
      WHERE id = $12
      RETURNING *
    `,
    [
      title,
      description,
      location || null,
      allowance ?? null,
      duration_months ?? null,
      positions_available,
      requirements || null,
      application_deadline || null,
      start_date || null,
      end_date || null,
      status || "draft",
      internshipId,
    ],
  );

  return result.rows[0];
};

export const closeInternship = async (userId, internshipId) => {
  const company = await getCompanyByUserId(userId);

  const result = await pool.query(
    `
      UPDATE internship_positions
      SET
        status = 'closed',
        updated_at = CURRENT_TIMESTAMP
      WHERE id = $1
        AND company_id = $2
      RETURNING *
    `,
    [internshipId, company.id],
  );

  if (result.rows.length === 0) {
    const error = new Error(
      "Internship not found or you do not own this internship",
    );

    error.statusCode = 403;
    throw error;
  }

  return result.rows[0];
};
