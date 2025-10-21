import express from 'express';
import { getOrCreateChat, getChatsByUser } from '../controllers/chatsController.js';

const router = express.Router();

router.post('/', getOrCreateChat);        // POST /api/chats
router.get('/:userId', getChatsByUser);  // GET /api/chats/:userId

export default router;
