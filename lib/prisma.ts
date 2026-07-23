import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/lib/generated/prisma/client";

const globalForPrisma = globalThis as unknown as { prisma_v2?: PrismaClient };

import { Pool } from "pg";

const connectionStr = process.env.DATABASE_URL?.replace("?sslmode=require", "");
const pool = new Pool({ 
  connectionString: connectionStr,
  ssl: { rejectUnauthorized: false }
});
const adapter = new PrismaPg(pool);

export const prisma = globalForPrisma.prisma_v2 ?? new PrismaClient({ adapter });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma_v2 = prisma;
