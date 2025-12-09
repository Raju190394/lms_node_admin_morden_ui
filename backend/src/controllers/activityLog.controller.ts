import { Response, NextFunction } from 'express';
import { AuthRequest } from '../types/express';
import { prisma } from '../config/db';
import { paginatedResponse } from '../utils/response';
import { createActivityLog } from '../utils/activityLogger';

class ActivityLogController {
    async getLogs(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
        try {
            const page = parseInt(req.query.page as string) || 1;
            const limit = parseInt(req.query.limit as string) || 10;
            const search = req.query.search as string;
            const module = req.query.module as string;
            const action = req.query.action as string;

            const where: any = {};

            if (search) {
                where.OR = [
                    { name: { contains: search } },
                    { description: { contains: search } },
                ];
            }

            if (module) {
                where.module = module;
            }

            if (action) {
                where.action = action;
            }

            const total = await prisma.activityLog.count({ where });
            const logs = await prisma.activityLog.findMany({
                where,
                orderBy: { createdAt: 'desc' },
                skip: (page - 1) * limit,
                take: limit,
            });

            // Log that super admin viewed logs
            await createActivityLog({
                userId: req.user!.id,
                name: req.user!.name,
                role: req.user!.role,
                action: 'VIEW',
                module: 'Activity Logs',
                description: 'Viewed activity logs',
                req,
            });

            res.status(200).json(
                paginatedResponse(logs, page, limit, total)
            );
        } catch (error) {
            next(error);
        }
    }
}

export default new ActivityLogController();
