import { Router } from 'express';
import { authenticate, authorize } from '../middleware/auth';
import * as assessmentController from '../controllers/assessment.controller';

const router = Router();

router.get('/', authenticate, assessmentController.getAssessments);
router.post('/', authenticate, authorize('admin', 'teacher'), assessmentController.createAssessment);
router.get('/:id/grades', authenticate, assessmentController.getAssessmentGrades);

export { router as assessmentRouter };
