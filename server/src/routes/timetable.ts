import { Router } from 'express';
import { authenticate, authorize } from '../middleware/auth';
import * as timetableController from '../controllers/timetable.controller';

const router = Router();

router.get('/', authenticate, timetableController.getTimetableSlots);
router.post('/', authenticate, authorize('admin'), timetableController.createTimetableSlot);

export { router as timetableRouter };
