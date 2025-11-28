import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import pkg from "pg";
import dotenv from "dotenv";
dotenv.config();

const { Pool } = pkg;
console.log("Database URL:", process.env.DATABASE_URL);
// Create PG Pool
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

// Create Prisma Adapter
const adapter = new PrismaPg(pool);

// Create Prisma Client
export const prisma = new PrismaClient({
  adapter,  // attach adapter
});
