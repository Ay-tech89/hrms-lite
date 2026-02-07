export const Navigation = ({ currentPage, onPageChange }) => {
  return (
    <nav className="container-custom">
      <button
        onClick={() => onPageChange('employees')}
        className={`btn ${
          currentPage === 'employees'
            ? 'btn-primary'
            : 'btn-secondary'
        }`}
      >
        👥 Employees
      </button>
      <button
        onClick={() => onPageChange('attendance')}
        className={`btn ${
          currentPage === 'attendance'
            ? 'btn-primary'
            : 'btn-secondary'
        }`}
      >
        📅 Attendance
      </button>
    </nav>
  );
};
