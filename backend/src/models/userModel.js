import pool from '../config/db.js';
import bcrypt from 'bcrypt';

export const createUser = async (name, email, password, role) => {
  const hashedPassword = await bcrypt.hash(password, 10);
  const result = await pool.query(
    `INSERT INTO users (name, email, password_hash, role)
     VALUES ($1, $2, $3, $4)
     RETURNING id, name, email, role`,
    [name, email, hashedPassword, role]
  );
  return result.rows[0];
};

export const getUsers = async () => {
  const result = await pool.query(
    `SELECT id,name,email,role,wallet FROM users LIMIT 50`
  );
  return result.rows;
};

export const getUserById = async (id) => {
  const result = await pool.query(`SELECT * FROM users WHERE id=$1`, [id]);
  return result.rows[0];
};

export const getAllUsers = async () => {
  const res = await pool.query('SELECT id, name, email, role FROM users');
  return res.rows;
};

// Get a user by email
export const getUserByEmail = async (email) => {
  const result = await pool.query(
    `SELECT id, name, email, role, password_hash FROM users WHERE email = $1`,
    [email]
  );
  return result.rows[0]; // returns user object or undefined
};