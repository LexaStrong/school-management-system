import { Response, NextFunction } from 'express';
import { AuthRequest } from '../middleware/auth';
import * as academicService from '../services/academic.service';

export const getGrades = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { classId, subjectId } = req.query;
    const data = await academicService.getGrades(classId as string, subjectId as string);
    res.json({ success: true, data });
  } catch (error: any) {
    if (error.message === 'classId is required') return res.status(400).json({ success: false, message: error.message });
    next(error);
  }
};

export const saveGrades = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { classId, subjectName, grades } = req.body;
    await academicService.saveGrades(classId, subjectName, grades, req.user!.id);
    res.json({ success: true, message: 'Grades saved successfully' });
  } catch (error) {
    next(error);
  }
};

export const getClasses = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const data = await academicService.getClasses();
    res.json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

export const getClassSubjects = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const data = await academicService.getClassSubjects();
    res.json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

export const getSubjects = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const data = await academicService.getSubjects();
    res.json({ success: true, data });
  } catch (error) {
    next(error);
  }
};
