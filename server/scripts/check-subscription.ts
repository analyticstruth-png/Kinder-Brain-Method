import { PrismaClient } from '@prisma/client';
import path from 'path';
import dotenv from 'dotenv';

const envPath = path.resolve(__dirname, '..', '..', '.env');
dotenv.config({ path: envPath });

async function main() {
  const prisma = new PrismaClient();
  const email = 'analyticstruth@gmail.com';
  
  try {
    // Get user with subscriptions
    const user = await prisma.user.findUnique({
      where: { email },
      include: { subscriptions: true }
    });
    
    if (!user) {
      console.log('❌ User not found');
      return;
    }
    
    console.log('👤 User:', user.email);
    console.log('📋 Subscriptions:');
    
    if (user.subscriptions.length === 0) {
      console.log('   No subscriptions found');
    } else {
      user.subscriptions.forEach(sub => {
        console.log(`   - Plan: ${sub.plan}, Status: ${sub.status}, Period End: ${sub.currentPeriodEnd}`);
      });
    }
    
  } catch (error: any) {
    console.log('❌ Error:', error.message);
  } finally {
    await prisma.$disconnect();
  }
}

main();
