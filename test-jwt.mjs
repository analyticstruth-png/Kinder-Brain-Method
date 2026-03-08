import dotenv from 'dotenv'; 
import jwt from 'jsonwebtoken'; 
dotenv.config(); 
const testPayload = { userId: 'test', email: 'test@example.com' }; 
const token = jwt.sign(testPayload, process.env.JWT_SECRET, { expiresIn: '7d' }); 
console.log('Generated token:', token); 
try { 
  const decoded = jwt.verify(token, process.env.JWT_SECRET); 
  console.log('Token verified successfully:', decoded); 
} catch (error) { 
  console.log('Token verification failed:', error.message); 
} 
