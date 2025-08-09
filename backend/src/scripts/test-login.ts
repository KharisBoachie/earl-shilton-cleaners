import { prisma } from '../services/prisma';
import * as bcrypt from 'bcryptjs';

const testLogin = async () => {
  try {
    await prisma.$connect();
    console.log('✅ Database connected');

    const user = await prisma.user.findUnique({
      where: { email: 'office@earlshiltoncleaners.co.uk' }
    });

    if (!user) {
      console.log('❌ User not found');
      return;
    }

    console.log('User found:', {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      password: user.password.substring(0, 20) + '...'
    });

    // Test password comparison
    const testPassword = 'Way#maker23';
    const isMatch = await bcrypt.compare(testPassword, user.password);
    console.log('Password match:', isMatch);

    // Test with wrong password
    const wrongPassword = 'wrongpassword';
    const isWrongMatch = await bcrypt.compare(wrongPassword, user.password);
    console.log('Wrong password match:', isWrongMatch);

  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    await prisma.$disconnect();
    process.exit(0);
  }
};

testLogin();
