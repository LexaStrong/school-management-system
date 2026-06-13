import { prisma } from '../lib/prisma';
import { logAction } from '../lib/audit';

export const getAssessments = async (classSubjectId: string | undefined) => {
  const where: any = {};
  if (classSubjectId) where.classSubjectId = classSubjectId;

  return prisma.assessment.findMany({
    where,
    include: {
      classSubject: { include: { class: true, subject: true } },
      creator: true
    },
    orderBy: { createdAt: 'desc' }
  });
};

export const createAssessment = async (data: any, userId: string) => {
  const { classSubjectId, title, type, maxScore, weight, dueDate, description } = data;

  const assessment = await prisma.assessment.create({
    data: {
      classSubjectId, title, type, maxScore: Number(maxScore),
      weight: Number(weight) || 100, dueDate: dueDate ? new Date(dueDate) : null,
      description, createdBy: userId
    }
  });

  await logAction(userId, 'CREATE_ASSESSMENT', 'Assessment', assessment.id, { title });
  return assessment;
};

export const getAssessmentGrades = async (assessmentId: string) => {
  return prisma.grade.findMany({
    where: { assessmentId },
    include: { student: { include: { user: true } } }
  });
};
