import { NextRequest } from 'next/server';
import bcrypt from 'bcryptjs';
import { prisma } from '@/lib/prisma';
import { signToken } from '@/lib/auth';

// POST /api/auth/register
export async function POST(request: NextRequest) {
  try {
    const { email, password, firstName, lastName, role = 'admin' } = await request.json();

    if (!email || !password || !firstName || !lastName) {
      return Response.json(
        { success: false, message: 'Email, password, first name and last name are required' },
        { status: 400 }
      );
    }

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return Response.json(
        { success: false, message: 'Email already in use' },
        { status: 409 }
      );
    }

    const passwordHash = await bcrypt.hash(password, 12);

    const user = await prisma.user.create({
      data: { email, passwordHash, firstName, lastName, role },
      select: { id: true, email: true, role: true, firstName: true, lastName: true, avatarUrl: true },
    });

    const token = signToken({ id: user.id, email: user.email, role: user.role });

    return Response.json({ success: true, token, user }, { status: 201 });
  } catch (error) {
    console.error('[POST /api/auth/register]', error);
    return Response.json({ success: false, message: 'Internal server error' }, { status: 500 });
  }
}
