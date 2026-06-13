import { Router } from 'express';
import { authenticate, authorize } from '../middleware/auth';
import * as operationsController from '../controllers/operations.controller';

const router = Router();

router.get('/transport/routes', authenticate, operationsController.getTransportRoutes);
router.post('/transport/routes', authenticate, authorize('admin'), operationsController.createTransportRoute);
router.get('/hostels', authenticate, operationsController.getHostels);
router.post('/hostels', authenticate, authorize('admin'), operationsController.createHostel);

export { router as operationsRouter };
