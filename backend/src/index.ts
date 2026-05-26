import express from 'express';
import http from 'http';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { env } from './config/env';
import { logger } from './utils/logger';
import { errorHandler } from './middleware/ErrorMiddleware';
import { initSockets } from './sockets/socket';

// Route imports
import authRoutes from './routes/auth';
import chatRoutes from './routes/chat';
import adminRoutes from './routes/admin';

const app = express();
const server = http.createServer(app);

// Initialize Websocket layer
initSockets(server);

// Strict Security Headers configuration
app.use(helmet({
  contentSecurityPolicy: false, // Turned off for easy dev preview, enable in true production env
}));

// CORS Configuration
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));

// Payload parsing
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Standard rate limiter configuration
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many requests from this IP, please try again after 15 minutes' },
});

app.use('/api/', apiLimiter);

// Health check endpoint for Kubernetes / PM2
app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date(),
    uptime: process.uptime(),
  });
});

// Mounting main modular routing segments
app.use('/api/auth', authRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/admin', adminRoutes);

// Global Error Handler Middleware
app.use(errorHandler);

const PORT = env.PORT || 5000;
server.listen(PORT, () => {
  logger.info(`🚀 Production Chatbot API running on port ${PORT} in ${env.NODE_ENV} mode.`);
});
