import pool from '../config/db.js';

export const getProductStats = async (userId) => {
  const query = `
    SELECT product_name, SUM(quantity) as total_quantity, SUM(price * quantity) as total_value
    FROM listings
    WHERE user_id = $1
    GROUP BY product_name
    ORDER BY total_quantity DESC
  `;
  const { rows } = await db.query(query, [userId]);
  return rows;
};

export const getAllUsersStats = async () => {
  const query = `
    SELECT u.id, u.name, u.role, COUNT(l.id) as total_listings, SUM(l.quantity) as total_quantity
    FROM users u
    LEFT JOIN listings l ON u.id = l.user_id
    GROUP BY u.id
    ORDER BY total_listings DESC
  `;
  const { rows } = await db.query(query);
  return rows;

};

export const createChart = async (chartData) => {
  const { user_id, listing_id, product_name, quantity, price } = chartData;
  const result = await db.query(
    `INSERT INTO charts (user_id, listing_id, product_name, quantity, price)
     VALUES ($1, $2, $3, $4, $5) RETURNING *`,
    [user_id, listing_id, product_name, quantity, price]
  );
  return result.rows[0];
};

export const getAllCharts = async () => {
  const result = await db.query(`SELECT * FROM charts ORDER BY created_at DESC`);
  return result.rows;
};