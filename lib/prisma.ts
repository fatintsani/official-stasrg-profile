import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

function createPrismaClient() {
  return new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["query", "error", "warn"] : ["error"],
  });
}

// Invalidate outdated global instance if it lacks newly generated models like eventRegistration or collaborationProposal
if (
  globalForPrisma.prisma &&
  (!(globalForPrisma.prisma as any).eventRegistration ||
    !(globalForPrisma.prisma as any).collaborationProposal)
) {
  globalForPrisma.prisma = undefined;
}

export const prisma = globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

export default prisma;
