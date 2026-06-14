import { NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getAuthUser, unauthorized, forbidden } from '@/lib/auth';

export async function GET(request: NextRequest) {
  try {
    const authUser = getAuthUser(request);
    if (!authUser) return unauthorized();

    const { searchParams } = new URL(request.url);
    const classSubjectId = searchParams.get('classSubjectId');

    const whereClause: any = {};
    if (classSubjectId) {
      whereClause.classSubjectId = classSubjectId;
    }

    const assessments = await prisma.assessment.findMany({
      where: whereClause,
      orderBy: { createdAt: 'desc' },
    });

    return Response.json({ success: true, assessments });
  } catch (error) {
    console.error('[GET /api/assessments]', error);
    return Response.json({ success: false, message: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const authUser = getAuthUser(request);
    if (!authUser || (authUser.role !== 'admin' && authUser.role !== 'teacher')) {
      return forbidden();
    }

    const { classSubjectId, title, type, maxScore, weight, dueDate, description } = await request.json();

    if (!classSubjectId || !title || !type || !maxScore) {
      return Response.json(
        { success: false, message: 'classSubjectId, title, type, and maxScore are required' },
        { status: 400 }
      );
    }

    const assessment = await prisma.assessment.create({
      data: {
        classSubjectId,
        title,
        type,
        maxScore: parseFloat(maxScore),
        weight: weight ? parseFloat(weight) : 100,
        dueDate: dueDate ? new Date(dueDate) : null,
        description,
        createdBy: authUser.id,
      },
    });

    return Response.json({ success: true, assessment }, { status: 201 });
  } catch (error) {
    console.error('[POST /api/assessments]', error);
    return Response.json({ success: false, message: 'Internal server error' }, { status: 500 });
  }
}
