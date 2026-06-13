import { prisma } from '../lib/prisma';

export const getTeachers = async (search: string | undefined) => {
  const conditions: any[] = [{ role: 'teacher' }];
    
  if (search) {
    const q = search.toLowerCase();
    conditions.push({
      OR: [
        { firstName: { contains: q } },
        { lastName: { contains: q } },
        { email: { contains: q } },
      ]
    });
  }

  const teachers = await prisma.user.findMany({
    where: { AND: conditions },
    include: {
      classSubjects: { include: { subject: true, class: true } },
      teacherClasses: true,
    },
    orderBy: { firstName: 'asc' }
  });

  return teachers.map((t: any) => {
    const subjects = t.classSubjects?.map((cs: any) => cs.subject?.name).filter(Boolean) || [];
    const classes = t.classSubjects?.map((cs: any) => cs.class?.name).filter(Boolean) || [];
    const homeClasses = t.teacherClasses?.map((c: any) => c.name).filter(Boolean) || [];
    
    const allClasses = [...new Set([...classes, ...homeClasses])] as string[];
    const uniqueSubjects = [...new Set(subjects)] as string[];
    
    const department = allClasses.some((c: string) => c.includes('JHS')) ? 'JHS' 
                       : allClasses.some((c: string) => c.includes('Primary')) ? 'Primary' 
                       : 'General Academic';

    return {
      id: t.id,
      name: `${t.firstName} ${t.lastName}`,
      email: t.email,
      phone: t.phone || 'N/A',
      department,
      subjects: uniqueSubjects.length ? uniqueSubjects : ['General Studies'],
      classes: allClasses.length ? allClasses : ['Unassigned'],
      rating: 4.8,
      status: t.isActive ? 'active' : 'inactive'
    };
  });
};
