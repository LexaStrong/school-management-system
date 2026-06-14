import { NextRequest } from 'next/server';
import bcrypt from 'bcryptjs';
import { prisma } from '@/lib/prisma';
import { getAuthUser, unauthorized, forbidden } from '@/lib/auth';

// GET /api/students — list (admin + teacher)
export async function GET(request: NextRequest) {
  try {
    const user = getAuthUser(request);
    if (!user) return unauthorized();
    if (!['admin', 'teacher'].includes(user.role)) return forbidden();

    const { searchParams } = request.nextUrl;
    const search = searchParams.get('search') || '';
    const classId = searchParams.get('classId') || '';
    const status = searchParams.get('status') || '';
    const page = parseInt(searchParams.get('page') || '1', 10);
    const limit = parseInt(searchParams.get('limit') || '20', 10);
    const skip = (page - 1) * limit;

    const where: any = {};
    
    if (search) {
      where.OR = [
        { admissionNumber: { contains: search, mode: 'insensitive' as const } },
        { user: { firstName: { contains: search, mode: 'insensitive' as const } } },
        { user: { lastName: { contains: search, mode: 'insensitive' as const } } },
        { user: { email: { contains: search, mode: 'insensitive' as const } } },
      ];
    }
    
    if (classId) {
      where.currentClassId = classId;
    }
    
    if (status) {
      where.status = status;
    }

    const [students, total] = await Promise.all([
      prisma.student.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: {
          user: { select: { id: true, email: true, firstName: true, lastName: true, avatarUrl: true } },
          currentClass: { select: { id: true, name: true } },
        },
      }),
      prisma.student.count({ where }),
    ]);

    return Response.json({ success: true, students, total, page, limit });
  } catch (error) {
    console.error('[GET /api/students]', error);
    return Response.json({ success: false, message: 'Internal server error' }, { status: 500 });
  }
}

// POST /api/students — create new student (admin only)
export async function POST(request: NextRequest) {
  try {
    const authUser = getAuthUser(request);
    if (!authUser) return unauthorized();
    if (authUser.role !== 'admin') return forbidden();

    const body = await request.json();
    const {
      firstName, lastName, email, admissionNumber,
      gender, dateOfBirth, address, city,
      guardianName, guardianPhone, guardianRelation,
    } = body;

    if (!firstName || !lastName) {
      return Response.json(
        { success: false, message: 'firstName and lastName are required' },
        { status: 400 }
      );
    }

    // Auto-generate admissionNumber if not provided
    let finalAdmissionNumber = admissionNumber;
    if (!finalAdmissionNumber) {
      let isUnique = false;
      while (!isUnique) {
        finalAdmissionNumber = `STU-${Math.random().toString(36).substring(2, 7).toUpperCase()}`;
        const existingAdm = await prisma.student.findUnique({ where: { admissionNumber: finalAdmissionNumber } });
        if (!existingAdm) isUnique = true;
      }
    } else {
      const existingAdm = await prisma.student.findUnique({ where: { admissionNumber: finalAdmissionNumber } });
      if (existingAdm) return Response.json({ success: false, message: 'Admission number already exists' }, { status: 409 });
    }

    // Auto-generate email if not provided
    let finalEmail = email;
    if (!finalEmail) {
      const baseEmail = `${firstName.toLowerCase().replace(/[^a-z]/g, '')}${lastName.toLowerCase().replace(/[^a-z]/g, '')}`;
      let isUnique = false;
      let counter = 0;
      while (!isUnique) {
        finalEmail = counter === 0 ? `${baseEmail}@edu.gh` : `${baseEmail}${counter}@edu.gh`;
        const existingEmail = await prisma.user.findUnique({ where: { email: finalEmail } });
        if (!existingEmail) isUnique = true;
        counter++;
      }
    } else {
      const existingEmail = await prisma.user.findUnique({ where: { email: finalEmail } });
      if (existingEmail) return Response.json({ success: false, message: 'Email already in use' }, { status: 409 });
    }

    // Generate a temp password and create user account
    const tempPassword = `Edu${Math.random().toString(36).slice(-8)}!`;
    const passwordHash = await bcrypt.hash(tempPassword, 10);

    const studentUser = await prisma.user.create({
      data: { email: finalEmail, passwordHash, firstName, lastName, role: 'student' },
    });

    const student = await prisma.student.create({
      data: {
        userId: studentUser.id,
        admissionNumber: finalAdmissionNumber,
        gender: gender || null,
        dateOfBirth: dateOfBirth ? new Date(dateOfBirth) : null,
        address: address || null,
        city: city || null,
      },
      include: {
        user: { select: { id: true, email: true, firstName: true, lastName: true } },
        currentClass: { select: { id: true, name: true } },
      },
    });

    // Create guardian if provided
    if (guardianName && guardianPhone) {
      await prisma.guardian.create({
        data: {
          studentId: student.id,
          relationship: guardianRelation || 'guardian',
          occupation: null,
          isPrimary: true,
        },
      });
    }

    return Response.json({ success: true, student, tempPassword }, { status: 201 });
  } catch (error) {
    console.error('[POST /api/students]', error);
    return Response.json({ success: false, message: 'Internal server error' }, { status: 500 });
  }
}
