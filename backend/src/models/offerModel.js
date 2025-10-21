import pool from '../config/db.js';

export const createOffer = async (listing_id, buyer_id, price, quantity) => {
  const result = await pool.query(
    `INSERT INTO offers (listing_id,buyer_id,price,quantity)
     VALUES ($1,$2,$3,$4) RETURNING *`,
    [listing_id, buyer_id, price, quantity]
  );
  return result.rows[0];
};

export const getOffersByListing = async (listing_id) => {
  const result = await pool.query(`SELECT * FROM offers WHERE listing_id=$1`, [listing_id]);
  return result.rows;
};
