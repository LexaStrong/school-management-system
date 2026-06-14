import { PrismaClient } from '@prisma/client';
import { Pool } from 'pg';
import { PrismaPg } from '@prisma/adapter-pg';
import bcrypt from 'bcryptjs';

const connectionString = process.env.DATABASE_URL || 'postgresql://postgres:postgres@localhost:5432/edumanager?schema=public';
const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);

const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('🌱 Seeding database...');

  // Create admin user
  const adminPassword = await bcrypt.hash('password123', 12);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@edu.gh' },
    update: {},
    create: {
      email: 'admin@edu.gh',
      passwordHash: adminPassword,
      firstName: 'System',
      lastName: 'Admin',
      role: 'admin',
    },
  });

  // Create teacher
  const teacherPassword = await bcrypt.hash('password123', 12);
  const teacher = await prisma.user.upsert({
    where: { email: 'akosua.mensah@edu.gh' },
    update: {},
    create: {
      email: 'akosua.mensah@edu.gh',
      passwordHash: teacherPassword,
      firstName: 'Akosua',
      lastName: 'Mensah',
      role: 'teacher',
    },
  });

  // Create sample class
  const jhs2a = await prisma.class.upsert({
    where: { id: 'class-jhs2a-001' },
    update: {},
    create: {
      id: 'class-jhs2a-001',
      name: 'JHS 2A',
      gradeLevel: 8,
      section: 'A',
      academicYear: '2025/2026',
      classTeacherId: teacher.id,
      capacity: 40,
    },
  });

  // Create sample student user
  const studentPassword = await bcrypt.hash('password123', 12);
  const studentUser = await prisma.user.upsert({
    where: { email: 'ama.serwaa@student.edu.gh' },
    update: {},
    create: {
      email: 'ama.serwaa@student.edu.gh',
      passwordHash: studentPassword,
      firstName: 'Ama',
      lastName: 'Serwaa',
      role: 'student',
    },
  });

  // Create student record
  await prisma.student.upsert({
    where: { admissionNumber: 'ADM/2025/001' },
    update: {},
    create: {
      userId: studentUser.id,
      admissionNumber: 'ADM/2025/001',
      gender: 'female',
      nationality: 'Ghanaian',
      currentClassId: jhs2a.id,
      status: 'active',
    },
  });

  console.log('✅ Seed complete!');
  console.log('');
  console.log('Demo credentials:');
  console.log('  Admin    → admin@edu.gh / password123');
  console.log('  Teacher  → akosua.mensah@edu.gh / password123');
  console.log('  Student  → ama.serwaa@student.edu.gh / password123');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
