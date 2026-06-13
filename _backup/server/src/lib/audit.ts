import { prisma } from './prisma';

export const logAction = async (userId: string | undefined, action: string, entityType?: string, entityId?: string, details?: any) => {
  try {
    await prisma.auditLog.create({
      data: {
        userId,
        action,
        entityType,
        entityId,
        details: details ? JSON.stringify(details) : null
      }
    });
  } catch (error) {
    console.error('Audit Log Error:', error);
  }
};
