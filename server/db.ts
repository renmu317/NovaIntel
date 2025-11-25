// server/db.ts
import "dotenv/config";
import { Pool } from "pg";
import { drizzle } from "drizzle-orm/node-postgres";
import * as schema from "../shared/schema";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL is not set in .env");
}

// PostgreSQL 连接池
export const pool = new Pool({
  connectionString,
});

// Drizzle ORM 实例（带 schema）
export const db = drizzle(pool, { schema });

export type DbType = typeof db;
