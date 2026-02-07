export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validateEmployeeId = (employeeId) => {
  return employeeId && employeeId.trim().length > 0 && employeeId.trim().length <= 20;
};

export const validateFullName = (fullName) => {
  return fullName && fullName.trim().length >= 2 && fullName.trim().length <= 100;
};

export const validateDepartment = (department) => {
  return (
    department && department.trim().length >= 2 && department.trim().length <= 50
  );
};

export const validateAttendanceStatus = (status) => {
  return ['Present', 'Absent'].includes(status);
};

export const validateDate = (date) => {
  const parsedDate = new Date(date);
  return !isNaN(parsedDate.getTime());
};
