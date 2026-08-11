import pool from "../config/db.js";

export const getCompanyProfile = async (userId) => {
  const result = await pool.query(
    `
      SELECT
        c.id,
        c.company_name,
        c.industry,
        c.description,
        c.address,
        c.website,
        c.phone,
        c.status AS company_status,
        u.id AS user_id,
        u.name,
        u.email,
        u.status AS account_status,
        u.created_at
      FROM companies c
      JOIN users u
        ON c.user_id = u.id
      WHERE c.user_id = $1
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

export const updateCompanyProfile = async (userId, data) => {
  const { name, company_name, industry, description, address, website, phone } =
    data;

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

    const companyResult = await client.query(
      `
        UPDATE companies
        SET
          company_name = $1,
          industry = $2,
          description = $3,
          address = $4,
          website = $5,
          phone = $6,
          updated_at = CURRENT_TIMESTAMP
        WHERE user_id = $7
        RETURNING *
      `,
      [
        company_name,
        industry || null,
        description || null,
        address || null,
        website || null,
        phone || null,
        userId,
      ],
    );

    if (companyResult.rows.length === 0) {
      const error = new Error("Company profile not found");

      error.statusCode = 404;
      throw error;
    }

    await client.query("COMMIT");

    return {
      user: userResult.rows[0],
      company: companyResult.rows[0],
    };
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
};
