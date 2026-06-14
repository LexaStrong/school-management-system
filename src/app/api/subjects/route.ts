import { NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getAuthUser, unauthorized, forbidden } from '@/lib/auth';

// GET /api/subjects
export async function GET(request: NextRequest) {
  try {
    const authUser = getAuthUser(request);
    if (!authUser) return unauthorized();

    const subjects = await prisma.subject.findMany({
      orderBy: [{ department: 'asc' }, { name: 'asc' }],
    });

    return Response.json({ success: true, subjects });
  } catch (error) {
    console.error('[GET /api/subjects]', error);
    return Response.json({ success: false, message: 'Internal server error' }, { status: 500 });
  }
}

// POST /api/subjects
export async function POST(request: NextRequest) {
  try {
    const authUser = getAuthUser(request);
    if (!authUser) return unauthorized();
    if (authUser.role !== 'admin') return forbidden();

    const { name, code, department, creditHours } = await request.json();

    if (!name || !code) {
      return Response.json(
        { success: false, message: 'name and code are required' },
        { status: 400 }
      );
    }

    const existing = await prisma.subject.findUnique({ where: { code } });
    if (existing) {
      return Response.json(
        { success: false, message: `Subject with code ${code} already exists.` },
        { status: 400 }
      );
    }

    const newSubject = await prisma.subject.create({
      data: { 
        name, 
        code, 
        department: department || null, 
        creditHours: creditHours ? parseFloat(creditHours) : 1.0 
      },
    });

    return Response.json({ success: true, subject: newSubject }, { status: 201 });
  } catch (error) {
    console.error('[POST /api/subjects]', error);
    return Response.json({ success: false, message: 'Internal server error' }, { status: 500 });
  }
}
