import { Router } from 'express';
import { authenticate } from '../middleware/auth';
import * as teacherController from '../controllers/teacher.controller';

const router = Router();

router.get('/', authenticate, teacherController.getTeachers);

export { router as teacherRouter };
