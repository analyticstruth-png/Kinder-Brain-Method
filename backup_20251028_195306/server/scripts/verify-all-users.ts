import { PrismaClient } from '@prisma/client';
import path from 'path';
import dotenv from 'dotenv';

// Load environment variables from root directory
const envPath = path.resolve(__dirname, '..', '..', '.env');
dotenv.config({ path: envPath });

async function main() {
  const prisma = new PrismaClient();
  
  try {
    console.log('Verifying all existing users...');
    
    // Update all users to be verified
    const result = await prisma.user.updateMany({
      where: { isVerified: false },
      data: { isVerified: true }
    });
    
    console.log(`✅ Verified ${result.count} users`);
    
    // Show updated users
    const users = await prisma.user.findMany({
      select: { email: true, isVerified: true }
    });
    
    console.log('\nUpdated users:');
    users.forEach(user => {
      console.log(`   - ${user.email} (Verified: ${user.isVerified})`);
    });
    
  } catch (error: any) {
    console.log('❌ Error:', error.message);
  } finally {
    await prisma.$disconnect();
  }
}

main();