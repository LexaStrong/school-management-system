import { prisma } from '../lib/prisma';

export const getAnnouncements = async () => {
  const announcements = await prisma.announcement.findMany({
    include: { author: true },
    orderBy: { createdAt: 'desc' }
  });

  return announcements.map(a => ({
    id: a.id,
    title: a.title,
    content: a.content,
    author: `${a.author.firstName} ${a.author.lastName}`,
    role: a.author.role,
    date: a.createdAt.toLocaleDateString(),
    isPinned: a.isPinned,
    targetRoles: a.targetRoles,
  }));
};

export const createAnnouncement = async (data: any, authorId: string) => {
  const { title, content, targetRoles, targetClasses, isPinned, expiresAt } = data;
  return prisma.announcement.create({
    data: {
      title, content, authorId,
      targetRoles: targetRoles || 'all',
      targetClasses: targetClasses || 'all',
      isPinned: isPinned || false,
      expiresAt: expiresAt ? new Date(expiresAt) : null,
    }
  });
};

export const getMessages = async (currentUserId: string, targetUserId: string) => {
  return prisma.message.findMany({
    where: {
      OR: [
        { senderId: currentUserId, receiverId: targetUserId },
        { senderId: targetUserId, receiverId: currentUserId }
      ]
    },
    orderBy: { createdAt: 'asc' }
  });
};

export const createMessage = async (senderId: string, receiverId: string, content: string) => {
  return prisma.message.create({
    data: { senderId, receiverId, content }
  });
};
