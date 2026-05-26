import { Server as SocketIOServer } from 'socket.io';
import { Server as HTTPServer } from 'http';
import jwt from 'jsonwebtoken';
import { env } from '../config/env';
import { logger } from '../utils/logger';

export function initSockets(server: HTTPServer) {
  const io = new SocketIOServer(server, {
    cors: {
      origin: '*',
      methods: ['GET', 'POST'],
    },
  });

  // Simple token authentication middleware for Socket.IO
  io.use((socket, next) => {
    const token = socket.handshake.auth.token || socket.handshake.headers['authorization'];
    if (!token) {
      return next(new Error('Authentication error: Token missing'));
    }

    try {
      const actualToken = token.startsWith('Bearer ') ? token.split(' ')[1] : token;
      const decoded = jwt.verify(actualToken, env.JWT_SECRET) as any;
      socket.data.user = decoded;
      next();
    } catch (err) {
      return next(new Error('Authentication error: Token invalid'));
    }
  });

  io.on('connection', (socket) => {
    const user = socket.data.user;
    logger.info(`Socket connected: ${socket.id} (User: ${user.email})`);

    // Join room unique to user for multi-device notifications
    socket.join(`user:${user.userId}`);

    // Broadcast online status
    socket.broadcast.emit('user:online', { userId: user.userId, name: user.name });

    // Handle typing indicators
    socket.on('typing:start', (data: { conversationId: string }) => {
      socket.to(`user:${user.userId}`).emit('typing:status', {
        conversationId: data.conversationId,
        userId: user.userId,
        name: user.name,
        isTyping: true,
      });
      // Optionally forward typing status to conversation rooms in team collab mode
      socket.broadcast.emit('typing:status', {
        conversationId: data.conversationId,
        userId: user.userId,
        name: user.name,
        isTyping: true,
      });
    });

    socket.on('typing:stop', (data: { conversationId: string }) => {
      socket.broadcast.emit('typing:status', {
        conversationId: data.conversationId,
        userId: user.userId,
        name: user.name,
        isTyping: false,
      });
    });

    socket.on('disconnect', () => {
      logger.info(`Socket disconnected: ${socket.id}`);
      socket.broadcast.emit('user:offline', { userId: user.userId });
    });
  });

  return io;
}
