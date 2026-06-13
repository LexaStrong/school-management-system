import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { prisma } from '../lib/prisma';
// @ts-expect-error otplib types are outdated
import { authenticator } from 'otplib';
import QRCode from 'qrcode';
import crypto from 'crypto';

const getSecret = () => process.env.JWT_SECRET || 'edumanager-secret-key-change-in-production';
const JWT_EXPIRES_IN = '24h';

export const sanitizeUser = (user: any) => {
  const { passwordHash, twoFaSecret, ...rest } = user;
  return rest;
};

export const registerUser = async (data: any) => {
  const { email, password, firstName, lastName, phone, role } = data;
  
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    throw new Error('Email already exists');
  }

  const hashedPassword = await bcrypt.hash(password, 12);
  
  const newUser = await prisma.user.create({
    data: {
      email,
      passwordHash: hashedPassword,
      role: role || 'student',
      firstName,
      lastName,
      phone,
    }
  });

  const token = jwt.sign({ id: newUser.id, email: newUser.email, role: newUser.role }, getSecret(), { expiresIn: JWT_EXPIRES_IN });
  return { user: sanitizeUser(newUser), token };
};

export const loginUser = async (data: any) => {
  const { email, password, twoFaCode } = data;
  
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    throw new Error('Invalid credentials');
  }

  const isMatch = await bcrypt.compare(password, user.passwordHash);
  if (!isMatch) {
    throw new Error('Invalid credentials');
  }
  
  if (!user.isActive) {
    throw new Error('Account is deactivated');
  }

  if (user.twoFaEnabled) {
    if (!twoFaCode) {
      return { requiresTwoFa: true, userId: user.id };
    }
    
    if (!user.twoFaSecret) {
      throw new Error('2FA secret is not set');
    }

    const isValid = authenticator.verify({ token: twoFaCode, secret: user.twoFaSecret });
    if (!isValid) {
      throw new Error('Invalid 2FA code');
    }
  }
  
  const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, getSecret(), { expiresIn: JWT_EXPIRES_IN });
  return { user: sanitizeUser(user), token };
};

export const generateTwoFaSecret = async (userId: string) => {
  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) throw new Error('User not found');

  const secret = authenticator.generateSecret();
  const otpauth = authenticator.keyuri(user.email, 'EduManager', secret);
  const qrCode = await QRCode.toDataURL(otpauth);

  await prisma.user.update({
    where: { id: userId },
    data: { twoFaSecret: secret },
  });

  return { secret, qrCode };
};

export const verifyTwoFa = async (userId: string, code: string) => {
  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user || !user.twoFaSecret) throw new Error('User or 2FA secret not found');

  const isValid = authenticator.verify({ token: code, secret: user.twoFaSecret });
  if (!isValid) throw new Error('Invalid 2FA code');

  await prisma.user.update({
    where: { id: userId },
    data: { twoFaEnabled: true },
  });

  return { success: true };
};

export const generatePasswordResetToken = async (email: string) => {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) throw new Error('User not found');

  // In a real app we would store the token in the DB with an expiration.
  // For simplicity we can just sign a short-lived JWT.
  const resetToken = jwt.sign({ id: user.id }, getSecret() + user.passwordHash, { expiresIn: '1h' });
  return resetToken;
};

export const resetPassword = async (token: string, newPassword: string, email: string) => {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) throw new Error('User not found');

  try {
    jwt.verify(token, getSecret() + user.passwordHash);
  } catch (err) {
    throw new Error('Invalid or expired token');
  }

  const passwordHash = await bcrypt.hash(newPassword, 12);
  await prisma.user.update({
    where: { id: user.id },
    data: { passwordHash }
  });

  return { success: true };
};
