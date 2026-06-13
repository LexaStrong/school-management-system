import { Response, NextFunction } from 'express';
import { AuthRequest } from '../middleware/auth';
import * as financeService from '../services/finance.service';

export const getPayments = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { search, status } = req.query;
    const data = await financeService.getPayments(search as string, status as string);
    res.json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

export const createPayment = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const data = await financeService.createPayment(req.body, req.user!.id);
    res.status(201).json({ success: true, data, message: 'Payment recorded successfully' });
  } catch (error: any) {
    if (error.message.includes('not found')) {
      return res.status(404).json({ success: false, message: error.message });
    }
    next(error);
  }
};

export const getFeeStructures = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const data = await financeService.getFeeStructures();
    res.json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

export const createFeeStructure = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const data = await financeService.createFeeStructure(req.body);
    res.status(201).json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

export const getExpenses = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const data = await financeService.getExpenses();
    res.json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

export const createExpense = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const data = await financeService.createExpense(req.body, req.user!.id);
    res.status(201).json({ success: true, data });
  } catch (error) {
    next(error);
  }
};
