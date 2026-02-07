import Attendance from '../models/Attendance.js';
import Employee from '../models/Employee.js';

// Mark attendance
export const markAttendance = async (req, res, next) => {
  try {
    const { employeeId, date, status, remarks } = req.body;

    // Validate required fields
    if (!employeeId || !date || !status) {
      return res.status(400).json({
        success: false,
        message: 'Employee ID, date, and status are required',
      });
    }

    // Validate status
    if (!['Present', 'Absent'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Status must be either Present or Absent',
      });
    }

    // Check if employee exists
    const employee = await Employee.findById(employeeId);
    if (!employee) {
      return res.status(404).json({
        success: false,
        message: 'Employee not found',
      });
    }

    // Parse and normalize date
    const attendanceDate = new Date(date);
    if (isNaN(attendanceDate.getTime())) {
      return res.status(400).json({
        success: false,
        message: 'Invalid date format',
      });
    }

    // Set time to 00:00:00
    attendanceDate.setHours(0, 0, 0, 0);

    // Check if attendance already exists for this employee on this date
    const existingAttendance = await Attendance.findOne({
      employeeId,
      date: attendanceDate,
    });

    if (existingAttendance) {
      // Update existing attendance
      existingAttendance.status = status;
      if (remarks) existingAttendance.remarks = remarks.trim();

      await existingAttendance.save();

      return res.status(200).json({
        success: true,
        message: 'Attendance updated successfully',
        data: existingAttendance,
      });
    }

    // Create new attendance record
    const attendance = new Attendance({
      employeeId,
      date: attendanceDate,
      status,
      remarks: remarks ? remarks.trim() : undefined,
    });

    await attendance.save();

    // Populate employee details
    await attendance.populate('employeeId', 'fullName employeeId email department');

    res.status(201).json({
      success: true,
      message: 'Attendance marked successfully',
      data: attendance,
    });
  } catch (error) {
    next(error);
  }
};

// Get attendance history for an employee
export const getEmployeeAttendance = async (req, res, next) => {
  try {
    const { employeeId } = req.params;
    const { startDate, endDate } = req.query;

    // Check if employee exists
    const employee = await Employee.findById(employeeId);
    if (!employee) {
      return res.status(404).json({
        success: false,
        message: 'Employee not found',
      });
    }

    // Build query
    const query = { employeeId };

    if (startDate || endDate) {
      query.date = {};

      if (startDate) {
        const start = new Date(startDate);
        start.setHours(0, 0, 0, 0);
        query.date.$gte = start;
      }

      if (endDate) {
        const end = new Date(endDate);
        end.setHours(23, 59, 59, 999);
        query.date.$lte = end;
      }
    }

    const attendance = await Attendance.find(query)
      .sort({ date: -1 })
      .populate('employeeId', 'fullName employeeId email department');

    res.status(200).json({
      success: true,
      data: attendance,
      total: attendance.length,
    });
  } catch (error) {
    next(error);
  }
};

// Get all attendance records
export const getAllAttendance = async (req, res, next) => {
  try {
    const { date, employeeId } = req.query;

    const query = {};

    if (date) {
      const attendanceDate = new Date(date);
      attendanceDate.setHours(0, 0, 0, 0);
      query.date = attendanceDate;
    }

    if (employeeId) {
      query.employeeId = employeeId;
    }

    const attendance = await Attendance.find(query)
      .sort({ date: -1 })
      .populate('employeeId', 'fullName employeeId email department');

    res.status(200).json({
      success: true,
      data: attendance,
      total: attendance.length,
    });
  } catch (error) {
    next(error);
  }
};

// Get attendance by ID
export const getAttendanceById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const attendance = await Attendance.findById(id).populate(
      'employeeId',
      'fullName employeeId email department'
    );

    if (!attendance) {
      return res.status(404).json({
        success: false,
        message: 'Attendance record not found',
      });
    }

    res.status(200).json({
      success: true,
      data: attendance,
    });
  } catch (error) {
    next(error);
  }
};

// Delete attendance record
export const deleteAttendance = async (req, res, next) => {
  try {
    const { id } = req.params;

    const attendance = await Attendance.findByIdAndDelete(id);

    if (!attendance) {
      return res.status(404).json({
        success: false,
        message: 'Attendance record not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Attendance record deleted successfully',
      data: attendance,
    });
  } catch (error) {
    next(error);
  }
};
