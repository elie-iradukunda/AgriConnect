// src/controllers/messagesController.js
import * as MessagesModel from '../models/messagesModel.js';

// Add a new message
export const addMessage = async (req, res) => {
  try {
    // req.body should include: chat_id, sender_id, receiver_id, text, attachments (array)
    const { chat_id, sender_id, receiver_id, text, attachments } = req.body;

    if (!chat_id || !sender_id || !receiver_id) {
      return res.status(400).json({ success: false, message: 'chat_id, sender_id, and receiver_id are required' });
    }

    const messageData = {
      chat_id,
      sender_id,
      receiver_id,
      text: text || '',
      attachments: attachments || []
    };

    const message = await MessagesModel.createMessage(messageData);
    res.status(201).json({ success: true, message });
  } catch (error) {
    console.error('Error inserting message:', error);
    res.status(500).json({ success: false, message: 'Failed to insert message' });
  }
};

// Get all messages by chat ID
export const getMessages = async (req, res) => {
  try {
    const { chatId } = req.params;

    if (!chatId) {
      return res.status(400).json({ success: false, message: 'chatId is required' });
    }

    const messages = await MessagesModel.getMessagesByChatId(chatId);
    res.status(200).json({ success: true, messages });
  } catch (error) {
    console.error('Error fetching messages:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch messages' });
  }
};
