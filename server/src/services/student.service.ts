import { prisma } from '../lib/prisma';
import bcrypt from 'bcryptjs';

export const getStudents = async (filters: any, pagination: any) => {
  const { search, status, className } = filters;
  const { page, limit } = pagination;

  let whereClause: any = {};
  if (status && status !== 'all') whereClause.status = status;
  if (className && className !== 'all') {
    whereClause.currentClass = { name: className };
  }
  if (search) {
    const q = search.toLowerCase();
    whereClause.OR = [
      { admissionNumber: { contains: q } },
      { user: { firstName: { contains: q } } },
      { user: { lastName: { contains: q } } },
    ];
  }

  const p = Math.max(1, parseInt(page) || 1);
  const l = Math.min(100, Math.max(1, parseInt(limit) || 10));

  const [total, students] = await Promise.all([
    prisma.student.count({ where: whereClause }),
    prisma.student.findMany({
      where: whereClause,
      include: { user: true, currentClass: true },
      skip: (p - 1) * l,
      take: l,
    })
  ]);

  const formattedStudents = students.map(s => ({
    id: s.id,
    admissionNumber: s.admissionNumber,
    firstName: s.user?.firstName || '',
    lastName: s.user?.lastName || '',
    class: s.currentClass?.name || '',
    gender: s.gender,
    status: s.status,
    attendance: 95,
    gpa: 3.5,
  }));

  return {
    data: formattedStudents,
    pagination: { page: p, limit: l, total, totalPages: Math.ceil(total / l) }
  };
};

export const createStudent = async (data: any) => {
  const { firstName, lastName, dateOfBirth, gender, address, city, region, nationality, bloodGroup, medicalConditions, emergencyContactName, emergencyContactPhone, classId } = data;

  if (!firstName || !lastName) {
    throw new Error('First name and last name are required');
  }

  const tempPassword = `Edu${Math.random().toString(36).slice(-8)}!`;
  const hashedPassword = await bcrypt.hash(tempPassword, 10);

  const user = await prisma.user.create({
    data: {
      email: `${firstName.toLowerCase().replace(/\\s/g, '')}.${lastName.toLowerCase().replace(/\\s/g, '')}@student.edu.gh`,
      passwordHash: hashedPassword,
      role: 'student',
      firstName,
      lastName,
    }
  });

  return prisma.student.create({
    data: {
      admissionNumber: `STU-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
      userId: user.id,
      currentClassId: classId,
      gender,
      dateOfBirth: new Date(dateOfBirth),
      address,
      city,
      region,
      nationality,
      bloodGroup,
      medicalConditions,
      emergencyContactName,
      emergencyContactPhone,
      status: 'active',
    }
  });
};

export const getAttendance = async (classId: string, date: string) => {
  if (!classId || !date) throw new Error('classId and date are required');

  const attendanceDate = new Date(date);
  attendanceDate.setHours(0, 0, 0, 0);

  const students = await prisma.student.findMany({
    where: { currentClassId: classId },
    include: {
      user: true,
      attendance: { where: { date: attendanceDate } }
    }
  });

  return students.map(s => ({
    id: s.id,
    name: `${s.user?.firstName} ${s.user?.lastName}`,
    admNo: s.admissionNumber,
    status: s.attendance[0]?.status || 'present'
  }));
};

export const saveAttendance = async (classId: string, date: string, attendance: any[], markedBy: string) => {
  const attendanceDate = new Date(date);
  attendanceDate.setHours(0, 0, 0, 0);

  const operations = attendance.map((item: any) => {
    return prisma.attendance.upsert({
      where: {
        studentId_date_period: {
          studentId: item.studentId,
          date: attendanceDate,
          period: item.period || 'daily'
        }
      },
      update: { status: item.status, markedBy },
      create: {
        studentId: item.studentId,
        classId,
        date: attendanceDate,
        status: item.status,
        markedBy,
        period: item.period || 'daily'
      }
    });
  });

  await Promise.all(operations);
  return { success: true };
};

export const getStudentById = async (studentId: string) => {
  const student = await prisma.student.findUnique({
    where: { id: studentId },
    include: {
      user: true,
      currentClass: true,
      guardians: { include: { user: true } },
      grades: { include: { assessment: true }, take: 10, orderBy: { gradedAt: 'desc' } },
      attendance: { take: 30, orderBy: { date: 'desc' } }
    }
  });

  if (!student) throw new Error('Student not found');

  const s = student as any;
  const totalPresent = s.attendance.filter((a: any) => a.status === 'present').length;
  const attendanceRate = s.attendance.length > 0 ? ((totalPresent / s.attendance.length) * 100).toFixed(1) : '100';
  const avgScore = s.grades.length > 0 ? (s.grades.reduce((acc: number, g: any) => acc + (g.score || 0), 0) / s.grades.length).toFixed(1) : '0.0';

  return {
    id: s.id,
    admissionNumber: s.admissionNumber,
    firstName: s.user?.firstName,
    lastName: s.user?.lastName,
    email: s.user?.email,
    phone: s.user?.phone,
    class: s.currentClass?.name,
    status: s.status,
    gender: s.gender,
    dateOfBirth: s.dateOfBirth,
    attendanceRate,
    averageGrade: avgScore,
    guardian: s.guardians && s.guardians[0] ? {
      name: `${s.guardians[0].user?.firstName} ${s.guardians[0].user?.lastName}`,
      relationship: s.guardians[0].relationship,
      phone: s.guardians[0].user?.phone,
      email: s.guardians[0].user?.email
    } : { name: 'None', relationship: 'N/A' }
  };
};
