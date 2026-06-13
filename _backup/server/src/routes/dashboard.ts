import { Router } from 'express';
import { authenticate } from '../middleware/auth';
import * as dashboardController from '../controllers/dashboard.controller';

const router = Router();

router.get('/stats', authenticate, dashboardController.getStats);

export { router as dashboardRouter };
