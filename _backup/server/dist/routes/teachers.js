"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.teacherRouter = void 0;
const express_1 = require("express");
const auth_1 = require("../middleware/auth");
const prisma_1 = require("../lib/prisma");
const router = (0, express_1.Router)();
exports.teacherRouter = router;
// GET /api/teachers
router.get('/', auth_1.authenticate, async (req, res) => {
    try {
        const { search } = req.query;
        let whereClause = { role: 'teacher' };
        if (search) {
            const q = search.toLowerCase();
            whereClause.OR = [
                { firstName: { contains: q } },
                { lastName: { contains: q } },
                { email: { contains: q } },
            ];
        }
        const teachers = await prisma_1.prisma.user.findMany({
            where: whereClause,
            include: {
                classSubjects: {
                    include: {
                        subject: true,
                        class: true
                    }
                }
            },
            orderBy: { firstName: 'asc' }
        });
        const formattedTeachers = teachers.map((t) => {
            // Extract unique subjects and classes
            const subjects = [...new Set(t.classSubjects.map((cs) => cs.subject.name))];
            const classes = [...new Set(t.classSubjects.map((cs) => cs.class.name))];
            // We don't have department field on User right now, mocking or falling back to general
            const department = classes.some((c) => c.includes('JHS')) ? 'JHS'
                : classes.some((c) => c.includes('Primary')) ? 'Primary'
                    : 'General';
            return {
                id: t.id,
                name: `${t.firstName} ${t.lastName}`,
                email: t.email,
                phone: t.phone || 'N/A',
                department,
                subjects: subjects.length ? subjects : ['General Subjects'],
                classes: classes.length ? classes : ['All Classes'],
                rating: 4.5, // Mock rating as DB doesn't have it
                status: t.isActive ? 'active' : 'inactive'
            };
        });
        res.json({ success: true, data: formattedTeachers });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Server Error' });
    }
});
//# sourceMappingURL=teachers.js.map