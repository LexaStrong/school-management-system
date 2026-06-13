"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.reportRouter = void 0;
const express_1 = require("express");
const auth_1 = require("../middleware/auth");
const prisma_1 = require("../lib/prisma");
const router = (0, express_1.Router)();
exports.reportRouter = router;
// GET /api/reports/:studentId
router.get('/:studentId', auth_1.authenticate, async (req, res) => {
    try {
        const { studentId } = req.params;
        const { term, academicYear } = req.query;
        const student = await prisma_1.prisma.student.findUnique({
            where: { admissionNumber: studentId },
            include: {
                user: true,
                currentClass: true,
                grades: {
                    include: {
                        assessment: {
                            include: {
                                classSubject: {
                                    include: { subject: true }
                                }
                            }
                        }
                    }
                },
                attendance: true
            }
        });
        if (!student) {
            return res.status(404).json({ success: false, message: 'Student not found' });
        }
        // Group grades by subject
        const subjectGrades = {};
        student.grades.forEach((grade) => {
            if (!grade.score)
                return;
            const subjectName = grade.assessment.classSubject.subject.name;
            const weight = grade.assessment.weight;
            const maxScore = grade.assessment.maxScore;
            if (!subjectGrades[subjectName]) {
                subjectGrades[subjectName] = { total: 0, max: 0 };
            }
            // Calculate weighted score
            subjectGrades[subjectName].total += (grade.score / maxScore) * weight;
            subjectGrades[subjectName].max += weight;
        });
        const reportCard = Object.entries(subjectGrades).map(([subject, scores]) => {
            const percentage = (scores.total / scores.max) * 100;
            let grade = 'F9';
            let remarks = 'Fail';
            if (percentage >= 80) {
                grade = 'A1';
                remarks = 'Excellent';
            }
            else if (percentage >= 70) {
                grade = 'B2';
                remarks = 'Very Good';
            }
            else if (percentage >= 60) {
                grade = 'B3';
                remarks = 'Good';
            }
            else if (percentage >= 50) {
                grade = 'C4';
                remarks = 'Credit';
            }
            else if (percentage >= 40) {
                grade = 'D7';
                remarks = 'Pass';
            }
            return {
                subject,
                score: Math.round(percentage),
                grade,
                remarks
            };
        });
        const totalAttendance = student.attendance.length;
        const presentCount = student.attendance.filter((a) => a.status === 'present').length;
        const attendancePercentage = totalAttendance > 0 ? Math.round((presentCount / totalAttendance) * 100) : 100;
        const avgScore = reportCard.length > 0
            ? Math.round(reportCard.reduce((acc, curr) => acc + curr.score, 0) / reportCard.length)
            : 0;
        res.json({
            success: true,
            data: {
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
            }
        });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Server Error' });
    }
});
//# sourceMappingURL=reports.js.map