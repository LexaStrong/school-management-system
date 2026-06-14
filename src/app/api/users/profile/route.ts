import { NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getAuthUser, unauthorized } from '@/lib/auth';

export async function PUT(request: NextRequest) {
  try {
    const authUser = getAuthUser(request);
    if (!authUser) return unauthorized();

    const body = await request.json();
    const { firstName, lastName, avatarUrl } = body;

    const updatedUser = await prisma.user.update({
      where: { id: authUser.id },
      data: {
        firstName: firstName || undefined,
        lastName: lastName || undefined,
        avatarUrl: avatarUrl !== undefined ? avatarUrl : undefined,
      },
      select: {
        id: true,
        email: true,
        firstName: true,
        lastName: true,
        role: true,
        avatarUrl: true,
      }
    });

    return Response.json({ success: true, user: updatedUser });
  } catch (error) {
    console.error('[PUT /api/users/profile]', error);
    return Response.json({ success: false, message: 'Internal server error' }, { status: 500 });
  }
}
