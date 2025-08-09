import { prisma } from '../services/prisma';

const checkDatabase = async () => {
  try {
    await prisma.$connect();
    console.log('✅ Database connected');

    const users = await prisma.user.findMany();
    console.log('Users in database:', users);

    const adminUser = await prisma.user.findFirst({
      where: { role: 'ADMIN' }
    });
    console.log('Admin user:', adminUser);

  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    await prisma.$disconnect();
    process.exit(0);
  }
};

checkDatabase();
