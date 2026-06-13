import { Response, NextFunction } from 'express';
import { AuthRequest } from '../middleware/auth';
import * as inventoryService from '../services/inventory.service';

export const getInventoryItems = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const data = await inventoryService.getInventoryItems(req.query.category as string);
    res.json({ success: true, data });
  } catch (error) { next(error); }
};

export const createInventoryItem = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const data = await inventoryService.createInventoryItem(req.body);
    res.status(201).json({ success: true, data });
  } catch (error) { next(error); }
};
