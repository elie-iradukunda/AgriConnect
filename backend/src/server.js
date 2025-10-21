import http from 'http';
import { Server as SocketServer } from 'socket.io';
import app from './app.js';

const PORT = process.env.PORT || 5000;
const server = http.createServer(app);
const io = new SocketServer(server,{cors:{origin:'*'}});

io.on('connection',socket=>{
  console.log('🟢 User connected:',socket.id);
  socket.on('disconnect',()=>console.log('🔴 User disconnected:',socket.id));
});

server.listen(PORT,()=>console.log(`🚀 Server running on http://localhost:${PORT}`));
