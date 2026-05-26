import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "./generated/client";

// In Prisma v7, the connection URL is passed directly to the adapter,
// not declared in schema.prisma. The adapter is then passed to PrismaClient.
function createPrismaClient() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error("DATABASE_URL environment variable is not set");
  }
  const adapter = new PrismaPg({ connectionString });
  return new PrismaClient({ adapter });
}

// Singleton instance for use across the monorepo
declare global {
  // eslint-disable-next-line no-var
  var __prisma: PrismaClient | undefined;
}

export const prisma: PrismaClient =
  globalThis.__prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalThis.__prisma = prisma;
}

export { createPrismaClient, PrismaClient };
export type {
  User,
  Workspace,
  WorkspaceMember,
  Project,
  Issue,
} from "./generated/client";
export { Role, IssueStatus, IssuePriority } from "./generated/client";
