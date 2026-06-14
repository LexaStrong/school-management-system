import { NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getAuthUser, unauthorized, forbidden } from '@/lib/auth';

// GET /api/attendance
export async function GET(request: NextRequest) {
  try {
    const authUser = getAuthUser(request);
    if (!authUser) return unauthorized();
    
    // Students/parents can only see their own attendance. Teachers/Admins can query class attendance.
    const { searchParams } = request.nextUrl;
    const classId = searchParams.get('classId');
    const studentId = searchParams.get('studentId');
    const dateStr = searchParams.get('date');
    
    const where: any = {};
    if (classId) where.classId = classId;
    if (studentId) where.studentId = studentId;
    
    if (dateStr) {
      const date = new Date(dateStr);
      // set to beginning and end of the day for filtering
      const startOfDay = new Date(date.setHours(0,0,0,0));
      const endOfDay = new Date(date.setHours(23,59,59,999));
      where.date = { gte: startOfDay, lte: endOfDay };
    }

    // Role-based restrictions
    if (authUser.role === 'student') {
      const student = await prisma.student.findUnique({ where: { userId: authUser.id } });
      if (!student) return Response.json({ success: false, message: 'Student profile not found' }, { status: 404 });
      where.studentId = student.id;
    } else if (authUser.role === 'parent') {
      const guardian = await prisma.guardian.findUnique({ where: { userId: authUser.id } });
      if (!guardian) return Response.json({ success: false, message: 'Guardian profile not found' }, { status: 404 });
      where.studentId = guardian.studentId;
    }

    const attendance = await prisma.attendance.findMany({
      where,
      orderBy: { date: 'desc' },
      include: {
        student: { select: { user: { select: { firstName: true, lastName: true, avatarUrl: true } } } },
        class: { select: { name: true } },
      }
    });

    return Response.json({ success: true, attendance });
  } catch (error) {
    console.error('[GET /api/attendance]', error);
    return Response.json({ success: false, message: 'Internal server error' }, { status: 500 });
  }
}

// POST /api/attendance - Bulk mark attendance for a class
export async function POST(request: NextRequest) {
  try {
    const authUser = getAuthUser(request);
    if (!authUser) return unauthorized();
    if (!['admin', 'teacher'].includes(authUser.role)) return forbidden();

    const { classId, date, records } = await request.json();
    // records should be an array: { studentId, status, notes }

    if (!classId || !date || !records || !Array.isArray(records)) {
      return Response.json({ success: false, message: 'classId, date, and records array are required' }, { status: 400 });
    }

    const targetDate = new Date(date);

    // Using transaction to upsert multiple records
    const operations = records.map((record: any) => {
      return prisma.attendance.upsert({
        where: {
          studentId_date_period: {
            studentId: record.studentId,
            date: targetDate,
            period: record.period || 'daily'
          }
        },
        update: {
          status: record.status,
          notes: record.notes,
          markedBy: authUser.id,
        },
        create: {
          studentId: record.studentId,
          classId: classId,
          date: targetDate,
          status: record.status,
          period: record.period || 'daily',
          notes: record.notes,
          markedBy: authUser.id,
        }
      });
    });

    await prisma.$transaction(operations);

    return Response.json({ success: true, message: 'Attendance recorded successfully' }, { status: 201 });
  } catch (error) {
    console.error('[POST /api/attendance]', error);
    return Response.json({ success: false, message: 'Internal server error' }, { status: 500 });
  }
}
