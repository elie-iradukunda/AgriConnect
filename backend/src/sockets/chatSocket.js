export const chatSocket = (io) => {
  io.on('connection', socket => {
    console.log('🟢 User connected:', socket.id);

    socket.on('send_message', (msg) => {
      io.emit('receive_message', msg); // Broadcast to all clients
    });

    socket.on('disconnect', () => console.log('🔴 User disconnected:', socket.id));
  });
};
