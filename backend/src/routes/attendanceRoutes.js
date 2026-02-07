import express from 'express';
import {
  markAttendance,
  getEmployeeAttendance,
  getAllAttendance,
  getAttendanceById,
  deleteAttendance,
} from '../controllers/attendanceController.js';

const router = express.Router();

// Attendance routes
router.post('/', markAttendance);
router.get('/', getAllAttendance);
router.get('/employee/:employeeId', getEmployeeAttendance);
router.get('/:id', getAttendanceById);
router.delete('/:id', deleteAttendance);

export default router;
