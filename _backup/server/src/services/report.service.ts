import { prisma } from '../lib/prisma';

export const getReport = async (studentId: string, term: string | undefined, academicYear: string | undefined) => {
  const student = await prisma.student.findUnique({
    where: { admissionNumber: studentId },
    include: {
      user: true,
      currentClass: true,
      grades: {
        include: {
          assessment: {
            include: {
              classSubject: { include: { subject: true } }
            }
          }
        }
      },
      attendance: true
    }
  });

  if (!student) throw new Error('Student not found');

  const subjectGrades: Record<string, { total: number, max: number }> = {};
  
  student.grades.forEach((grade: any) => {
    if (!grade.score) return;
    const subjectName = grade.assessment.classSubject.subject.name;
    const weight = grade.assessment.weight;
    const maxScore = grade.assessment.maxScore;
    
    if (!subjectGrades[subjectName]) subjectGrades[subjectName] = { total: 0, max: 0 };
    
    subjectGrades[subjectName].total += (grade.score / maxScore) * weight;
    subjectGrades[subjectName].max += weight;
  });

  const reportCard = Object.entries(subjectGrades).map(([subject, scores]) => {
    const percentage = scores.max > 0 ? (scores.total / scores.max) * 100 : 0;
    let grade = 'F9', remarks = 'Fail';
    
    if (percentage >= 80) { grade = 'A1'; remarks = 'Excellent'; }
    else if (percentage >= 70) { grade = 'B2'; remarks = 'Very Good'; }
    else if (percentage >= 60) { grade = 'B3'; remarks = 'Good'; }
    else if (percentage >= 50) { grade = 'C4'; remarks = 'Credit'; }
    else if (percentage >= 40) { grade = 'D7'; remarks = 'Pass'; }

    return { subject, score: Math.round(percentage), grade, remarks };
  });

  const totalAttendance = student.attendance.length;
  const presentCount = student.attendance.filter((a: any) => a.status === 'present').length;
  const attendancePercentage = totalAttendance > 0 ? Math.round((presentCount / totalAttendance) * 100) : 100;

  const avgScore = reportCard.length > 0 
    ? Math.round(reportCard.reduce((acc, curr) => acc + curr.score, 0) / reportCard.length)
    : 0;

  return {
    student: {
      name: `${student.user?.firstName || ''} ${student.user?.lastName || ''}`,
      admissionNumber: student.admissionNumber,
      class: student.currentClass?.name || 'N/A',
    },
    term: term || 'Term 2',
    academicYear: academicYear || '2025/2026',
    attendance: attendancePercentage,
    overallAverage: avgScore,
    subjects: reportCard
  };
};
