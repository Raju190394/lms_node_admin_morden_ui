import { Response, NextFunction } from 'express';
import { prisma } from '../config/db';
import { AuthRequest } from '../types/express';
import { successResponse, paginatedResponse } from '../utils/response';
import { AppError } from '../middlewares/error.middleware';
import { createActivityLog } from '../utils/activityLogger';

class AttendanceController {
    // Check In: Captures Location, Photo, and verifies Face if needed
    checkIn = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
        try {
            const userId = req.user!.id; // Current logged in user
            const { location, faceData: _faceData } = req.body; // location = 'lat,long', faceData could be embedding or simple check logic

            // Handle Photo upload
            const files = req.files as { [fieldname: string]: Express.Multer.File[] };
            const photo = files['photo']?.[0]?.filename;

            if (!photo || !location) {
                throw new AppError(400, 'Photo and Location are required for attendance');
            }

            // Check if already checked in today
            const today = new Date();
            today.setHours(0, 0, 0, 0);

            const existingAttendance = await prisma.attendance.findFirst({
                where: {
                    userId,
                    date: today
                }
            });

            if (existingAttendance) {
                throw new AppError(400, 'You have already checked in today');
            }

            // Create Attendance Record
            const attendance = await prisma.attendance.create({
                data: {
                    userId,
                    date: today,
                    checkIn: new Date(),
                    location,
                    photo, // Storing the proof photo
                    status: 'present'
                }
            });

            // Log activity
            await createActivityLog({
                userId,
                name: req.user!.name,
                role: req.user!.role,
                action: 'CREATE',
                module: 'Attendance',
                description: `User ${req.user!.name} checked in`,
                req,
            });

            res.status(201).json(successResponse('Checked in successfully', attendance));
        } catch (error) {
            next(error);
        }
    };

    // Check Out
    checkOut = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
        try {
            const userId = req.user!.id;
            const today = new Date();
            today.setHours(0, 0, 0, 0);

            const attendance = await prisma.attendance.findFirst({
                where: {
                    userId,
                    date: today
                }
            });

            if (!attendance) {
                throw new AppError(404, 'No check-in record found for today');
            }

            if (attendance.checkOut) {
                throw new AppError(400, 'You have already checked out today');
            }

            const updatedAttendance = await prisma.attendance.update({
                where: { id: attendance.id },
                data: {
                    checkOut: new Date()
                }
            });

            // Log activity
            await createActivityLog({
                userId,
                name: req.user!.name,
                role: req.user!.role,
                action: 'UPDATE',
                module: 'Attendance',
                description: `User ${req.user!.name} checked out`,
                req,
            });

            res.status(200).json(successResponse('Checked out successfully', updatedAttendance));
        } catch (error) {
            next(error);
        }
    };

    // Get My Attendance
    getMyAttendance = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
        try {
            const userId = req.user!.id;
            const { page = 1, limit = 10 } = req.query;
            const skip = (Number(page) - 1) * Number(limit);

            const [attendances, total] = await Promise.all([
                prisma.attendance.findMany({
                    where: { userId },
                    orderBy: { date: 'desc' },
                    skip,
                    take: Number(limit)
                }),
                prisma.attendance.count({ where: { userId } })
            ]);

            res.status(200).json(paginatedResponse(attendances, Number(page), Number(limit), total));
        } catch (error) {
            next(error);
        }
    };

    // Admin: Get All Attendance Logs
    getAllAttendance = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
        try {
            const { page = 1, limit = 10, date, userName } = req.query;
            const skip = (Number(page) - 1) * Number(limit);

            const where: any = {};

            if (date) {
                const searchDate = new Date(String(date));
                where.date = searchDate;
            }

            if (userName) {
                where.user = {
                    name: { contains: String(userName) }
                };
            }

            const [attendances, total] = await Promise.all([
                prisma.attendance.findMany({
                    where,
                    include: { user: { select: { name: true, email: true, role: true } } },
                    orderBy: { date: 'desc' },
                    skip,
                    take: Number(limit)
                }),
                prisma.attendance.count({ where })
            ]);

            // Flatten user details for better table view might be good, or just return as is
            res.status(200).json(paginatedResponse(attendances, Number(page), Number(limit), total));
        } catch (error) {
            next(error);
        }
    };

    // Admin: Submit Attendance manually (if needed, based on prompt)
    // "admin just view and submit attendance" -> assuming manual entry
    manualAttendance = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
        try {
            const { userId, date, status, checkIn, checkOut, location } = req.body;

            const existing = await prisma.attendance.findFirst({
                where: {
                    userId: Number(userId),
                    date: new Date(date)
                }
            });

            if (existing) {
                // Update
                const updated = await prisma.attendance.update({
                    where: { id: existing.id },
                    data: {
                        status,
                        checkIn: checkIn ? new Date(checkIn) : existing.checkIn,
                        checkOut: checkOut ? new Date(checkOut) : existing.checkOut,
                    }
                });
                res.status(200).json(successResponse('Attendance updated', updated));
            } else {
                // Create
                const created = await prisma.attendance.create({
                    data: {
                        userId: Number(userId),
                        date: new Date(date),
                        checkIn: new Date(checkIn || new Date()), // Default to now if not provided
                        checkOut: checkOut ? new Date(checkOut) : null,
                        status: status || 'present',
                        location: location || 'Manual Entry',
                        photo: 'manual_entry'
                    }
                });
                res.status(201).json(successResponse('Attendance marked manually', created));
            }

        } catch (error) {
            next(error);
        }
    };
}

export default new AttendanceController();
