import { prisma } from '../lib/prisma';

export const getGrades = async (classId: string, subjectId: string) => {
  if (!classId) throw new Error('classId is required');

  const students = await prisma.student.findMany({
    where: { currentClassId: classId },
    include: { user: true }
  });

  return students.map((s: any) => ({
    id: s.id,
    name: `${s.user?.firstName} ${s.user?.lastName}`,
    continuousAssessment: 0,
    midterm: 0,
    exam: 0,
  }));
};

export const saveGrades = async (classId: string, subjectName: string, grades: any, userId: string) => {
  let subject = await prisma.subject.findFirst({ where: { name: subjectName } });
  if (!subject) {
    subject = await prisma.subject.create({
      data: { name: subjectName, code: subjectName.substring(0, 3).toUpperCase() + Math.floor(Math.random() * 100) }
    });
  }

  let classSubject = await prisma.classSubject.findFirst({
    where: { classId, subjectId: subject.id }
  });
  if (!classSubject) {
    classSubject = await prisma.classSubject.create({
      data: { classId, subjectId: subject.id, teacherId: userId }
    });
  }

  for (const [studentId, assessmentScores] of Object.entries(grades)) {
    for (const [assessmentId, score] of Object.entries(assessmentScores as Record<string, any>)) {
      if (score === '' || score === null) continue;

      let assessment = await prisma.assessment.findFirst({
        where: { id: assessmentId, classSubjectId: classSubject.id }
      });
      
      if (!assessment) {
        assessment = await prisma.assessment.create({
          data: {
            id: assessmentId,
            classSubjectId: classSubject.id,
            title: `Assessment ${assessmentId}`,
            type: 'quiz',
            maxScore: 100,
            createdBy: userId
          }
        });
      }

      await prisma.grade.upsert({
        where: { assessmentId_studentId: { assessmentId: assessment.id, studentId: studentId } },
        update: { score: Number(score), gradedBy: userId, gradedAt: new Date() },
        create: { assessmentId: assessment.id, studentId: studentId, score: Number(score), gradedBy: userId }
      });
    }
  }

  return { success: true };
};

export const getClasses = async () => {
  return prisma.class.findMany({ orderBy: { gradeLevel: 'asc' } });
};

export const getClassSubjects = async () => {
  return prisma.classSubject.findMany({
    include: { class: true, subject: true, teacher: true }
  });
};

export const getSubjects = async () => {
  const subjects = await prisma.subject.findMany({
    include: { classSubjects: { include: { class: true, teacher: true } } }
  });

  return subjects.map(s => ({
    id: s.id,
    name: s.name,
    code: s.code,
    department: s.department,
    creditHours: s.creditHours,
    classes: s.classSubjects.length,
    teachers: [...new Set(s.classSubjects.map((cs: any) => cs.teacher ? `${cs.teacher.firstName || ''} ${cs.teacher.lastName || ''}`.trim() : 'Unassigned').filter(Boolean))]
  }));
};
