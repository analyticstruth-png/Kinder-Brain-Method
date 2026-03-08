import pkg from 'pg';
const { Pool } = pkg;

const pool = new Pool({
  user: 'postgres',
  host: 'localhost', 
  database: 'kinder_blog',
  password: '1922',
  port: 5432,
});

async function testConnection() {
  try {
    const result = await pool.query('SELECT version()');
    console.log('✅ Database connected successfully!');
    console.log('PostgreSQL version:', result.rows[0].version);
    await pool.end();
  } catch (error: any) {
    console.log('❌ Database connection failed:');
    console.log(error.message);
  }
}

testConnection();