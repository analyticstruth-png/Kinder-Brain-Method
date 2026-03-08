// scalability-test.js
// Run with: node scalability-test.js

const http = require('http');

class LoadTester {
  constructor(baseUrl, concurrentUsers, requestsPerUser) {
    this.baseUrl = baseUrl;
    this.concurrentUsers = concurrentUsers;
    this.requestsPerUser = requestsPerUser;
    this.results = [];
  }

  async makeRequest(path, method = 'GET') {
    return new Promise((resolve, reject) => {
      const req = http.request(`${this.baseUrl}${path}`, { method }, (res) => {
        let data = '';
        res.on('data', chunk => data += chunk);
        res.on('end', () => resolve({ 
          status: res.statusCode, 
          data: data.substring(0, 100),
          success: res.statusCode >= 200 && res.statusCode < 300
        }));
      });
      
      req.on('error', reject);
      req.setTimeout(5000, () => req.destroy());
      req.end();
    });
  }

  async simulateUser(userId) {
    const userResults = [];
    
    for (let i = 0; i < this.requestsPerUser; i++) {
      const start = Date.now();
      try {
        const result = await this.makeRequest('/api/health');
        const duration = Date.now() - start;
        userResults.push({ 
          success: true, 
          duration, 
          status: result.status,
          userId 
        });
      } catch (error) {
        userResults.push({ 
          success: false, 
          error: error.message,
          userId 
        });
      }
      
      // Random delay between requests
      await new Promise(resolve => 
        setTimeout(resolve, Math.random() * 200)
      );
    }
    
    return userResults;
  }

  async run() {
    console.log(`🚀 Starting load test...`);
    console.log(`👥 Concurrent users: ${this.concurrentUsers}`);
    console.log(`📊 Requests per user: ${this.requestsPerUser}`);
    console.log(`🎯 Total requests: ${this.concurrentUsers * this.requestsPerUser}`);
    
    const startTime = Date.now();
    const userPromises = [];
    
    for (let i = 0; i < this.concurrentUsers; i++) {
      userPromises.push(this.simulateUser(i));
    }
    
    const allUserResults = await Promise.all(userPromises);
    const totalTime = Date.now() - startTime;
    
    this.analyzeResults(allUserResults.flat(), totalTime);
  }

  analyzeResults(allRequests, totalTime) {
    const successfulRequests = allRequests.filter(r => r.success);
    const failedRequests = allRequests.filter(r => !r.success);
    const responseTimes = successfulRequests.map(r => r.duration);
    
    const avgResponseTime = responseTimes.reduce((a, b) => a + b, 0) / responseTimes.length;
    const maxResponseTime = Math.max(...responseTimes);
    const minResponseTime = Math.min(...responseTimes);
    
    console.log('\n📈 LOAD TEST RESULTS:');
    console.log(`✅ Successful: ${successfulRequests.length}`);
    console.log(`❌ Failed: ${failedRequests.length}`);
    console.log(`📊 Success rate: ${((successfulRequests.length / allRequests.length) * 100).toFixed(1)}%`);
    console.log(`⏱️ Avg response: ${avgResponseTime.toFixed(2)}ms`);
    console.log(`📏 Min/Max: ${minResponseTime}ms / ${maxResponseTime}ms`);
    console.log(`🏁 Total time: ${totalTime}ms`);
    console.log(`📦 RPS: ${(allRequests.length / (totalTime / 1000)).toFixed(2)}`);
    
    if (failedRequests.length > 0) {
      console.log('\n🔍 FAILURE ANALYSIS (first 5):');
      failedRequests.slice(0, 5).forEach((fail, i) => {
        console.log(`   ${i + 1}. User ${fail.userId}: ${fail.error}`);
      });
    }
    
    // Performance assessment
    if (avgResponseTime < 100) {
      console.log('🎉 EXCELLENT: System is very responsive!');
    } else if (avgResponseTime < 500) {
      console.log('👍 GOOD: System performance is acceptable');
    } else {
      console.log('⚠️ NEEDS OPTIMIZATION: Response times are high');
    }
  }
}

// Run test with different loads
async function runAllTests() {
  const tests = [
    { users: 10, requests: 10 },   // Light load
    { users: 25, requests: 20 },   // Medium load  
    { users: 50, requests: 10 },   // High concurrency
  ];

  for (const test of tests) {
    console.log('\n' + '='.repeat(50));
    const tester = new LoadTester('http://localhost:3001', test.users, test.requests);
    await tester.run();
    await new Promise(resolve => setTimeout(resolve, 2000)); // Cool down
  }
}

runAllTests().catch(console.error);
