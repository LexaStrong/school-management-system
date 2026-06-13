import { Response, NextFunction } from 'express';
import { AuthRequest } from '../middleware/auth';
import * as dashboardService from '../services/dashboard.service';

export const getStats = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const role = req.user?.role;
    const userId = req.user?.id;
    if (!role || !userId) return res.status(401).json({ success: false, message: 'Unauthorized' });

    const data = await dashboardService.getStats(role, userId);
    res.json({ success: true, data });
  } catch (error: any) {
    if (error.message === 'Student/Child profile not found') return res.status(404).json({ success: false, message: error.message });
    next(error);
  }
};
