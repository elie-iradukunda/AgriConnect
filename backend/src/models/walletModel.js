import pool from '../config/db.js';

export const getWallet = async (user_id) => {
  const res = await pool.query('SELECT * FROM wallets WHERE user_id=$1', [user_id]);
  return res.rows[0];
};

export const addTransaction = async ({ user_id, type, amount }) => {
  const res = await pool.query(
    'INSERT INTO transactions (user_id, type, amount) VALUES ($1,$2,$3) RETURNING *',
    [user_id, type, amount]
  );
  return res.rows[0];
};
