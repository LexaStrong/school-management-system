import { NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getAuthUser, unauthorized, forbidden } from '@/lib/auth';

export async function GET(request: NextRequest) {
  try {
    const authUser = getAuthUser(request);
    if (!authUser) return unauthorized();

    const { searchParams } = new URL(request.url);
    const assessmentId = searchParams.get('assessmentId');
    const studentId = searchParams.get('studentId');

    const whereClause: any = {};
    if (assessmentId) whereClause.assessmentId = assessmentId;
    if (studentId) whereClause.studentId = studentId;

    const grades = await prisma.grade.findMany({
      where: whereClause,
      include: {
        student: { select: { id: true, user: { select: { firstName: true, lastName: true } } } },
      },
    });

    return Response.json({ success: true, grades });
  } catch (error) {
    console.error('[GET /api/grades]', error);
    return Response.json({ success: false, message: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const authUser = getAuthUser(request);
    if (!authUser || (authUser.role !== 'admin' && authUser.role !== 'teacher')) {
      return forbidden();
    }

    const { assessmentId, grades } = await request.json();

    if (!assessmentId || !Array.isArray(grades)) {
      return Response.json(
        { success: false, message: 'assessmentId and grades array are required' },
        { status: 400 }
      );
    }

    // Process multiple grades via upsert (Prisma doesn't have createMany with upsert, so we loop)
    const results = await Promise.all(
      grades.map(async (g) => {
        return prisma.grade.upsert({
          where: {
            assessmentId_studentId: {
              assessmentId,
              studentId: g.studentId,
            },
          },
          update: {
            score: g.score !== null ? parseFloat(g.score) : null,
            remarks: g.remarks || null,
            gradedBy: authUser.id,
            gradedAt: new Date(),
          },
          create: {
            assessmentId,
            studentId: g.studentId,
            score: g.score !== null ? parseFloat(g.score) : null,
            remarks: g.remarks || null,
            gradedBy: authUser.id,
          },
        });
      })
    );

    return Response.json({ success: true, count: results.length }, { status: 201 });
  } catch (error) {
    console.error('[POST /api/grades]', error);
    return Response.json({ success: false, message: 'Internal server error' }, { status: 500 });
  }
}
