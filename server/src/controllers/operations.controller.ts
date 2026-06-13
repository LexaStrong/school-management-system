import { Response, NextFunction } from 'express';
import { AuthRequest } from '../middleware/auth';
import * as operationsService from '../services/operations.service';

export const getTransportRoutes = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const data = await operationsService.getTransportRoutes();
    res.json({ success: true, data });
  } catch (error) { next(error); }
};

export const createTransportRoute = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const data = await operationsService.createTransportRoute(req.body);
    res.status(201).json({ success: true, data });
  } catch (error) { next(error); }
};

export const getHostels = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const data = await operationsService.getHostels();
    res.json({ success: true, data });
  } catch (error) { next(error); }
};

export const createHostel = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const data = await operationsService.createHostel(req.body);
    res.status(201).json({ success: true, data });
  } catch (error) { next(error); }
};
