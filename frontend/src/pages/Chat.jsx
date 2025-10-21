import React, { useEffect, useState, useRef } from 'react';
import { io } from 'socket.io-client';
import { Send, Paperclip, User, MessageSquare, CornerUpLeft } from 'lucide-react';

// Mock Data for Demonstration
const MOCK_USER_ID = 'user-a-123';
const MOCK_CURRENT_USER = { id: MOCK_USER_ID, name: 'Farmer Jean', role: 'farmer' };
const MOCK_CHATS = [
    { id: 'chat-1', name: 'Maize Listing #456 (Buyer: Jane)', listingId: 'list-456', lastMessage: 'Okay, I accept the offer.', unread: 2 },
    { id: 'chat-2', name: 'Coffee Bulk Order (Coop A)', listingId: 'list-101', lastMessage: 'We need 500kg by Friday.', unread: 0 },
    { id: 'chat-3', name: 'Negotiation with Buyer Tom', listingId: 'list-789', lastMessage: 'What about 300 RWF?', unread: 0 },
];
const MOCK_MESSAGES = [
    { id: 1, senderId: 'user-b-456', senderName: 'Buyer Tom', text: 'Hello! Is this maize still available?', timestamp: '10:00 AM' },
    { id: 2, senderId: MOCK_USER_ID, senderName: 'Farmer Jean', text: 'Yes, it is. How much quantity are you looking for?', timestamp: '10:05 AM' },
    { id: 3, senderId: 'user-b-456', senderName: 'Buyer Tom', text: 'I need 200 units. Can you do 250 RWF/unit?', timestamp: '10:15 AM' },
];

const Chat = () => {
    const [socket, setSocket] = useState(null);
    const [activeChats, setActiveChats] = useState(MOCK_CHATS);
    const [selectedChat, setSelectedChat] = useState(MOCK_CHATS[0]);
    const [messages, setMessages] = useState(MOCK_MESSAGES);
    const [messageInput, setMessageInput] = useState('');
    const [attachment, setAttachment] = useState(null);
    const messagesEndRef = useRef(null);

    // 1. Socket.IO Connection and Real-Time Handlers
    useEffect(() => {
        // Initialize socket connection
        const newSocket = io('http://localhost:5000', {
            query: { userId: MOCK_USER_ID } // Send User ID for private rooms/channels
        });
        setSocket(newSocket);

        newSocket.on('connect', () => console.log('Socket Connected:', newSocket.id));
        newSocket.on('disconnect', () => console.log('Socket Disconnected'));

        // Handle incoming new message
        newSocket.on('newMessage', (msg) => {
            if (msg.chatId === selectedChat.id) {
                setMessages((prev) => [...prev, msg]);
            }
            // Logic to update 'lastMessage' in the activeChats list would go here
        });
        
        // Join the initial chat room
        if (selectedChat) {
             newSocket.emit('joinChat', selectedChat.id);
        }

        return () => newSocket.disconnect();
    }, [selectedChat]); // Re-run effect when the selected chat changes

    // 2. Scroll to bottom on new message
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    // 3. Message Sending Logic
    const sendMessage = (e) => {
        e.preventDefault();
        if (!socket || (!messageInput.trim() && !attachment)) return;

        const newMessage = {
            chatId: selectedChat.id,
            senderId: MOCK_USER_ID,
            senderName: MOCK_CURRENT_USER.name,
            text: messageInput.trim(),
            attachments: attachment ? [attachment.name] : [], // Only sending the name for mock
            timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
            isMine: true
        };

        // Emit message to the server
        socket.emit('sendMessage', newMessage);

        // Optimistic UI update
        setMessages((prev) => [...prev, newMessage]);
        
        // Reset inputs
        setMessageInput('');
        setAttachment(null);
        document.getElementById('file-upload').value = null;
    };

    // 4. File Attachment Handler
    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            // In a real app, upload this file to Supabase Buckets here and get a URL
            setAttachment(file);
        }
    };

    // 5. Chat Item Component
    const ChatItem = ({ chat }) => (
        <div
            onClick={() => {
                // In a real app, fetch messages for the new chat here
                setSelectedChat(chat);
                setMessages(MOCK_MESSAGES); // Mock new message load
            }}
            className={`flex items-center p-4 border-b cursor-pointer transition duration-150 ${
                selectedChat.id === chat.id 
                    ? 'bg-green-100 border-l-4 border-green-600 font-semibold' 
                    : 'hover:bg-gray-50'
            }`}
        >
            <div className={`flex-shrink-0 w-3 h-3 rounded-full mr-3 ${chat.unread > 0 ? 'bg-red-500' : 'bg-green-600'}`}></div>
            <div className="flex-grow">
                <p className="text-sm truncate text-gray-800">{chat.name}</p>
                <p className="text-xs text-gray-500 truncate">{chat.lastMessage}</p>
            </div>
            {chat.unread > 0 && (
                <span className="text-xs font-bold text-white bg-red-500 rounded-full h-5 w-5 flex items-center justify-center ml-2">
                    {chat.unread}
                </span>
            )}
        </div>
    );

    // 6. Message Bubble Component
    const MessageBubble = ({ msg }) => {
        const isMine = msg.senderId === MOCK_USER_ID;
        const bubbleClasses = isMine 
            ? 'bg-green-600 text-white self-end rounded-br-none' 
            : 'bg-white text-gray-800 self-start rounded-tl-none border border-gray-200';

        return (
            <div className={`max-w-xs md:max-w-md my-2 p-3 rounded-xl shadow-sm transition duration-150 ${bubbleClasses}`}>
                {!isMine && <p className="font-bold text-xs text-green-200 mb-1">{msg.senderName}</p>}
                
                {msg.text && <p className="text-sm whitespace-pre-wrap">{msg.text}</p>}
                
                {msg.attachments && msg.attachments.length > 0 && (
                    <div className='mt-2 text-xs font-medium bg-white/20 p-1.5 rounded-lg flex items-center'>
                        <Paperclip className='h-3 w-3 mr-1' /> {msg.attachments.join(', ')}
                    </div>
                )}
                <p className="text-right text-xs mt-1 opacity-70">{msg.timestamp}</p>
            </div>
        );
    };


    // --- RENDER ---
    return (
        <div className="flex min-h-[90vh] bg-gray-50 p-6">
            
            {/* Left Sidebar: Chat List (25%) */}
            <div className="w-1/4 bg-white border border-gray-200 rounded-xl shadow-lg flex flex-col">
                <div className="p-4 border-b border-gray-200 bg-green-700 rounded-t-xl text-white">
                    <h2 className="text-xl font-bold flex items-center">
                        <MessageSquare className="w-5 h-5 mr-2" /> Discussions
                    </h2>
                    <p className='text-sm opacity-80'>{MOCK_CHATS.length} Active Chats</p>
                </div>

                <div className="overflow-y-auto flex-grow">
                    {activeChats.map(chat => (
                        <ChatItem key={chat.id} chat={chat} />
                    ))}
                </div>

                <div className='p-3 border-t text-xs text-gray-500 flex items-center'>
                     <User className='w-4 h-4 mr-1 text-green-600' /> Logged in as: {MOCK_CURRENT_USER.name}
                </div>
            </div>

            {/* Right Panel: Active Chat (75%) */}
            <div className="w-3/4 ml-6 bg-white border border-gray-200 rounded-xl shadow-lg flex flex-col">
                
                {/* Chat Header */}
                <div className="p-4 border-b border-gray-200 flex justify-between items-center bg-gray-50 rounded-t-xl">
                    <h3 className="text-lg font-semibold text-gray-800">{selectedChat.name}</h3>
                    <span className="text-sm text-green-600 font-medium flex items-center">
                        <CornerUpLeft className='w-4 h-4 mr-1' /> Listing ID: {selectedChat.listingId}
                    </span>
                </div>

                {/* Message Display Area */}
                <div className="flex-grow overflow-y-auto p-6 space-y-3 flex flex-col bg-gray-100">
                    {messages.map(msg => (
                        <MessageBubble key={msg.id} msg={msg} />
                    ))}
                    <div ref={messagesEndRef} />
                </div>
                
                {/* Message Input Area */}
                <form onSubmit={sendMessage} className="p-4 border-t border-gray-200 bg-white flex items-center">
                    
                    {/* Attachment Button */}
                    <label htmlFor="file-upload" className="cursor-pointer p-3 text-gray-500 hover:text-green-700 transition duration-150">
                        <Paperclip className="w-6 h-6" />
                        <input id="file-upload" type="file" className="hidden" onChange={handleFileChange} />
                    </label>

                    {/* Input Field */}
                    <input
                        type="text"
                        value={messageInput}
                        onChange={(e) => setMessageInput(e.target.value)}
                        placeholder={attachment ? `Sending file: ${attachment.name}` : "Type your message or counter-offer..."}
                        className="flex-grow p-3 border border-gray-300 rounded-lg mx-3 focus:ring-green-500 focus:border-green-500"
                        disabled={attachment && !messageInput.trim()} // Prevent sending only attachment name without text
                    />
                    
                    {/* Send Button */}
                    <button
                        type="submit"
                        disabled={!messageInput.trim() && !attachment}
                        className="bg-green-600 hover:bg-green-700 text-white p-3 rounded-lg transition duration-150 disabled:bg-gray-400 disabled:cursor-not-allowed"
                    >
                        <Send className="w-6 h-6" />
                    </button>
                </form>

            </div>
        </div>
    );
};

export default Chat;