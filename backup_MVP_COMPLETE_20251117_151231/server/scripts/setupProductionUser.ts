// server/scripts/setupProductionUser.ts
// COMPLETE FIX: CREATE REAL DATABASE RECORDS

import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function setupProductionUser() {
    console.log('🚀 SETTING UP PRODUCTION USER RECORDS');
    console.log('====================================');
    
    const userEmail = 'analyticstruth@gmail.com';
    
    try {
        // 1. Check if user already exists
        console.log('1. Checking existing user...');
        let existingUser = await prisma.user.findUnique({
            where: { email: userEmail }
        });

        if (existingUser) {
            console.log('   ✅ User already exists, updating...');
        } else {
            console.log('   📝 Creating new user...');
        }

        // 2. Create or update user
        const userData = {
            email: userEmail,
            passwordHash: '$2b$10$examplehashedpassword', // In production, use proper hashing
            name: 'Analytics Truth',
            isVerified: true,
            role: 'parent'
        };

        const user = await prisma.user.upsert({
            where: { email: userEmail },
            update: userData,
            create: userData
        });

        console.log('   ✅ User setup complete:', user.id);

        // 3. Create subscription tier if it doesn't exist
        console.log('2. Setting up subscription tier...');
        const tier = await prisma.subscriptionTier.upsert({
            where: { name: 'family' },
            update: {
                price: 7.99,
                isActive: true,
                features: { 
                    features: ['bilingual_lessons', 'cognitive_activities', 'parent_dashboard'] 
                }
            },
            create: {
                name: 'family',
                price: 7.99,
                isActive: true,
                features: { 
                    features: ['bilingual_lessons', 'cognitive_activities', 'parent_dashboard'] 
                }
            }
        });

        console.log('   ✅ Subscription tier setup complete:', tier.id);

        // 4. Assign tier to user
        console.log('3. Assigning tier to user...');
        await prisma.user.update({
            where: { id: user.id },
            data: {
                subscriptionTierId: tier.id
            }
        });

        console.log('   ✅ User tier assignment complete');

        // 5. Create active subscription record
        console.log('4. Creating subscription record...');
        const subscription = await prisma.subscription.upsert({
            where: {
                userId_plan: {
                    userId: user.id,
                    plan: 'family'
                }
            },
            update: {
                status: 'active',
                currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
                stripeId: 'sub_demo_analyticstruth'
            },
            create: {
                userId: user.id,
                plan: 'family',
                status: 'active',
                currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
                stripeId: 'sub_demo_analyticstruth',
                metadata: {
                    source: 'demo_setup',
                    setupDate: new Date().toISOString()
                }
            }
        });

        console.log('   ✅ Subscription record created:', subscription.id);

        // 6. Verify the setup
        console.log('5. Verifying setup...');
        const verifiedUser = await prisma.user.findUnique({
            where: { id: user.id },
            include: {
                subscriptions: true,
                SubscriptionTier: true
            }
        });

        console.log('   📊 Verification results:');
        console.log('      - User:', verifiedUser?.email);
        console.log('      - Subscription Tier:', verifiedUser?.SubscriptionTier?.name);
        console.log('      - Active Subscriptions:', verifiedUser?.subscriptions?.length);
        console.log('      - Subscription Status:', verifiedUser?.subscriptions?.[0]?.status);

        console.log('\n🎉 PRODUCTION SETUP COMPLETE!');
        console.log('============================');
        console.log('The user now has real database records:');
        console.log('📧 Email: analyticstruth@gmail.com');
        console.log('📊 Tier: Family Plan');
        console.log('✅ Status: Active');
        console.log('💳 Subscription: Active database record');
        
        console.log('\n🚀 The login should now work with database verification!');

    } catch (error) {
        console.error('❌ SETUP FAILED:');
        console.error(error);
        throw error;
    } finally {
        await prisma.$disconnect();
    }
}

// Run if called directly
if (require.main === module) {
    setupProductionUser();
}

export { setupProductionUser };
