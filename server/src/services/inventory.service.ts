import { prisma } from '../lib/prisma';

export const getInventoryItems = async (category: string | undefined) => {
  const where: any = {};
  if (category && category !== 'all') where.category = category;

  return prisma.inventoryItem.findMany({
    where,
    orderBy: { name: 'asc' }
  });
};

export const createInventoryItem = async (data: any) => {
  const { name, category, quantity, unit, threshold, location } = data;
  return prisma.inventoryItem.create({
    data: {
      name, category, quantity: Number(quantity),
      unit, threshold: Number(threshold), location
    }
  });
};
