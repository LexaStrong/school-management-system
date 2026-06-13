import { prisma } from '../lib/prisma';

export const getTransportRoutes = async () => {
  return prisma.transportRoute.findMany({
    include: { vehicles: true, _count: { select: { students: true } } }
  });
};

export const createTransportRoute = async (data: any) => {
  const { routeName, fare, description } = data;
  return prisma.transportRoute.create({
    data: { routeName, fare: Number(fare), description }
  });
};

export const getHostels = async () => {
  return prisma.hostel.findMany({
    include: { rooms: { include: { _count: { select: { students: true } } } } }
  });
};

export const createHostel = async (data: any) => {
  const { name, type, address, description } = data;
  return prisma.hostel.create({
    data: { name, type, address, description }
  });
};
