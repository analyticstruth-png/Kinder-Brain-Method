// Comprehensive Free Dashboard Test Suite
console.log('🎯 FREE DASHBOARD TEST SUITE LOADED');

// Test suite object
window.freeDashboardTests = {
  // Test 1: Basic localStorage functionality
  testLocalStorage: function() {
    console.log('🧪 TEST 1: localStorage functionality');
    const testData = { test: 'data', timestamp: Date.now() };
    
    try {
      localStorage.setItem('testKey', JSON.stringify(testData));
      const retrieved = JSON.parse(localStorage.getItem('testKey'));
      const success = retrieved.test === 'data';
      
      console.log('✅ localStorage test:', success ? 'PASSED' : 'FAILED');
      localStorage.removeItem('testKey');
      return success;
    } catch (error) {
      console.error('❌ localStorage test FAILED:', error);
      return false;
    }
  },
  
  // Test 2: Free user data storage
  testFreeUserStorage: function() {
    console.log('🧪 TEST 2: Free user data storage');
    const freeUserData = {
      email: 'test@example.com',
      accessDate: new Date().toISOString(),
      isFreeUser: true
    };
    
    try {
      localStorage.setItem('freeUser', JSON.stringify(freeUserData));
      const stored = JSON.parse(localStorage.getItem('freeUser'));
      const success = stored && stored.isFreeUser === true;
      
      console.log('✅ Free user storage test:', success ? 'PASSED' : 'FAILED');
      return success;
    } catch (error) {
      console.error('❌ Free user storage test FAILED:', error);
      return false;
    }
  },
  
  // Test 3: Navigation simulation
  testNavigation: function() {
    console.log('🧪 TEST 3: Navigation simulation');
    
    // Test programmatic navigation
    if (window.ReactRouter && window.ReactRouter.navigate) {
      console.log('✅ React Router navigation available');
      return true;
    } else {
      console.log('⚠️ React Router navigation not directly available');
      // Fallback test
      try {
        const currentPath = window.location.pathname;
        window.history.pushState({}, '', '/test-path');
        const changed = window.location.pathname === '/test-path';
        window.history.pushState({}, '', currentPath);
        console.log('✅ History API test:', changed ? 'PASSED' : 'FAILED');
        return changed;
      } catch (error) {
        console.error('❌ Navigation test FAILED:', error);
        return false;
      }
    }
  },
  
  // Test 4: Protected route access
  testProtectedRoute: function() {
    console.log('🧪 TEST 4: Protected route simulation');
    
    // Set test data
    localStorage.setItem('freeUser', JSON.stringify({
      email: 'protected@test.com',
      isFreeUser: true,
      test: 'protected_route'
    }));
    
    // Try to access protected route
    setTimeout(() => {
      console.log('🔄 Attempting to access /free-dashboard...');
      window.location.href = '/free-dashboard';
    }, 1000);
    
    return true;
  },
  
  // Run all tests
  runAllTests: function() {
    console.log('🚀 RUNNING ALL TESTS...');
    const results = [
      this.testLocalStorage(),
      this.testFreeUserStorage(),
      this.testNavigation()
    ];
    
    const allPassed = results.every(result => result === true);
    console.log(`🎯 ALL TESTS ${allPassed ? 'PASSED' : 'FAILED'}`);
    
    if (allPassed) {
      console.log('✅ System is ready for free dashboard access');
      this.testProtectedRoute();
    } else {
      console.log('❌ Some tests failed. Check console for details.');
    }
    
    return allPassed;
  },
  
  // Quick access test
  quickTest: function() {
    console.log('⚡ QUICK ACCESS TEST');
    localStorage.setItem('freeUser', JSON.stringify({
      email: 'quick@test.com',
      isFreeUser: true,
      quickTest: true
    }));
    
    console.log('💾 freeUser data set. Try accessing:');
    console.log('   - /free-dashboard (protected)');
    console.log('   - /free-dashboard-public (public)');
    
    // Provide direct links
    setTimeout(() => {
      window.location.href = '/free-dashboard';
    }, 500);
  }
};

console.log('💡 Available commands:');
console.log('   - freeDashboardTests.runAllTests()');
console.log('   - freeDashboardTests.quickTest()');
console.log('   - freeDashboardTests.testProtectedRoute()');
