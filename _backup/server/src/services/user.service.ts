import { prisma } from '../lib/prisma';
import bcrypt from 'bcryptjs';

export const getUsers = async (role: string | undefined, search: string | undefined) => {
  let where: any = {};
  if (role && role !== 'all') where.role = role;
  if (search) {
    const q = search.toLowerCase();
    where.OR = [
      { firstName: { contains: q } },
      { lastName: { contains: q } },
      { email: { contains: q } },
    ];
  }

  return prisma.user.findMany({
    where,
    select: {
      id: true, email: true, role: true, firstName: true,
      lastName: true, phone: true, isActive: true, createdAt: true,
    }
  });
};

export const updateUser = async (id: string, dataInput: any) => {
  const { firstName, lastName, role, isActive, password } = dataInput;
  let data: any = { firstName, lastName, role, isActive };
  
  if (password) {
    data.passwordHash = await bcrypt.hash(password, 10);
  }

  return prisma.user.update({
    where: { id },
    data,
    select: {
      id: true, email: true, role: true, firstName: true,
      lastName: true, phone: true, isActive: true, createdAt: true,
    }
  });
};
