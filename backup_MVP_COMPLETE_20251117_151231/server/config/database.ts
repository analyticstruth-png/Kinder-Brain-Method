// server/config/database.ts
import pkg from 'pg';
const { Pool } = pkg;
import dotenv from 'dotenv';
import { PrismaClient } from '@prisma/client';

dotenv.config();

// Define interface for pool configuration
interface PoolConfig {
  user: string;
  host: string;
  database: string;
  password: string;
  port: number;
}

const poolConfig: PoolConfig = {
  user: process.env.DB_USER || 'postgres',
  host: process.env.DB_HOST || 'localhost',
  database: process.env.DB_NAME || 'kinder_blog',
  password: process.env.DB_PASSWORD || '1922',
  port: parseInt(process.env.DB_PORT || '5432'),
};

const pool = new Pool(poolConfig);

pool.on('connect', () => {
  console.log('✅ Connected to PostgreSQL database');
});

pool.on('error', (err: Error) => {
  console.error('❌ Database connection error:', err);
});

// Add Prisma Client for new functionality
const prisma = new PrismaClient();

// Add proper TypeScript typing for the pool
export interface QueryResult<T = any> {
  rows: T[];
  rowCount: number | null;
  command: string;
  oid: number;
  fields: any[];
}

// Export both for backward compatibility
export { prisma };
export default pool;