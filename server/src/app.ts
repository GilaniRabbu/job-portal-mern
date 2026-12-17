import express, { Application, Request, Response } from 'express';
import httpStatus from 'http-status';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import morgan from 'morgan';
import router from './app/routes';
import GlobalErrorHandler from './app/middlewares/globalErrorHandler';
import config from './config';

const app: Application = express();

const allowedOrigins = Array.from(
  new Set(
    [
      'https://job-portal-v2.vercel.app',
      config.frontend_url,
      config.env !== 'production' ? 'http://localhost:3000' : undefined,
    ].filter((origin): origin is string => Boolean(origin))
  )
);

export const corsOptions = {
  origin: allowedOrigins,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization', 'Accept'],
  credentials: true, // Allow credentials (cookies, headers)
};

app.set('trust proxy', 1);

// Middleware setup
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true, limit: '1mb' }));
app.use(cors(corsOptions));
app.use(cookieParser());
app.use(express.static('public', { dotfiles: 'ignore' }));

if (config.env !== 'production') {
  app.use(morgan('dev'));
}

// Root route
app.get('/', (req: Request, res: Response) => {
  res.send({
    message: 'Welcome to the API!',
  });
});

// API routes
app.use('/api/v1', router);

// 404 handler
app.use((req: Request, res: Response) => {
  res.status(httpStatus.NOT_FOUND).json({
    success: false,
    message: 'API NOT FOUND!',
    error: {
      path: req.originalUrl,
      message: 'Your requested path is not found!',
    },
  });
});

// Global error handler (handles all errors including Multer, JWT, Zod, etc.)
app.use(GlobalErrorHandler);

export default app;
