// CHECK CURRENT STATE
// Run this in browser console to see what's wrong

(function() {
    console.log('🔍 CHECKING CURRENT LOGIN STATE');
    console.log('===============================');
    
    const checks = [
        'paidUser',
        'userEmail', 
        'subscriptionStatus',
        'isAuthenticated',
        'userData'
    ];
    
    let hasProblems = false;
    
    checks.forEach(key => {
        const value = localStorage.getItem(key);
        console.log(`${key}:`, value ? '✅ ' + value.substring(0, 50) + '...' : '❌ MISSING');
        
        if (!value) {
            hasProblems = true;
            console.log('   ❌ PROBLEM: This key is missing!');
        }
    });
    
    if (hasProblems) {
        console.log('\\n💡 SOLUTION: Run the simple bypass script to fix all missing data.');
    } else {
        console.log('\\n✅ All data exists. The issue might be in the verification logic.');
    }
    
    // Check if test user data is correct
    const userData = localStorage.getItem('paidUser');
    if (userData) {
        try {
            const user = JSON.parse(userData);
            console.log('\\n👤 User data check:');
            console.log('   Email:', user.email);
            console.log('   Subscription Status:', user.subscriptionStatus);
            console.log('   Is Paid:', user.isPaidUser);
            
            if (user.email !== 'analyticstruth@gmail.com') {
                console.log('   ❌ PROBLEM: Wrong email in user data!');
            }
            if (user.subscriptionStatus !== 'active') {
                console.log('   ❌ PROBLEM: Subscription status not active!');
            }
        } catch (e) {
            console.log('   ❌ PROBLEM: User data is corrupted!');
        }
    }
})();
