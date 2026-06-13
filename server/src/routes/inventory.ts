import { Router } from 'express';
import { authenticate, authorize } from '../middleware/auth';
import * as inventoryController from '../controllers/inventory.controller';

const router = Router();

router.get('/', authenticate, authorize('admin'), inventoryController.getInventoryItems);
router.post('/', authenticate, authorize('admin'), inventoryController.createInventoryItem);

export { router as inventoryRouter };
