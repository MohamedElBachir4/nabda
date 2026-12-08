import { PrismaClient } from "@prisma/client";

/**
 * Reuse one PrismaClient across warm Netlify Function invocations.
 * Prefer Neon's pooled DATABASE_URL (…-pooler…) in Netlify env vars.
 */
const globalForPrisma = globalThis as unknown as { __nabdaPrisma?: PrismaClient };

export const prisma =
  globalForPrisma.__nabdaPrisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["warn", "error"] : ["error"],
  });

if (!globalForPrisma.__nabdaPrisma) {
  globalForPrisma.__nabdaPrisma = prisma;
}
