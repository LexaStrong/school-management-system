import { NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getAuthUser, unauthorized, forbidden } from '@/lib/auth';

// GET /api/students/[id]
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const authUser = getAuthUser(request);
    if (!authUser) return unauthorized();
    if (!['admin', 'teacher'].includes(authUser.role)) return forbidden();

    const { id } = await params;

    const student = await prisma.student.findUnique({
      where: { id },
      include: {
        user: { select: { id: true, email: true, firstName: true, lastName: true, avatarUrl: true, phone: true } },
        currentClass: { select: { id: true, name: true, gradeLevel: true } },
        guardians: true,
        grades: {
          include: { assessment: { select: { title: true, type: true, maxScore: true } } },
          orderBy: { gradedAt: 'desc' },
          take: 10,
        },
        attendance: {
          orderBy: { date: 'desc' },
          take: 20,
        },
      },
    });

    if (!student) {
      return Response.json({ success: false, message: 'Student not found' }, { status: 404 });
    }

    return Response.json({ success: true, student });
  } catch (error) {
    console.error('[GET /api/students/[id]]', error);
    return Response.json({ success: false, message: 'Internal server error' }, { status: 500 });
  }
}

// PUT /api/students/[id]
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const authUser = getAuthUser(request);
    if (!authUser) return unauthorized();
    if (authUser.role !== 'admin') return forbidden();

    const { id } = await params;
    const body = await request.json();

    const { gender, dateOfBirth, address, city, region, bloodGroup,
      medicalConditions, emergencyContactName, emergencyContactPhone,
      currentClassId, status } = body;

    const student = await prisma.student.update({
      where: { id },
      data: {
        gender: gender ?? undefined,
        dateOfBirth: dateOfBirth ? new Date(dateOfBirth) : undefined,
        address: address ?? undefined,
        city: city ?? undefined,
        region: region ?? undefined,
        bloodGroup: bloodGroup ?? undefined,
        medicalConditions: medicalConditions ?? undefined,
        emergencyContactName: emergencyContactName ?? undefined,
        emergencyContactPhone: emergencyContactPhone ?? undefined,
        currentClassId: currentClassId ?? undefined,
        status: status ?? undefined,
      },
      include: {
        user: { select: { id: true, email: true, firstName: true, lastName: true } },
        currentClass: { select: { id: true, name: true } },
      },
    });

    return Response.json({ success: true, student });
  } catch (error) {
    console.error('[PUT /api/students/[id]]', error);
    return Response.json({ success: false, message: 'Internal server error' }, { status: 500 });
  }
}

// DELETE /api/students/[id] — soft delete (set status to 'transferred')
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const authUser = getAuthUser(request);
    if (!authUser) return unauthorized();
    if (authUser.role !== 'admin') return forbidden();

    const { id } = await params;

    await prisma.student.update({
      where: { id },
      data: { status: 'transferred' },
    });

    return Response.json({ success: true, message: 'Student record archived' });
  } catch (error) {
    console.error('[DELETE /api/students/[id]]', error);
    return Response.json({ success: false, message: 'Internal server error' }, { status: 500 });
  }
}
