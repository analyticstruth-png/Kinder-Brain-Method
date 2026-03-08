// server/utils/testSubscription.js
// TEST SCRIPT FOR YOUR SUBSCRIPTION VERIFICATION

const { verifySubscriptionByEmail, quickVerifySubscription } = require('./subscriptionVerification');

async function testSubscriptionVerification() {
    console.log('🧪 TESTING SUBSCRIPTION VERIFICATION SYSTEM');
    console.log('==========================================');
    console.log('Based on your actual Prisma schema:');
    console.log('  - User.subscriptions[] (plural)');
    console.log('  - User.SubscriptionTier');
    console.log('  - Subscription.status, Subscription.plan');
    console.log('  - SubscriptionTier.name, SubscriptionTier.isActive');
    
    const testEmail = 'analyticstruth@gmail.com';
    
    try {
        console.log(`\n📧 Testing with email: ${testEmail}`);
        
        console.log('\n🚀 Running quick verification...');
        const quickResult = await quickVerifySubscription(testEmail);
        console.log('📊 QUICK RESULTS:');
        console.log('  ✅ Valid:', quickResult.valid);
        console.log('  📝 Status:', quickResult.status || 'N/A');
        console.log('  📦 Plan:', quickResult.plan || 'N/A');
        console.log('  🔍 Source:', quickResult.source || 'N/A');
        
        console.log('\n🚀 Running full verification...');
        const fullResult = await verifySubscriptionByEmail(testEmail);
        console.log('📊 FULL RESULTS:');
        console.log('  ✅ Valid:', fullResult.valid);
        console.log('  📝 Status:', fullResult.status || 'N/A');
        console.log('  📦 Plan:', fullResult.plan || 'N/A');
        console.log('  🔍 Source:', fullResult.source || 'N/A');
        
        if (fullResult.valid) {
            console.log('\n🎉 SUCCESS: Subscription is ACTIVE');
            console.log('Details:', fullResult.details);
        } else {
            console.log('\n❌ Subscription check failed:');
            console.log('Error:', fullResult.error);
            console.log('Code:', fullResult.code);
            console.log('Details:', fullResult.details);
            
            // Check if user exists but has no subscription
            if (fullResult.code === 'NO_ACTIVE_SUBSCRIPTION') {
                console.log('\n💡 SUGGESTION: The user exists but has no active subscription.');
                console.log('   You may need to create a subscription record for this user.');
            }
        }
        
    } catch (error) {
        console.error('\n💥 TEST FAILED WITH ERROR:');
        console.error(error);
        console.log('\n💡 TROUBLESHOOTING:');
        console.log('   - Check if your database is running');
        console.log('   - Check if the user exists in your database');
        console.log('   - Check if there are any subscription records');
    }
}

// Run test if this file is executed directly
if (require.main === module) {
    testSubscriptionVerification();
}

module.exports = { testSubscriptionVerification };
