import pool from '../config/db.js';

// Create a new chat or return existing between two users
export const getOrCreateChat = async (req, res) => {
  try {
    const { user1_id, user2_id } = req.body;

    if (!user1_id || !user2_id) {
      return res.status(400).json({
        success: false,
        message: 'user1_id and user2_id are required'
      });
    }

    // Check if chat already exists
    const checkQuery = `
      SELECT * FROM chats
      WHERE (user1_id = $1 AND user2_id = $2)
         OR (user1_id = $2 AND user2_id = $1)
      LIMIT 1
    `;
    const { rows } = await pool.query(checkQuery, [user1_id, user2_id]);

    if (rows.length > 0) {
      // Chat exists
      return res.status(200).json({ success: true, chat: rows[0] });
    }

    // Create new chat
    const insertQuery = `
      INSERT INTO chats (user1_id, user2_id, created_at)
      VALUES ($1, $2, NOW())
      RETURNING *
    `;
    const { rows: newChatRows } = await pool.query(insertQuery, [user1_id, user2_id]);
    res.status(201).json({ success: true, chat: newChatRows[0] });

  } catch (error) {
    console.error('Error in getOrCreateChat:', error);
    res.status(500).json({ success: false, message: 'Failed to create/get chat' });
  }
};

// Get all chats of a specific user
export const getChatsByUser = async (req, res) => {
  try {
    const { userId } = req.params;

    const query = `
      SELECT c.id, c.user1_id, c.user2_id, c.created_at,
             u1.name AS user1_name, u2.name AS user2_name
      FROM chats c
      JOIN users u1 ON u1.id = c.user1_id
      JOIN users u2 ON u2.id = c.user2_id
      WHERE c.user1_id = $1 OR c.user2_id = $1
      ORDER BY c.created_at DESC
    `;

    const { rows } = await pool.query(query, [userId]);
    res.status(200).json({ success: true, chats: rows });

  } catch (error) {
    console.error('Error in getChatsByUser:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch chats' });
  }
};
