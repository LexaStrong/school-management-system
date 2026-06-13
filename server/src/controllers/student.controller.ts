import { Response, NextFunction } from 'express';
import { AuthRequest } from '../middleware/auth';
import * as studentService from '../services/student.service';

export const getStudents = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { search, status, class: className, page, limit } = req.query;
    const result = await studentService.getStudents({ search, status, className }, { page, limit });
    res.json({ success: true, ...result });
  } catch (error) {
    next(error);
  }
};

export const createStudent = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const student = await studentService.createStudent(req.body);
    res.status(201).json({ success: true, data: student });
  } catch (error: any) {
    if (error.message === 'First name and last name are required') {
      return res.status(400).json({ success: false, message: error.message });
    }
    next(error);
  }
};

export const getAttendance = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { classId, date } = req.query;
    const data = await studentService.getAttendance(classId as string, date as string);
    res.json({ success: true, data });
  } catch (error: any) {
    if (error.message.includes('required')) return res.status(400).json({ success: false, message: error.message });
    next(error);
  }
};

export const saveAttendance = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { classId, date, attendance } = req.body;
    const markedBy = req.user?.id;
    if (!markedBy) return res.status(401).json({ success: false, message: 'Unauthorized' });

    await studentService.saveAttendance(classId, date, attendance, markedBy);
    res.json({ success: true, message: 'Attendance saved successfully' });
  } catch (error) {
    next(error);
  }
};

export const getStudentById = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const data = await studentService.getStudentById(req.params.id as string);
    res.json({ success: true, data });
  } catch (error: any) {
    if (error.message === 'Student not found') return res.status(404).json({ success: false, message: error.message });
    next(error);
  }
};
