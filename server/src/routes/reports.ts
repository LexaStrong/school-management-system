import { Router } from 'express';
import { authenticate } from '../middleware/auth';
import * as reportController from '../controllers/report.controller';

const router = Router();

router.get('/:studentId', authenticate, reportController.getReport);

export { router as reportRouter };
