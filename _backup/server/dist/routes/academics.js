"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.academicsRouter = void 0;
const express_1 = require("express");
const auth_1 = require("../middleware/auth");
const prisma_1 = require("../lib/prisma");
const router = (0, express_1.Router)();
exports.academicsRouter = router;
// GET /api/academics/grades
// Fetch grades for a specific class and subject
router.get('/grades', auth_1.authenticate, (0, auth_1.authorize)('admin', 'teacher'), async (req, res) => {
    try {
        const { classId, subjectId } = req.query;
        if (!classId) {
            return res.status(400).json({ success: false, message: 'classId is required' });
        }
        // Since we mocked data in Phase 2 with a simple structure, let's return a structured response
        // Fetch students in the class
        const students = await prisma_1.prisma.student.findMany({
            where: { currentClassId: classId },
            include: {
                user: true,
            }
        });
        // Format them to match the GradebookPage expectations
        const formattedData = students.map((s) => ({
            id: s.id,
            name: `${s.user?.firstName} ${s.user?.lastName}`,
            continuousAssessment: 0,
            midterm: 0,
            exam: 0,
        }));
        res.json({ success: true, data: formattedData });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Server Error' });
    }
});
// POST /api/academics/grades
// Save grades
router.post('/grades', auth_1.authenticate, (0, auth_1.authorize)('admin', 'teacher'), async (req, res) => {
    try {
        const { classId, subjectName, grades } = req.body;
        // 1. Find or create Subject
        let subject = await prisma_1.prisma.subject.findFirst({ where: { name: subjectName } });
        if (!subject) {
            subject = await prisma_1.prisma.subject.create({
                data: { name: subjectName, code: subjectName.substring(0, 3).toUpperCase() + Math.floor(Math.random() * 100) }
            });
        }
        // 2. Find or create ClassSubject
        let classSubject = await prisma_1.prisma.classSubject.findFirst({
            where: { classId, subjectId: subject.id }
        });
        if (!classSubject) {
            classSubject = await prisma_1.prisma.classSubject.create({
                data: { classId, subjectId: subject.id, teacherId: req.user.id }
            });
        }
        // Process each student's grades
        for (const [studentId, assessmentScores] of Object.entries(grades)) {
            for (const [assessmentId, score] of Object.entries(assessmentScores)) {
                if (score === '' || score === null)
                    continue;
                // Ensure assessment exists
                let assessment = await prisma_1.prisma.assessment.findFirst({
                    where: { id: assessmentId, classSubjectId: classSubject.id }
                });
                if (!assessment) {
                    // Create dummy assessment if missing
                    assessment = await prisma_1.prisma.assessment.create({
                        data: {
                            id: assessmentId,
                            classSubjectId: classSubject.id,
                            title: `Assessment ${assessmentId}`,
                            type: 'quiz',
                            maxScore: 100,
                            createdBy: req.user.id
                        }
                    });
                }
                // Upsert grade
                await prisma_1.prisma.grade.upsert({
                    where: {
                        assessmentId_studentId: {
                            assessmentId: assessment.id,
                            studentId: studentId
                        }
                    },
                    update: {
                        score: Number(score),
                        gradedBy: req.user.id,
                        gradedAt: new Date()
                    },
                    create: {
                        assessmentId: assessment.id,
                        studentId: studentId,
                        score: Number(score),
                        gradedBy: req.user.id,
                    }
                });
            }
        }
        res.json({ success: true, message: 'Grades saved successfully' });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Server Error' });
    }
});
// GET /api/academics/classes
// Fetch available classes for the dropdown
router.get('/classes', auth_1.authenticate, async (req, res) => {
    try {
        const classes = await prisma_1.prisma.class.findMany({
            orderBy: { gradeLevel: 'asc' }
        });
        res.json({ success: true, data: classes });
    }
    catch (error) {
        res.status(500).json({ success: false, message: 'Server Error' });
    }
});
//# sourceMappingURL=academics.js.map