import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';
import path from 'path';
import dotenv from 'dotenv';

const envPath = path.resolve(__dirname, '..', '..', '.env');
dotenv.config({ path: envPath });

async function main() {
  const prisma = new PrismaClient();
  const email = 'analyticstruth@gmail.com';
  const newPassword = 'newpassword123';
  
  try {
    // Hash the new password PROPERLY with bcrypt
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    
    // Update the user's password
    const user = await prisma.user.update({
      where: { email },
      data: { passwordHash: hashedPassword }
    });
    
    console.log('✅ Password reset successfully for:', email);
    console.log('   New password: newpassword123');
    console.log('   User is verified:', user.isVerified);
    
  } catch (error: any) {
    console.log('❌ Error:', error.message);
    if (error.code === 'P2025') {
      console.log('   User not found');
    }
  } finally {
    await prisma.$disconnect();
  }
}

main();
