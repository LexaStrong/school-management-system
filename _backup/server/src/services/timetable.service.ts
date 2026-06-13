import { prisma } from '../lib/prisma';

export const getTimetableSlots = async (classId: string) => {
  if (!classId) throw new Error('classId is required');
  return prisma.timetableSlot.findMany({
    where: { classId },
    include: { subject: true, teacher: true }
  });
};

export const createTimetableSlot = async (data: any) => {
  const { classId, subjectId, teacherId, room, dayOfWeek, startTime, endTime, academicYear } = data;
  return prisma.timetableSlot.create({
    data: {
      classId, subjectId, teacherId, room, dayOfWeek, startTime, endTime,
      academicYear: academicYear || '2025/2026'
    }
  });
};
