import { prisma } from '../lib/prisma';
import * as bcrypt from 'bcryptjs';

async function setupAdmin() {
  try {
    console.log('🔄 Setting up admin user...');

    const adminEmail = process.env.ADMIN_EMAIL || 'office@earlshiltoncleaners.co.uk';
    const adminPassword = process.env.ADMIN_PASSWORD || 'Way#maker23';

    // Check if admin already exists
    const existingAdmin = await prisma.user.findUnique({
      where: { email: adminEmail }
    });

    if (existingAdmin) {
      console.log('✅ Admin user already exists');
      return;
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(adminPassword, 12);

    // Create admin user
    const admin = await prisma.user.create({
      data: {
        email: adminEmail,
        password: hashedPassword,
        firstName: 'Admin',
        lastName: 'User',
        role: 'ADMIN',
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    });

    console.log('✅ Admin user created successfully');
    console.log(`📧 Email: ${admin.email}`);
    console.log(`🔑 Password: ${adminPassword}`);
    console.log('🚀 You can now log in to the admin dashboard');

  } catch (error) {
    console.error('❌ Error setting up admin user:', error);
    throw error;
  } finally {
    await prisma.$disconnect();
  }
}

// Run if called directly
if (require.main === module) {
  setupAdmin().catch((error) => {
    console.error(error);
    process.exit(1);
  });
}

export { setupAdmin };
