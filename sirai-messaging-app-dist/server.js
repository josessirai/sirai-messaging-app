const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = socketIo(server);

// Serve static files from public directory
app.use(express.static(path.join(__dirname, 'public')));

// Store connected users
let users = {};
let messages = [];

// Handle socket connections
io.on('connection', (socket) => {
    console.log('New user connected:', socket.id);

    // Handle user joining
    socket.on('join', (username) => {
        users[socket.id] = username;
        socket.broadcast.emit('user joined', username);
        
        // Send existing messages to new user
        socket.emit('message history', messages);
        
        // Send current users list
        io.emit('users update', Object.values(users));
        
        console.log(`${username} joined the chat`);
    });

    // Handle new messages
    socket.on('chat message', (data) => {
        const messageData = {
            id: Date.now(),
            username: users[socket.id],
            message: data.message,
            timestamp: new Date().toLocaleTimeString()
        };
        
        messages.push(messageData);
        
        // Keep only last 100 messages
        if (messages.length > 100) {
            messages = messages.slice(-100);
        }
        
        // Broadcast message to all users
        io.emit('chat message', messageData);
    });

    // Handle user typing
    socket.on('typing', () => {
        socket.broadcast.emit('user typing', users[socket.id]);
    });

    socket.on('stop typing', () => {
        socket.broadcast.emit('user stop typing', users[socket.id]);
    });

    // Handle disconnection
    socket.on('disconnect', () => {
        const username = users[socket.id];
        if (username) {
            delete users[socket.id];
            socket.broadcast.emit('user left', username);
            io.emit('users update', Object.values(users));
            console.log(`${username} left the chat`);
        }
    });
});

// Start server
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`Sirai messaging app running on port ${PORT}`);
    console.log(`Visit http://localhost:${PORT} to start chatting!`);
});
