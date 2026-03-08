// server/db.ts - UPDATED FOR PRISMA
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export { prisma };

// For backward compatibility, you can also export a pool if needed
import { Pool } from 'pg';
import dotenv from 'dotenv';

dotenv.config();

export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
});

// Test database connection
pool.on('connect', () => {
  console.log('✅ Connected to PostgreSQL database via pool');
});

pool.on('error', (err) => {
  console.error('❌ Database connection error:', err);
});

// Test Prisma connection
prisma.$connect()
  .then(() => {
    console.log('✅ Prisma ORM connected successfully');
  })
  .catch((err) => {
    console.error('❌ Prisma connection error:', err);
  });