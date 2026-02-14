import 'reflect-metadata';
import 'express-async-errors';
import express, { Application } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import compression from 'compression';
import cookieParser from 'cookie-parser';
import { createServer } from 'http';
import config from './config/env';
import { initializeDatabase } from './config/database';
import { errorHandler, notFoundHandler } from './middleware/error.middleware';
import logger from './utils/logger';

// Import routes
import authRoutes from './modules/auth/auth.routes';
import userRoutes from './modules/users/user.routes';
import instituteRoutes from './modules/institutes/institute.routes';
import batchRoutes from './modules/batches/batch.routes';

// Create Express app
const app: Application = express();
const server = createServer(app);

// Security middleware
app.use(helmet());
app.use(cors({
  origin: config.CORS_ORIGIN,
  credentials: true,
}));

// Body parsing middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Compression middleware
app.use(compression());

// Logging middleware
if (config.NODE_ENV !== 'test') {
  app.use(morgan('combined', {
    stream: {
      write: (message: string) => logger.info(message.trim()),
    },
  }));
}

// Health check endpoint
app.get('/health', (_req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    environment: config.NODE_ENV,
  });
});

// API routes
app.get(`/api/${config.API_VERSION}`, (_req, res) => {
  res.json({
    message: 'GradeGleam API',
    version: config.API_VERSION,
    documentation: `/api/${config.API_VERSION}/docs`,
  });
});

// Mount API routes
app.use(`/api/${config.API_VERSION}/auth`, authRoutes);
app.use(`/api/${config.API_VERSION}/users`, userRoutes);
app.use(`/api/${config.API_VERSION}/institutes`, instituteRoutes);
app.use(`/api/${config.API_VERSION}/batches`, batchRoutes);
// app.use(`/api/${config.API_VERSION}/tests`, testRoutes);
// app.use(`/api/${config.API_VERSION}/submissions`, submissionRoutes);
// app.use(`/api/${config.API_VERSION}/notifications`, notificationRoutes);
// app.use(`/api/${config.API_VERSION}/reports`, reportRoutes);
// app.use(`/api/${config.API_VERSION}/files`, fileRoutes);

// Error handling
app.use(notFoundHandler);
app.use(errorHandler);

// Initialize application
const startServer = async (): Promise<void> => {
  try {
    // Initialize database
    await initializeDatabase();
    logger.info('✅ Database connected successfully');

    // Create logs directory
    const fs = require('fs');
    if (!fs.existsSync('logs')) {
      fs.mkdirSync('logs');
    }

    // Start server
    server.listen(config.PORT, () => {
      logger.info(`🚀 Server running on port ${config.PORT}`);
      logger.info(`📊 Environment: ${config.NODE_ENV}`);
      logger.info(`🔗 API Base: http://localhost:${config.PORT}/api/${config.API_VERSION}`);
    });
  } catch (error) {
    logger.error('❌ Failed to start server:', error);
    process.exit(1);
  }
};

// Handle unhandled promise rejections
process.on('unhandledRejection', (reason: Error) => {
  logger.error('Unhandled Promise Rejection:', reason);
  process.exit(1);
});

// Handle uncaught exceptions
process.on('uncaughtException', (error: Error) => {
  logger.error('Uncaught Exception:', error);
  process.exit(1);
});

// Graceful shutdown
process.on('SIGTERM', () => {
  logger.info('SIGTERM received. Shutting down gracefully...');
  server.close(() => {
    logger.info('Process terminated');
    process.exit(0);
  });
});

// Start the server
startServer();

export { app, server };
