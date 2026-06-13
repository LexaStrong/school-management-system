"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.financeRouter = void 0;
const express_1 = require("express");
const auth_1 = require("../middleware/auth");
const prisma_1 = require("../lib/prisma");
const router = (0, express_1.Router)();
exports.financeRouter = router;
// GET /api/finance/payments
router.get('/payments', auth_1.authenticate, (0, auth_1.authorize)('admin', 'accountant'), async (req, res) => {
    try {
        const { search, status } = req.query;
        let whereClause = {};
        if (status && status !== 'all')
            whereClause.status = status;
        if (search) {
            const q = search.toLowerCase();
            whereClause.OR = [
                { receiptNumber: { contains: q } },
                { student: { admissionNumber: { contains: q } } },
                { student: { user: { firstName: { contains: q } } } },
                { student: { user: { lastName: { contains: q } } } },
            ];
        }
        const payments = await prisma_1.prisma.payment.findMany({
            where: whereClause,
            include: {
                student: {
                    include: {
                        user: true,
                        currentClass: true,
                    }
                },
            },
            orderBy: { paidAt: 'desc' }
        });
        const formattedPayments = payments.map((p) => ({
            id: p.id,
            studentName: `${p.student.user?.firstName} ${p.student.user?.lastName}`,
            admissionNumber: p.student.admissionNumber,
            class: p.student.currentClass?.name || 'N/A',
            amount: p.amount,
            date: p.paidAt.toISOString().split('T')[0],
            method: p.paymentMethod,
            status: p.status,
            receipt: p.receiptNumber,
        }));
        res.json({ success: true, data: formattedPayments });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Server Error' });
    }
});
// POST /api/finance/payments
router.post('/payments', auth_1.authenticate, (0, auth_1.authorize)('admin', 'accountant'), async (req, res) => {
    try {
        const { studentId, amount, method, feeStructureId, notes } = req.body;
        // In a real app we'd fetch the default fee structure if feeStructureId is not passed.
        // We'll create a dummy payment record.
        // Check if the student exists
        const student = await prisma_1.prisma.student.findUnique({ where: { admissionNumber: studentId } });
        if (!student) {
            return res.status(404).json({ success: false, message: 'Student not found with this admission number' });
        }
        // Since we don't have fee structures seeded, let's create a dummy one or fetch the first one
        let feeStruct = await prisma_1.prisma.feeStructure.findFirst();
        if (!feeStruct) {
            const cls = await prisma_1.prisma.class.findFirst();
            if (!cls)
                return res.status(400).json({ success: false, message: 'No classes found' });
            feeStruct = await prisma_1.prisma.feeStructure.create({
                data: {
                    academicYear: '2025/2026',
                    term: 'first',
                    classId: cls.id,
                    totalAmount: 1500,
                    items: JSON.stringify([{ name: 'Tuition', amount: 1500 }]),
                    dueDate: new Date(),
                }
            });
        }
        const payment = await prisma_1.prisma.payment.create({
            data: {
                studentId: student.id,
                feeStructureId: feeStruct.id,
                amount: Number(amount),
                paymentMethod: method,
                receiptNumber: `RCP-${Date.now()}`,
                paidBy: req.user.id,
                status: 'completed',
                notes,
            }
        });
        res.status(201).json({ success: true, data: payment, message: 'Payment recorded successfully' });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Server Error' });
    }
});
//# sourceMappingURL=finance.js.map