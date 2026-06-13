import { prisma } from '../lib/prisma';

export const getPayments = async (search?: string, status?: string) => {
  let whereClause: any = {};
  if (status && status !== 'all') whereClause.status = status;
  if (search) {
    const q = search.toLowerCase();
    whereClause.OR = [
      { receiptNumber: { contains: q } },
      { student: { admissionNumber: { contains: q } } },
      { student: { user: { firstName: { contains: q } } } },
      { student: { user: { lastName: { contains: q } } } },
    ];
  }

  const payments = await prisma.payment.findMany({
    where: whereClause,
    include: {
      student: { include: { user: true, currentClass: true } },
    },
    orderBy: { paidAt: 'desc' }
  });

  return payments.map(p => ({
    id: p.id,
    studentName: p.student?.user ? `${p.student.user.firstName} ${p.student.user.lastName}` : 'Unknown Student',
    admissionNumber: p.student?.admissionNumber || 'N/A',
    class: p.student?.currentClass?.name || 'N/A',
    amount: p.amount,
    date: p.paidAt.toISOString().split('T')[0],
    method: p.paymentMethod,
    status: p.status,
    receipt: p.receiptNumber,
  }));
};

export const createPayment = async (data: any, userId: string) => {
  const { studentId, amount, method, notes } = data;

  const student = await prisma.student.findUnique({ where: { admissionNumber: studentId } });
  if (!student) throw new Error('Student not found with this admission number');

  let feeStruct = await prisma.feeStructure.findFirst();
  if (!feeStruct) {
    const cls = await prisma.class.findFirst();
    if (!cls) throw new Error('No classes found');
    feeStruct = await prisma.feeStructure.create({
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

  return prisma.payment.create({
    data: {
      studentId: student.id,
      feeStructureId: feeStruct.id,
      amount: Number(amount),
      paymentMethod: method,
      receiptNumber: `RCP-${Date.now()}`,
      paidBy: userId,
      status: 'completed',
      notes,
    }
  });
};

export const getFeeStructures = async () => {
  return prisma.feeStructure.findMany({ include: { class: true } });
};

export const createFeeStructure = async (data: any) => {
  const { academicYear, term, classId, totalAmount, dueDate, items } = data;
  return prisma.feeStructure.create({
    data: {
      academicYear,
      term,
      classId,
      totalAmount: Number(totalAmount),
      dueDate: new Date(dueDate),
      items: JSON.stringify(items || []),
    }
  });
};

export const getExpenses = async () => {
  return prisma.expense.findMany({
    orderBy: { expenseDate: 'desc' },
    include: { approver: true }
  });
};

export const createExpense = async (data: any, userId: string) => {
  const { category, description, amount, paymentMethod } = data;
  return prisma.expense.create({
    data: {
      category,
      description,
      amount: Number(amount),
      paymentMethod,
      approvedBy: userId,
      expenseDate: new Date()
    }
  });
};
