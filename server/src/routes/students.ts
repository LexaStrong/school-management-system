import { Router } from 'express';
import { authenticate, authorize } from '../middleware/auth';
import * as studentController from '../controllers/student.controller';

const router = Router();

router.get('/', authenticate, authorize('admin', 'teacher'), studentController.getStudents);
router.post('/', authenticate, authorize('admin', 'teacher'), studentController.createStudent);
router.get('/attendance', authenticate, studentController.getAttendance);
router.post('/attendance', authenticate, studentController.saveAttendance);
router.get('/:id', authenticate, studentController.getStudentById);

export { router as studentRouter };
