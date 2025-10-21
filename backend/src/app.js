import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import dotenv from 'dotenv';
import userRoutes from './routes/userRoutes.js';
import listingRoutes from './routes/listingRoutes.js';
import offerRoutes from './routes/offerRoutes.js';
import aiRoutes from './routes/aiRoutes.js';
import chatsRoutes from './routes/chatsRoutes.js';
import messagesRoutes from './routes/messagesRoutes.js';


dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.use('/api/users',userRoutes);
app.use('/api/listings',listingRoutes);
app.use('/api/offers',offerRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/chats', chatsRoutes);
app.use('/api/messages', messagesRoutes);
app.get('/',(req,res)=>res.send('🌾 AgriConnect API running'));

export default app;
