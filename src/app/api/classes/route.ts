import { NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getAuthUser, unauthorized, forbidden } from '@/lib/auth';

// GET /api/classes
export async function GET(request: NextRequest) {
  try {
    const authUser = getAuthUser(request);
    if (!authUser) return unauthorized();

    const classes = await prisma.class.findMany({
      orderBy: [{ gradeLevel: 'asc' }, { name: 'asc' }],
      include: {
        classTeacher: { select: { id: true, firstName: true, lastName: true } },
        _count: { select: { students: true } },
      },
    });

    return Response.json({ success: true, classes });
  } catch (error) {
    console.error('[GET /api/classes]', error);
    return Response.json({ success: false, message: 'Internal server error' }, { status: 500 });
  }
}

// POST /api/classes
export async function POST(request: NextRequest) {
  try {
    const authUser = getAuthUser(request);
    if (!authUser) return unauthorized();
    if (authUser.role !== 'admin') return forbidden();

    const { name, gradeLevel, section, academicYear, classTeacherId, capacity } = await request.json();

    if (!name || !gradeLevel || !academicYear) {
      return Response.json(
        { success: false, message: 'name, gradeLevel and academicYear are required' },
        { status: 400 }
      );
    }

    const newClass = await prisma.class.create({
      data: { name, gradeLevel, section, academicYear, classTeacherId, capacity: capacity || 40 },
    });

    return Response.json({ success: true, class: newClass }, { status: 201 });
  } catch (error) {
    console.error('[POST /api/classes]', error);
    return Response.json({ success: false, message: 'Internal server error' }, { status: 500 });
  }
}
