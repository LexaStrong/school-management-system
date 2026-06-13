import { Response, NextFunction } from 'express';
import { AuthRequest } from '../middleware/auth';
import * as timetableService from '../services/timetable.service';

export const getTimetableSlots = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const data = await timetableService.getTimetableSlots(req.query.classId as string);
    res.json({ success: true, data });
  } catch (error: any) {
    if (error.message === 'classId is required') return res.status(400).json({ success: false, message: error.message });
    next(error);
  }
};

export const createTimetableSlot = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const data = await timetableService.createTimetableSlot(req.body);
    res.status(201).json({ success: true, data });
  } catch (error) { next(error); }
};
