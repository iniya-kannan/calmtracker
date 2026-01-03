import { Pool } from 'pg';
import { drizzle } from 'drizzle-orm/node-postgres';
import * as schema from "../shared/schema";

let pool: Pool | null = null;
let db: any = null;

function initializeDatabase() {
  console.log('Initializing database connection...');
  console.log('DATABASE_URL exists:', !!process.env.DATABASE_URL);
  console.log('DATABASE_URL value:', process.env.DATABASE_URL);
  
  if (!process.env.DATABASE_URL) {
    console.error('DATABASE_URL is not set in environment variables');
    console.error('Available env vars:', Object.keys(process.env));
    throw new Error(
      "DATABASE_URL must be set. Did you forget to provision a database?",
    );
  }
  
  if (!pool) {
    console.log('Creating new database pool...');
    try {
      pool = new Pool({ 
        connectionString: process.env.DATABASE_URL,
        ssl: false // Disable SSL for local development
      });
      db = drizzle({ client: pool, schema });
      console.log('Database connection established successfully');
    } catch (error) {
      console.error('Database connection failed:', error);
      throw error;
    }
  }
  
  return { pool, db };
}

export function getPool() {
  if (!pool) {
    const { pool: newPool } = initializeDatabase();
    return newPool;
  }
  return pool;
}

export function getDb() {
  if (!db) {
    const { db: newDb } = initializeDatabase();
    return newDb;
  }
  return db;
}