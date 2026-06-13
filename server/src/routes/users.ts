import { Router } from 'express';
import { authenticate, authorize } from '../middleware/auth';
import * as userController from '../controllers/user.controller';

const router = Router();

router.get('/', authenticate, authorize('admin'), userController.getUsers);
router.patch('/:id', authenticate, authorize('admin'), userController.updateUser);

export { router as userRouter };
