"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.timetableRouter = void 0;
const express_1 = require("express");
const auth_1 = require("../middleware/auth");
const prisma_1 = require("../lib/prisma");
const router = (0, express_1.Router)();
exports.timetableRouter = router;
// GET /api/timetable
router.get('/', auth_1.authenticate, async (req, res) => {
    try {
        const { classId } = req.query;
        if (!classId) {
            return res.status(400).json({ success: false, message: 'classId is required' });
        }
        const slots = await prisma_1.prisma.timetableSlot.findMany({
            where: { classId: classId },
            include: {
                subject: true,
                teacher: true
            }
        });
        res.json({ success: true, data: slots });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Server Error' });
    }
});
// POST /api/timetable
router.post('/', auth_1.authenticate, async (req, res) => {
    try {
        const { classId, subjectId, teacherId, room, dayOfWeek, startTime, endTime, academicYear } = req.body;
        const slot = await prisma_1.prisma.timetableSlot.create({
            data: {
                classId,
                subjectId,
                teacherId,
                room,
                dayOfWeek,
                startTime,
                endTime,
                academicYear: academicYear || '2025/2026'
            }
        });
        res.status(201).json({ success: true, data: slot });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Server Error' });
    }
});
//# sourceMappingURL=timetable.js.map