import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import { faker } from '@faker-js/faker';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // Clean up existing data in correct order
  await prisma.payment.deleteMany();
  await prisma.feeStructure.deleteMany();
  await prisma.grade.deleteMany();
  await prisma.assessment.deleteMany();
  await prisma.attendance.deleteMany();
  await prisma.classSubject.deleteMany();
  await prisma.student.deleteMany();
  await prisma.class.deleteMany();
  await prisma.subject.deleteMany();
  await prisma.user.deleteMany();

  const passwordHash = await bcrypt.hash('password123', 12);

  // 1. Create Admin
  const admin = await prisma.user.create({
    data: {
      email: 'admin@school.com',
      passwordHash,
      role: 'admin',
      firstName: 'Super',
      lastName: 'Admin',
      phone: '0200000000',
    }
  });

  // 2. Create Accountant
  await prisma.user.create({
    data: {
      email: 'accountant@school.com',
      passwordHash,
      role: 'accountant',
      firstName: 'John',
      lastName: 'Doe',
    }
  });

  // 3. Create Teachers
  const teachers = [];
  for (let i = 0; i < 5; i++) {
    teachers.push(await prisma.user.create({
      data: {
        email: `teacher${i + 1}@school.com`,
        passwordHash,
        role: 'teacher',
        firstName: faker.person.firstName(),
        lastName: faker.person.lastName(),
        phone: faker.phone.number(),
      }
    }));
  }

  // 4. Create Subjects
  const subjectsData = [
    { name: 'Mathematics', code: 'MATH101' },
    { name: 'English Language', code: 'ENG101' },
    { name: 'Science', code: 'SCI101' },
    { name: 'Social Studies', code: 'SOC101' },
    { name: 'ICT', code: 'ICT101' },
  ];
  const subjects = [];
  for (const sub of subjectsData) {
    subjects.push(await prisma.subject.create({ data: sub }));
  }

  // 5. Create Classes
  const classesData = [
    { name: 'JHS 1', gradeLevel: 7, academicYear: '2025/2026' },
    { name: 'JHS 2', gradeLevel: 8, academicYear: '2025/2026' },
    { name: 'JHS 3', gradeLevel: 9, academicYear: '2025/2026' },
  ];
  const classes = [];
  for (const idx in classesData) {
    classes.push(await prisma.class.create({
      data: {
        ...classesData[idx],
        classTeacherId: teachers[idx].id,
      }
    }));
  }

  // 6. Map Subjects to Classes & Teachers
  for (const cls of classes) {
    for (const sub of subjects) {
      await prisma.classSubject.create({
        data: {
          classId: cls.id,
          subjectId: sub.id,
          teacherId: faker.helpers.arrayElement(teachers).id,
        }
      });
    }
  }

  // 7. Create Fee Structures
  for (const cls of classes) {
    await prisma.feeStructure.create({
      data: {
        academicYear: '2025/2026',
        term: 'first',
        classId: cls.id,
        totalAmount: 1500,
        items: JSON.stringify([{ name: 'Tuition', amount: 1000 }, { name: 'Books', amount: 500 }]),
        dueDate: faker.date.future(),
      }
    });
  }

  // 8. Create Students
  for (let i = 0; i < 50; i++) {
    const studentUser = await prisma.user.create({
      data: {
        email: `student${i + 1}@school.com`,
        passwordHash,
        role: 'student',
        firstName: faker.person.firstName(),
        lastName: faker.person.lastName(),
      }
    });

    const studentClass = faker.helpers.arrayElement(classes);

    await prisma.student.create({
      data: {
        userId: studentUser.id,
        admissionNumber: `ADM-${faker.number.int({ min: 1000, max: 9999 })}`,
        dateOfBirth: faker.date.birthdate({ min: 10, max: 16, mode: 'age' }),
        gender: faker.helpers.arrayElement(['Male', 'Female']),
        currentClassId: studentClass.id,
        status: 'active',
        admissionDate: faker.date.past(),
      }
    });
  }

  console.log('Database seeded successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
