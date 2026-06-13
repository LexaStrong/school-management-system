import { Router } from 'express';
import { authenticate, authorize } from '../middleware/auth';
import * as communicationController from '../controllers/communication.controller';

const router = Router();

router.get('/announcements', authenticate, communicationController.getAnnouncements);
router.post('/announcements', authenticate, authorize('admin', 'teacher'), communicationController.createAnnouncement);
router.get('/messages/:userId', authenticate, communicationController.getMessages);
router.post('/messages', authenticate, communicationController.createMessage);

export { router as communicationRouter };
