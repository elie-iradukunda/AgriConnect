import pool from '../config/db.js';

// Create a new listing
export const createListing = async (data) => {
  const { product_name, quantity, unit, price, user_id } = data;
  const res = await pool.query(
    `INSERT INTO listings (product_name, quantity, unit, price, user_id)
     VALUES ($1,$2,$3,$4,$5) RETURNING *`,
    [product_name, quantity, unit, price, user_id]
  );
  return res.rows[0];
};

// Get all listings
export const getAllListings = async () => {
  const res = await pool.query('SELECT * FROM listings');
  return res.rows;
};

// ✅ Get a single listing by ID
export const getListingById = async (id) => {
  const res = await pool.query('SELECT * FROM listings WHERE id = $1', [id]);
  return res.rows[0]; // returns undefined if not found
};
