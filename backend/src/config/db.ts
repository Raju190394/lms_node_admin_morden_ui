import { PrismaClient } from '@prisma/client';
import env from './env';
import logger from '../utils/logger';

// Prisma Client for MySQL
export const prisma = new PrismaClient({
    log: env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error'],
});

export const connectDatabase = async (): Promise<void> => {
    try {
        await prisma.$connect();
        logger.info('✅ Database connected successfully');
    } catch (error) {
        logger.error('❌ Database connection error:', error);
        process.exit(1);
    }
};

// Graceful shutdown
export const disconnectDatabases = async (): Promise<void> => {
    await prisma.$disconnect();
    logger.info('🔌 Database disconnected');
};
