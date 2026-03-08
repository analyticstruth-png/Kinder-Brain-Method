import { PrismaClient } from '@prisma/client';
import path from 'path';
import dotenv from 'dotenv';

// Load environment variables from root directory
const envPath = path.resolve(__dirname, '..', '..', '.env');
console.log('Loading .env from:', envPath);
dotenv.config({ path: envPath });

async function main() {
  const prisma = new PrismaClient();
  const testEmail = 'test@example.com';
  
  try {
    // Check if user exists first
    const existingUser = await prisma.user.findUnique({
      where: { email: testEmail }
    });
    
    if (existingUser) {
      console.log('✅ User already exists:', existingUser.email);
      console.log('   ID:', existingUser.id);
      console.log('   Verified:', existingUser.isVerified);
      
      // Option to delete
      console.log('\nTo delete this user, run in psql:');
      console.log(`DELETE FROM users WHERE email = '${testEmail}';`);
    } else {
      console.log('❌ User does not exist:', testEmail);
      console.log('   Try registering through the website first.');
    }
    
  } catch (error: any) {
    console.log('❌ Error:', error.message);
  } finally {
    await prisma.$disconnect();
  }
}

main();