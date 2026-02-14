const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const http = require('http');
const socketIo = require('socket.io');
const path = require('path');

// Import routes
const authRoutes = require('./routes/auth');
const matchRoutes = require('./routes/match');

// Initialize express app
const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

// MongoDB connection URI
const MONGODB_URI = 'mongodb://localhost:27017/bondbridge';

// Connect to MongoDB
mongoose.connect(MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
  .then(() => console.log('✓ Connected to MongoDB'))
  .catch(err => {
    console.error('✗ MongoDB connection error:', err);
    process.exit(1);
  });

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

// Serve static files from frontend
app.use(express.static(path.join(__dirname, '../frontend')));

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/match', matchRoutes);

// Root route
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

// Socket.io for real-time chat
const activeUsers = new Map();

io.on('connection', (socket) => {
  console.log('New user connected:', socket.id);

  // User joins with their userId
  socket.on('user-join', (userId) => {
    activeUsers.set(userId, socket.id);
    console.log('User joined:', userId, 'Socket ID:', socket.id);
  });

  // Join private chat room
  socket.on('join-room', (data) => {
    const { userId, partnerId } = data;
    const roomId = [userId, partnerId].sort().join('_');
    socket.join(roomId);
    console.log('User joined room:', roomId);
    
    // Notify user joined
    socket.to(roomId).emit('user-joined', { userId });
  });

  // Handle private messages
  socket.on('send-message', (data) => {
    const { userId, partnerId, message, timestamp } = data;
    const roomId = [userId, partnerId].sort().join('_');
    
    // Send message to both users in the room
    io.to(roomId).emit('receive-message', {
      sender: userId,
      message,
      timestamp,
      senderName: data.senderName || 'User'
    });
  });

  // Handle typing indicator
  socket.on('typing', (data) => {
    const { userId, partnerId } = data;
    const roomId = [userId, partnerId].sort().join('_');
    socket.to(roomId).emit('user-typing', { userId });
  });

  // Handle user disconnection
  socket.on('disconnect', () => {
    let disconnectedUserId = null;
    for (let [userId, sockId] of activeUsers.entries()) {
      if (sockId === socket.id) {
        disconnectedUserId = userId;
        activeUsers.delete(userId);
        break;
      }
    }
    console.log('User disconnected:', disconnectedUserId || socket.id);
  });

  // Leave room
  socket.on('leave-room', (data) => {
    const { userId, partnerId } = data;
    const roomId = [userId, partnerId].sort().join('_');
    socket.leave(roomId);
    console.log('User left room:', roomId);
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: 'Internal server error',
    error: err.message
  });
});

// Start server
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`\n🚀 BondBridge AI Server is running on http://localhost:${PORT}`);
  console.log(`📊 API Base URL: http://localhost:${PORT}/api`);
  console.log(`💬 WebSocket running on ws://localhost:${PORT}\n`);
});

module.exports = { app, io };
