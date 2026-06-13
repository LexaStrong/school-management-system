import { Response, NextFunction } from 'express';
import { AuthRequest } from '../middleware/auth';
import * as assessmentService from '../services/assessment.service';

export const getAssessments = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const data = await assessmentService.getAssessments(req.query.classSubjectId as string);
    res.json({ success: true, data });
  } catch (error) { next(error); }
};

export const createAssessment = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const userId = req.user?.id;
    if (!userId) return res.status(401).json({ success: false, message: 'Unauthorized' });
    const data = await assessmentService.createAssessment(req.body, userId);
    res.status(201).json({ success: true, data });
  } catch (error) { next(error); }
};

export const getAssessmentGrades = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const data = await assessmentService.getAssessmentGrades(req.params.id as string);
    res.json({ success: true, data });
  } catch (error) { next(error); }
};
