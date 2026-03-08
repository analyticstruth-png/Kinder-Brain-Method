// Diagnostic script to test free dashboard access
console.log('🎯 FREE DASHBOARD DIAGNOSTIC SCRIPT');

// Test 1: Check current localStorage
console.log('🔍 Current localStorage.freeUser:', localStorage.getItem('freeUser'));

// Test 2: Manually set freeUser and test navigation
function testFreeDashboardAccess() {
    const testData = {
        email: 'test@diagnostic.com',
        accessDate: new Date().toISOString(),
        isFreeUser: true,
        diagnostic: true
    };
    
    console.log('🧪 Setting test data:', testData);
    localStorage.setItem('freeUser', JSON.stringify(testData));
    
    // Verify
    const verified = localStorage.getItem('freeUser');
    console.log('✅ Verification - stored data:', verified);
    
    // Try navigation
    console.log('🔄 Attempting navigation to /free-dashboard...');
    window.location.href = '/free-dashboard';
}

// Test 3: Clear and reset
function resetFreeAccess() {
    console.log('🗑️ Clearing freeUser data...');
    localStorage.removeItem('freeUser');
    console.log('✅ Cleared. Current data:', localStorage.getItem('freeUser'));
}

// Make functions available globally
window.testFreeDashboardAccess = testFreeDashboardAccess;
window.resetFreeAccess = resetFreeAccess;

console.log('💡 Available commands:');
console.log('   - testFreeDashboardAccess(): Set test data and navigate');
console.log('   - resetFreeAccess(): Clear freeUser data');
