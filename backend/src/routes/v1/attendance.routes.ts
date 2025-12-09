import { Router } from 'express';
import { authorize } from '../../middlewares/auth.middleware';
import attendanceController from '../../controllers/attendance.controller';
import { uploadStudentFiles } from '../../middlewares/upload.middleware';

const router = Router();

// User Routes
router.post('/check-in', authorize(['user', 'admin', 'super_admin']), uploadStudentFiles, attendanceController.checkIn);
router.post('/check-out', authorize(['user', 'admin', 'super_admin']), attendanceController.checkOut);
router.get('/my-logs', authorize(['user', 'admin', 'super_admin']), attendanceController.getMyAttendance);

// Admin Routes
router.get('/', authorize(['admin', 'super_admin']), attendanceController.getAllAttendance);
router.post('/manual', authorize(['admin', 'super_admin']), attendanceController.manualAttendance);

export default router;
