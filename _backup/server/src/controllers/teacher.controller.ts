import { Response, NextFunction } from 'express';
import { AuthRequest } from '../middleware/auth';
import * as teacherService from '../services/teacher.service';

export const getTeachers = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { search } = req.query;
    const data = await teacherService.getTeachers(search as string);
    res.json({ success: true, data });
  } catch (error) {
    next(error);
  }
};
