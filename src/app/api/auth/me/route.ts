import { NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getAuthUser, unauthorized } from '@/lib/auth';

// GET /api/auth/me
export async function GET(request: NextRequest) {
  try {
    const payload = getAuthUser(request);
    if (!payload) return unauthorized();

    const user = await prisma.user.findUnique({
      where: { id: payload.id },
      select: { id: true, email: true, role: true, firstName: true, lastName: true, avatarUrl: true, isActive: true },
    });

    if (!user || !user.isActive) return unauthorized('User not found or inactive');

    return Response.json({ success: true, user });
  } catch (error) {
    console.error('[GET /api/auth/me]', error);
    return Response.json({ success: false, message: 'Internal server error' }, { status: 500 });
  }
}
