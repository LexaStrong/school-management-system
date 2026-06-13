"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.studentRouter = void 0;
const express_1 = require("express");
const auth_1 = require("../middleware/auth");
const prisma_1 = require("../lib/prisma");
const router = (0, express_1.Router)();
exports.studentRouter = router;
// GET /api/students
router.get('/', auth_1.authenticate, (0, auth_1.authorize)('admin', 'teacher'), async (req, res) => {
    try {
        const { search, status, class: className, page = '1', limit = '10' } = req.query;
        let whereClause = {};
        if (status && status !== 'all')
            whereClause.status = status;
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
        const p = parseInt(page);
        const l = parseInt(limit);
        const [total, students] = await Promise.all([
            prisma_1.prisma.student.count({ where: whereClause }),
            prisma_1.prisma.student.findMany({
                where: whereClause,
                include: {
                    user: true,
                    currentClass: true,
                },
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
            attendance: 95, // Mocked for now
            gpa: 3.5, // Mocked for now
        }));
        res.json({ success: true, data: formattedStudents, pagination: { page: p, limit: l, total, totalPages: Math.ceil(total / l) } });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Server Error' });
    }
});
// GET /api/students/:id
router.get('/:id', auth_1.authenticate, async (req, res) => {
    try {
        const student = await prisma_1.prisma.student.findUnique({
            where: { id: req.params.id },
            include: {
                user: true,
                currentClass: true,
            }
        });
        if (!student)
            return res.status(404).json({ success: false, message: 'Student not found' });
        const formatted = {
            id: student.id,
            admissionNumber: student.admissionNumber,
            firstName: student.user?.firstName || '',
            lastName: student.user?.lastName || '',
            class: student.currentClass?.name || '',
            gender: student.gender,
            status: student.status,
            dateOfBirth: student.dateOfBirth,
            address: student.address,
            region: student.region,
            nationality: student.nationality,
        };
        res.json({ success: true, data: formatted });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Server Error' });
    }
});
// POST /api/students
router.post('/', auth_1.authenticate, (0, auth_1.authorize)('admin', 'teacher'), async (req, res) => {
    try {
        const { firstName, lastName, dateOfBirth, gender, address, city, region, nationality, bloodGroup, medicalConditions, emergencyContactName, emergencyContactPhone, classId } = req.body;
        // Create User first
        const user = await prisma_1.prisma.user.create({
            data: {
                email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@student.edu.gh`,
                passwordHash: 'placeholder', // Typically you'd generate a random password or have them set it
                role: 'student',
                firstName,
                lastName,
            }
        });
        // Create Student profile
        const student = await prisma_1.prisma.student.create({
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
        res.status(201).json({ success: true, data: student });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Server Error' });
    }
});
//# sourceMappingURL=students.js.map