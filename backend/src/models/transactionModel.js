import pool from '../config/db.js';

export const createTransaction = async (offer_id, amount) => {
  const result = await pool.query(
    `INSERT INTO transactions (offer_id, amount, status, created_at)
     VALUES ($1,$2,'pending',NOW()) RETURNING *`,
    [offer_id, amount]
  );
  return result.rows[0];
};
