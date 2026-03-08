import { PrismaClient } from '@prisma/client';
import path from 'path';
import dotenv from 'dotenv';

// Load environment variables from root directory
const envPath = path.resolve(__dirname, '..', '..', '.env');
console.log('Loading .env from:', envPath);
dotenv.config({ path: envPath });

async function main() {
  console.log('Database URL:', process.env.DATABASE_URL ? 'Set' : 'Not set');
  
  const prisma = new PrismaClient();
  
  try {
    console.log('Checking database connection...');
    
    // Try to get users
    const users = await prisma.user.findMany({
      select: { id: true, email: true, isVerified: true, name: true, createdAt: true }
    });
    
    console.log(`📊 Found ${users.length} users:`);
    if (users.length === 0) {
      console.log('   No users found in database');
    } else {
      users.forEach(user => {
        console.log(`   - ${user.email} (Verified: ${user.isVerified}, Created: ${user.createdAt.toLocaleDateString()})`);
      });
    }
    
  } catch (error: any) {
    console.log('❌ Database error:', error.message);
    
    if (error.code === 'P1001') {
      console.log('   Cannot connect to database. Check if PostgreSQL is running.');
    } else if (error.code === 'P2021') {
      console.log('   Table does not exist. Run database migrations first.');
    }
  } finally {
    await prisma.$disconnect();
  }
}

main();