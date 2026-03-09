import { PrismaClient } from '@prisma/client';

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

// Chúng ta thêm 'log' để object không bị rỗng, giúp Prisma 7 nhận diện DATABASE_URL từ .env tốt hơn
export const prisma = globalForPrisma.prisma ?? new PrismaClient({
  log: ['query', 'error'],
});

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;