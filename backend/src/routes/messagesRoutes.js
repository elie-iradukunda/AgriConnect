import express from 'express';
import { addMessage, getMessages } from '../controllers/messagesController.js';

const router = express.Router();

router.post('/', addMessage);             // POST /api/messages
router.get('/:chatId', getMessages);      // GET /api/messages/:chatId

export default router;
