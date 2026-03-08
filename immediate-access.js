// IMMEDIATE ACCESS FOR YOUR ACCOUNT
// Copy and paste this entire code into your browser console (F12)

(function() {
    // Create user account data
    const userData = {
        email: "analyticstruth@gmail.com",
        password: "temp123",
        subscriptionStatus: "active",
        plan: "family",
        subscriptionDate: new Date().toISOString(),
        accessDate: new Date().toISOString(),
        isPaidUser: true
    };

    // Save to localStorage
    localStorage.setItem('paidUser', JSON.stringify(userData));
    localStorage.setItem('userEmail', 'analyticstruth@gmail.com');
    
    // Success message
    console.log('🎉 ACCOUNT CREATED SUCCESSFULLY!');
    console.log('=================================');
    console.log('📧 Email: analyticstruth@gmail.com');
    console.log('🔑 Password: temp123');
    console.log('📊 Plan: Family Plan ($7.99/month)');
    console.log('✅ Status: Active');
    console.log('');
    console.log('🚀 NEXT STEPS:');
    console.log('1. Go to: http://localhost:3000/subscriber-login');
    console.log('2. Enter the email and password above');
    console.log('3. Click "Sign In to Dashboard"');
    console.log('4. You will be redirected to your Parent Dashboard!');
    
    // Show alert with instructions
    alert('✅ TEMPORARY ACCOUNT CREATED!\n\nYou can now login with:\n\n📧 Email: analyticstruth@gmail.com\n🔑 Password: temp123\n\nClick OK, then visit:\nhttp://localhost:3000/subscriber-login');
})();
