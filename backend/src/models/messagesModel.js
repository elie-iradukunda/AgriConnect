// src/models/messagesModel.js
import pool from '../config/db.js';

export const createMessage = async ({ chat_id, sender_id, receiver_id, text, attachments }) => {
    if (!chat_id || !sender_id || !receiver_id) {
        throw new Error('chat_id, sender_id, and receiver_id are required');
    }

   const result = await pool.query(
    `INSERT INTO messages (chat_id, sender_id, receiver_id, text, attachments, created_at)
     VALUES ($1, $2, $3, $4, $5, NOW()) RETURNING *`,
    [chat_id, sender_id, receiver_id, text || '', `{${attachments.join(',')}}`] // array literal
);


    return result.rows[0]; // return inserted message
};

export const getMessagesByChatId = async (chatId) => {
    const result = await pool.query(
        `SELECT * FROM messages WHERE chat_id = $1 ORDER BY created_at ASC`,
        [chatId]
    );
    return result.rows;
};
