import { Request, Response, NextFunction } from 'express';
import { prisma } from '../lib/prisma';
import * as authService from '../services/auth.service';
import { sendPasswordResetEmail } from '../services/emailService';
import { AuthRequest } from '../middleware/auth';

export const register = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email, password, firstName, lastName } = req.body;
    if (!email || !password || !firstName || !lastName) {
      return res.status(400).json({ success: false, message: 'Missing required fields' });
    }
    const result = await authService.registerUser(req.body);
    res.status(201).json({ success: true, data: result });
  } catch (err: any) {
    if (err.message === 'Email already exists') {
      return res.status(409).json({ success: false, message: err.message });
    }
    next(err);
  }
};

export const login = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await authService.loginUser(req.body);
    if (result.requiresTwoFa) {
      return res.json({ success: true, data: { requiresTwoFa: true, userId: result.userId } });
    }
    res.json({ success: true, data: result });
  } catch (err: any) {
    if (err.message === 'Invalid credentials' || err.message === 'Account is deactivated' || err.message === 'Invalid 2FA code') {
      return res.status(401).json({ success: false, message: err.message });
    }
    next(err);
  }
};

export const getMe = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const user = await prisma.user.findUnique({ where: { id: req.user?.id } });
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });
    res.json({ success: true, data: authService.sanitizeUser(user) });
  } catch (err) {
    next(err);
  }
};

export const logout = (req: Request, res: Response) => {
  res.json({ success: true, message: 'Logged out' });
};

export const forgotPassword = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email } = req.body;
    if (!email) return res.status(400).json({ success: false, message: 'Email is required' });

    try {
      const token = await authService.generatePasswordResetToken(email);
      await sendPasswordResetEmail(email, token);
    } catch (err) {
      // Ignore user not found to prevent email enumeration
    }

    res.json({ success: true, message: 'If the email exists, a password reset link has been sent' });
  } catch (err) {
    next(err);
  }
};

export const resetPassword = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { token, newPassword, email } = req.body;
    if (!token || !newPassword || !email) {
      return res.status(400).json({ success: false, message: 'Missing fields' });
    }

    await authService.resetPassword(token, newPassword, email);
    res.json({ success: true, message: 'Password reset successfully' });
  } catch (err: any) {
    if (err.message === 'Invalid or expired token' || err.message === 'User not found') {
      return res.status(400).json({ success: false, message: err.message });
    }
    next(err);
  }
};

export const enableTwoFa = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    if (!req.user) return res.status(401).json({ success: false, message: 'Unauthorized' });
    const result = await authService.generateTwoFaSecret(req.user.id);
    res.json({ success: true, data: result });
  } catch (err) {
    next(err);
  }
};

export const verifyTwoFa = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    if (!req.user) return res.status(401).json({ success: false, message: 'Unauthorized' });
    const { code } = req.body;
    if (!code) return res.status(400).json({ success: false, message: 'Code is required' });
    
    await authService.verifyTwoFa(req.user.id, code);
    res.json({ success: true, message: '2FA enabled successfully' });
  } catch (err: any) {
    if (err.message === 'Invalid 2FA code') {
      return res.status(400).json({ success: false, message: err.message });
    }
    next(err);
  }
};
