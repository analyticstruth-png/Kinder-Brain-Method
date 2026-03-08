// Test if backend server is running
fetch('http://localhost:3001/api/health')
  .then(response => {
    console.log('✅ Backend server is running. Status:', response.status);
    return response.text();
  })
  .then(data => {
    console.log('Server response:', data);
  })
  .catch(error => {
    console.error('❌ Backend server is NOT accessible:', error.message);
    console.log('Please make sure:');
    console.log('1. Backend server is running on port 3001');
    console.log('2. No firewall blocking localhost:3001');
    console.log('3. Backend package.json has correct start script');
  });
