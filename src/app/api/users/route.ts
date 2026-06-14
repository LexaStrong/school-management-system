import { NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getAuthUser, unauthorized, forbidden } from '@/lib/auth';

// GET /api/users — admin only, list all users
export async function GET(request: NextRequest) {
  try {
    const authUser = getAuthUser(request);
    if (!authUser) return unauthorized();
    if (authUser.role !== 'admin') return forbidden();

    const { searchParams } = request.nextUrl;
    const role = searchParams.get('role');

    const users = await prisma.user.findMany({
      where: role ? { role } : undefined,
      select: {
        id: true, email: true, role: true,
        firstName: true, lastName: true,
        phone: true, avatarUrl: true, isActive: true,
        createdAt: true,
      },
      orderBy: { createdAt: 'desc' },
    });

    return Response.json({ success: true, users });
  } catch (error) {
    console.error('[GET /api/users]', error);
    return Response.json({ success: false, message: 'Internal server error' }, { status: 500 });
  }
}

// PATCH /api/users/[id] — toggle active, update role etc.
// Note: this is collection-level; individual user updates are at /api/users/[id]
