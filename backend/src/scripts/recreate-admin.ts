import { prisma } from '../services/prisma';
import * as bcrypt from 'bcryptjs';

const recreateAdmin = async () => {
  try {
    await prisma.$connect();
    console.log('✅ Database connected');

    // Delete existing admin user
    await prisma.user.deleteMany({
      where: { role: 'ADMIN' }
    });
    console.log('✅ Deleted existing admin users');

    // Hash password
    const salt = await bcrypt.genSalt(12);
    const hashedPassword = await bcrypt.hash('Way#maker23', salt);
    console.log('✅ Password hashed');

    // Create new admin user
    const adminUser = await prisma.user.create({
      data: {
        name: 'Admin',
        email: 'office@earlshiltoncleaners.co.uk',
        password: hashedPassword,
        role: 'ADMIN',
        isActive: true,
      }
    });

    console.log('✅ Admin user created successfully');
    console.log(`📧 Email: ${adminUser.email}`);
    console.log(`🔑 Password: Way#maker23`);

    // Test the password
    const isMatch = await bcrypt.compare('Way#maker23', adminUser.password);
    console.log('✅ Password test result:', isMatch);

  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    await prisma.$disconnect();
    process.exit(0);
  }
};

recreateAdmin();
