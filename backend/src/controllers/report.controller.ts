import { Response, NextFunction } from 'express';
import { AuthRequest } from '../types/express';
import { successResponse } from '../utils/response';
import { createActivityLog } from '../utils/activityLogger';
import { prisma } from '../config/db';

class ReportController {
    async getDashboardStats(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
        try {
            // 1. User Statistics
            const totalUsers = await prisma.user.count();
            const activeUsers = await prisma.user.count({ where: { status: 'active' } });
            const inactiveUsers = await prisma.user.count({ where: { status: 'inactive' } });

            // 2. Activity Statistics (Last 30 days)
            const thirtyDaysAgo = new Date();
            thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

            const totalActivities = await prisma.activityLog.count({
                where: { createdAt: { gte: thirtyDaysAgo } }
            });

            // Activities by Action Type
            const activitiesByActionGroup = await prisma.activityLog.groupBy({
                by: ['action'],
                where: { createdAt: { gte: thirtyDaysAgo } },
                _count: { action: true }
            });
            const activitiesByAction = activitiesByActionGroup.map(item => ({
                _id: item.action,
                count: item._count.action
            }));

            // Activities by Module
            const activitiesByModuleGroup = await prisma.activityLog.groupBy({
                by: ['module'],
                where: { createdAt: { gte: thirtyDaysAgo } },
                _count: { module: true }
            });
            const activitiesByModule = activitiesByModuleGroup.map(item => ({
                _id: item.module,
                count: item._count.module
            }));

            // Top Active Users (Last 30 days)
            // Prisma doesn't support complex groupBy with relations easily in one go to get names directly in the group result.
            // We can group by userId, then fetch user details or map them if possible.
            const topUsersGroup = await prisma.activityLog.groupBy({
                by: ['userId', 'name'],
                where: { createdAt: { gte: thirtyDaysAgo } },
                _count: { _all: true },
                orderBy: {
                    _count: {
                        userId: 'desc'
                    }
                },
                take: 5
            });

            const topActiveUsers = topUsersGroup.map(item => ({
                _id: { userId: item.userId, name: item.name },
                count: item._count._all
            }));

            const stats = {
                users: {
                    total: totalUsers,
                    active: activeUsers,
                    inactive: inactiveUsers
                },
                activities: {
                    total: totalActivities,
                    byAction: activitiesByAction,
                    byModule: activitiesByModule,
                    topUsers: topActiveUsers
                }
            };

            // Log report view
            await createActivityLog({
                userId: req.user!.id,
                name: req.user!.name,
                role: req.user!.role,
                action: 'VIEW',
                module: 'Reports',
                description: 'Viewed system analysis report',
                req,
            });

            res.status(200).json(successResponse('Report statistics retrieved successfully', stats));
        } catch (error) {
            next(error);
        }
    }

    async getUserActivityReport(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
        try {
            const userId = parseInt(req.params.userId);
            const page = parseInt(req.query.page as string) || 1;
            const limit = parseInt(req.query.limit as string) || 10;

            const user = await prisma.user.findUnique({
                where: { id: userId },
                select: { id: true, name: true, email: true, role: true, status: true }
            });

            if (!user) {
                res.status(404).json({ success: false, message: 'User not found' });
                return;
            }

            const total = await prisma.activityLog.count({ where: { userId } });
            const logs = await prisma.activityLog.findMany({
                where: { userId },
                orderBy: { createdAt: 'desc' },
                skip: (page - 1) * limit,
                take: limit
            });

            // Calculate user specific stats
            const activityStatsGroup = await prisma.activityLog.groupBy({
                by: ['action'],
                where: { userId },
                _count: { action: true }
            });

            const activityStats = activityStatsGroup.map(item => ({
                _id: item.action,
                count: item._count.action
            }));

            const report = {
                user,
                stats: activityStats,
                logs,
                pagination: {
                    page,
                    limit,
                    total,
                    totalPages: Math.ceil(total / limit),
                }
            };

            // Log detailed report view
            await createActivityLog({
                userId: req.user!.id,
                name: req.user!.name,
                role: req.user!.role,
                action: 'VIEW',
                module: 'Reports',
                description: `Viewed detailed activity report for user ${user.name}`,
                req,
            });

            res.status(200).json(successResponse('User activity report retrieved successfully', report));
        } catch (error) {
            next(error);
        }
    }
}

export default new ReportController();
