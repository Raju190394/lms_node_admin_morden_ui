import { Request, Response, NextFunction } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const QualificationController = {
    async create(req: Request, res: Response, next: NextFunction) {
        try {
            const { name, code, status } = req.body;
            const existing = await prisma.qualification.findUnique({ where: { name } });
            if (existing) {
                res.status(400).json({ message: 'Qualification with this name already exists' });
                return;
            }

            const qualification = await prisma.qualification.create({
                data: { name, code, status }
            });

            res.status(201).json({
                message: 'Qualification created successfully',
                data: qualification
            });
        } catch (error) {
            next(error);
        }
    },

    async getAll(req: Request, res: Response, next: NextFunction) {
        try {
            const { page = 1, limit = 10, search, status } = req.query;
            const skip = (Number(page) - 1) * Number(limit);

            const where: any = {};
            if (search) {
                where.OR = [
                    { name: { contains: String(search) } },
                    { code: { contains: String(search) } }
                ];
            }
            if (status) {
                where.status = String(status);
            }

            const [qualifications, total] = await Promise.all([
                prisma.qualification.findMany({
                    where,
                    skip,
                    take: Number(limit),
                    orderBy: { createdAt: 'desc' }
                }),
                prisma.qualification.count({ where })
            ]);

            res.json({
                data: qualifications,
                pagination: {
                    total,
                    page: Number(page),
                    limit: Number(limit),
                    totalPages: Math.ceil(total / Number(limit))
                }
            });
        } catch (error) {
            next(error);
        }
    },

    async getById(req: Request, res: Response, next: NextFunction) {
        try {
            const { id } = req.params;
            const qualification = await prisma.qualification.findUnique({
                where: { id: Number(id) }
            });

            if (!qualification) {
                res.status(404).json({ message: 'Qualification not found' });
                return;
            }

            res.json({ data: qualification });
        } catch (error) {
            next(error);
        }
    },

    async update(req: Request, res: Response, next: NextFunction) {
        try {
            const { id } = req.params;
            const { name, code, status } = req.body;

            const existing = await prisma.qualification.findUnique({
                where: { id: Number(id) }
            });

            if (!existing) {
                res.status(404).json({ message: 'Qualification not found' });
                return;
            }

            if (name !== existing.name) {
                const duplicate = await prisma.qualification.findUnique({ where: { name } });
                if (duplicate) {
                    res.status(400).json({ message: 'Qualification name already in use' });
                    return;
                }
            }

            const qualification = await prisma.qualification.update({
                where: { id: Number(id) },
                data: { name, code, status }
            });

            res.json({
                message: 'Qualification updated successfully',
                data: qualification
            });
        } catch (error) {
            next(error);
        }
    },

    async delete(req: Request, res: Response, next: NextFunction) {
        try {
            const { id } = req.params;
            await prisma.qualification.delete({
                where: { id: Number(id) }
            });

            res.json({ message: 'Qualification deleted successfully' });
        } catch (error) {
            next(error);
        }
    },

    // Helper to get all active qualifications for dropdowns without pagination
    async getActive(_req: Request, res: Response, next: NextFunction) {
        try {
            const qualifications = await prisma.qualification.findMany({
                where: { status: 'active' },
                orderBy: { name: 'asc' }
            });
            res.json({ data: qualifications });
        } catch (error) {
            next(error);
        }
    }
};
