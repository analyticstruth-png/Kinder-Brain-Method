console.log('Testing JWT configuration...'); 
console.log('JWT_SECRET from env:', process.env.JWT_SECRET); 
console.log('JWT_SECRET length:', process.env.JWT_SECRET ? process.env.JWT_SECRET.length : 'MISSING'); 
console.log('JWT_SECRET value:', process.env.JWT_SECRET ? process.env.JWT_SECRET.substring(0, 10) + '...' : 'MISSING'); 
