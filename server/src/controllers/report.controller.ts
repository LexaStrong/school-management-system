import { Response, NextFunction, Request } from 'express';
import * as reportService from '../services/report.service';

export const getReport = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { studentId } = req.params;
    const { term, academicYear } = req.query;
    const data = await reportService.getReport(studentId as string, term as string, academicYear as string);
    res.json({ success: true, data });
  } catch (error: any) {
    if (error.message === 'Student not found') return res.status(404).json({ success: false, message: error.message });
    next(error);
  }
};
