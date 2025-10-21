import React, { useState, useEffect } from 'react';
import { io } from 'socket.io-client';

const socket = io('http://localhost:5000');

const ChatBox = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');

  useEffect(() => {
    socket.on('receive_message', msg => {
      setMessages(prev => [...prev, msg]);
    });
    return () => socket.off('receive_message');
  }, []);

  const sendMessage = () => {
    if (!input) return;
    const message = { text: input, timestamp: new Date().toISOString() };
    socket.emit('send_message', message);
    setMessages(prev => [...prev, message]);
    setInput('');
  };

  return (
    <div className="p-4 border rounded h-[400px] flex flex-col">
      <div className="flex-1 overflow-y-auto mb-2">
        {messages.map((msg, i) => (
          <div key={i} className="p-2 border-b">{msg.text}</div>
        ))}
      </div>
      <div className="flex">
        <input 
          value={input} 
          onChange={e => setInput(e.target.value)} 
          className="flex-1 border p-2 rounded-l" 
          placeholder="Type a message..." 
        />
        <button onClick={sendMessage} className="bg-green-700 text-white px-4 rounded-r">Send</button>
      </div>
    </div>
  );
};

export default ChatBox;
