import { Router } from 'express';
import { authenticate, authorize } from '../middleware/auth';
import * as academicController from '../controllers/academic.controller';

const router = Router();

router.get('/grades', authenticate, authorize('admin', 'teacher'), academicController.getGrades);
router.post('/grades', authenticate, authorize('admin', 'teacher'), academicController.saveGrades);
router.get('/classes', authenticate, academicController.getClasses);
router.get('/class-subjects', authenticate, academicController.getClassSubjects);
router.get('/subjects', authenticate, academicController.getSubjects);

export { router as academicsRouter };
