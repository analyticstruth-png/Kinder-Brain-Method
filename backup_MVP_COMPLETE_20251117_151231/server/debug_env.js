const dotenv = require('dotenv');
dotenv.config({ path: '../.env' });
console.log('API Key from .env:', process.env.OPENAI_API_KEY);
console.log('Key length:', process.env.OPENAI_API_KEY?.length);
console.log('First 15 chars:', process.env.OPENAI_API_KEY?.substring(0, 15));