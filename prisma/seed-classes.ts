const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  const classes = [
    // Preschool
    { name: 'Crèche', gradeLevel: 'Preschool' },
    { name: 'Nursery 1', gradeLevel: 'Preschool' },
    { name: 'Nursery 2', gradeLevel: 'Preschool' },
    // Kindergarten
    { name: 'KG 1', gradeLevel: 'Kindergarten' },
    { name: 'KG 2', gradeLevel: 'Kindergarten' },
    // Primary
    { name: 'Primary 1 (B1)', gradeLevel: 'Primary' },
    { name: 'Primary 2 (B2)', gradeLevel: 'Primary' },
    { name: 'Primary 3 (B3)', gradeLevel: 'Primary' },
    { name: 'Primary 4 (B4)', gradeLevel: 'Primary' },
    { name: 'Primary 5 (B5)', gradeLevel: 'Primary' },
    { name: 'Primary 6 (B6)', gradeLevel: 'Primary' },
    // JHS
    { name: 'JHS 1 (B7)', gradeLevel: 'Junior High School' },
    { name: 'JHS 2 (B8)', gradeLevel: 'Junior High School' },
    { name: 'JHS 3 (B9)', gradeLevel: 'Junior High School' }
  ];

  console.log('Seeding classes...');
  for (const c of classes) {
    await prisma.class.upsert({
      where: { name: c.name },
      update: {},
      create: {
        name: c.name,
        gradeLevel: c.gradeLevel,
        academicYear: '2025/2026',
        capacity: 35
      }
    });
  }
  console.log('Done.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
