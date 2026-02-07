import Employee from '../models/Employee.js';

// Add new employee
export const addEmployee = async (req, res, next) => {
  try {
    const { employeeId, fullName, email, department } = req.body;

    // Validate required fields
    if (!employeeId || !fullName || !email || !department) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required',
      });
    }

    // Check if employee with same ID already exists
    const existingEmployeeId = await Employee.findOne({ employeeId });
    if (existingEmployeeId) {
      return res.status(409).json({
        success: false,
        message: 'Employee ID already exists',
      });
    }

    // Check if employee with same email already exists
    const existingEmail = await Employee.findOne({ email: email.toLowerCase() });
    if (existingEmail) {
      return res.status(409).json({
        success: false,
        message: 'Email already exists',
      });
    }

    // Create new employee
    const employee = new Employee({
      employeeId: employeeId.trim(),
      fullName: fullName.trim(),
      email: email.toLowerCase().trim(),
      department: department.trim(),
    });

    await employee.save();

    res.status(201).json({
      success: true,
      message: 'Employee added successfully',
      data: employee,
    });
  } catch (error) {
    next(error);
  }
};

// Get all employees
export const getAllEmployees = async (req, res, next) => {
  try {
    const employees = await Employee.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: employees,
      total: employees.length,
    });
  } catch (error) {
    next(error);
  }
};

// Get single employee by ID
export const getEmployeeById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const employee = await Employee.findById(id);
    if (!employee) {
      return res.status(404).json({
        success: false,
        message: 'Employee not found',
      });
    }

    res.status(200).json({
      success: true,
      data: employee,
    });
  } catch (error) {
    next(error);
  }
};

// Update employee
export const updateEmployee = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { fullName, email, department } = req.body;

    const employee = await Employee.findById(id);
    if (!employee) {
      return res.status(404).json({
        success: false,
        message: 'Employee not found',
      });
    }

    // Check if new email is unique (if changed)
    if (email && email.toLowerCase() !== employee.email) {
      const existingEmail = await Employee.findOne({
        email: email.toLowerCase(),
      });
      if (existingEmail) {
        return res.status(409).json({
          success: false,
          message: 'Email already exists',
        });
      }
      employee.email = email.toLowerCase().trim();
    }

    if (fullName) employee.fullName = fullName.trim();
    if (department) employee.department = department.trim();

    await employee.save();

    res.status(200).json({
      success: true,
      message: 'Employee updated successfully',
      data: employee,
    });
  } catch (error) {
    next(error);
  }
};

// Delete employee
export const deleteEmployee = async (req, res, next) => {
  try {
    const { id } = req.params;

    const employee = await Employee.findByIdAndDelete(id);
    if (!employee) {
      return res.status(404).json({
        success: false,
        message: 'Employee not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Employee deleted successfully',
      data: employee,
    });
  } catch (error) {
    next(error);
  }
};
