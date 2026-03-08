const path = require('path'); 
require('dotenv').config({ path: path.join(process.cwd(), '.env') }); 
console.log('JWT_SECRET:', process.env.JWT_SECRET ? 'SET' : 'MISSING'); 
console.log('DATABASE_URL:', process.env.DATABASE_URL ? 'SET' : 'MISSING'); 
