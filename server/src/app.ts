import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';
import rateLimit from 'express-rate-limit';
import { authRouter } from './routes/auth';
import { studentRouter } from './routes/students';
import { academicsRouter } from './routes/academics';
import { financeRouter } from './routes/finance';
import { teacherRouter } from './routes/teachers';
import { timetableRouter } from './routes/timetable';
import { reportRouter } from './routes/reports';
import { dashboardRouter } from './routes/dashboard';
import { communicationRouter } from './routes/communication';
import { userRouter } from './routes/users';
import { assessmentRouter } from './routes/assessments';
import { inventoryRouter } from './routes/inventory';
import { operationsRouter } from './routes/operations';
import { errorHandler } from './middleware/errorHandler';

const app = express();
const PORT = process.env.PORT || 3001;

// Global Rate Limiting
const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 1000, // Limit each IP to 1000 requests per windowMs
  message: 'Too many requests from this IP, please try again after 15 minutes',
  standardHeaders: true,
  legacyHeaders: false,
});

// Middleware
app.use(globalLimiter);
app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173', credentials: true }));
app.use(morgan('dev'));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString(), version: '1.0.0' });
});

// Routes
app.use('/api/auth', authRouter);
app.use('/api/students', studentRouter);
app.use('/api/academics', academicsRouter);
app.use('/api/finance', financeRouter);
app.use('/api/teachers', teacherRouter);
app.use('/api/timetable', timetableRouter);
app.use('/api/reports', reportRouter);
app.use('/api/dashboard', dashboardRouter);
app.use('/api/communication', communicationRouter);
app.use('/api/users', userRouter);
app.use('/api/assessments', assessmentRouter);
app.use('/api/inventory', inventoryRouter);
app.use('/api/operations', operationsRouter);

// Error handler
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});

export default app;
