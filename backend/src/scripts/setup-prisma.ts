import { prisma } from '../services/prisma';
import * as bcrypt from 'bcryptjs';

const setupDatabase = async () => {
  try {
    // Connect to database
    await prisma.$connect();
    console.log('✅ Database connected');

    // Check if admin user exists
    const existingAdmin = await prisma.user.findFirst({
      where: { role: 'ADMIN' }
    });

    if (existingAdmin) {
      console.log('✅ Admin user already exists');
      return;
    }

    // Hash password
    const salt = await bcrypt.genSalt(12);
    const hashedPassword = await bcrypt.hash(process.env.ADMIN_PASSWORD || 'Way#maker23', salt);

    // Create admin user
    const adminUser = await prisma.user.create({
      data: {
        name: 'Admin',
        email: process.env.ADMIN_EMAIL || 'office@earlshiltoncleaners.co.uk',
        password: hashedPassword,
        role: 'ADMIN',
        isActive: true,
      }
    });

    console.log('✅ Admin user created successfully');
    console.log(`📧 Email: ${adminUser.email}`);
    console.log(`🔑 Password: ${process.env.ADMIN_PASSWORD || 'Way#maker23'}`);

  } catch (error) {
    console.error('❌ Setup failed:', error);
  } finally {
    await prisma.$disconnect();
    process.exit(0);
  }
};

setupDatabase();
