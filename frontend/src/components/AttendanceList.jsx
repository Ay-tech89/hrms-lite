export const AttendanceList = ({ attendance, employees, onDelete, isLoading }) => {
  const getEmployeeName = (employeeId) => {
    const employee = employees.find((emp) => emp._id === employeeId);
    return employee ? employee.fullName : 'Unknown Employee';
  };

  const getEmployeeId = (employeeId) => {
    const employee = employees.find((emp) => emp._id === employeeId);
    return employee ? employee.employeeId : '-';
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  if (attendance.length === 0) {
    return (
      <div className="card">
        <div className="empty-state">
          <div className="empty-state-icon">📅</div>
          <h3 className="empty-state-title">No Attendance Records</h3>
          <p className="empty-state-text">Start marking attendance above</p>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <h2>Attendance History</h2>

      <div className="table-responsive mt-lg">
        <table className="table">
          <thead>
            <tr>
              <th>Employee</th>
              <th>Employee ID</th>
              <th>Date</th>
              <th>Status</th>
              <th>Remarks</th>
              <th style={{ width: '100px' }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {attendance.map((record) => (
              <tr key={record._id}>
                <td>
                  <strong>{getEmployeeName(record.employeeId)}</strong>
                </td>
                <td className="text-muted">{getEmployeeId(record.employeeId)}</td>
                <td>{formatDate(record.date)}</td>
                <td>
                  <span
                    className={`badge ${
                      record.status === 'Present'
                        ? 'badge-present'
                        : 'badge-absent'
                    }`}
                  >
                    {record.status === 'Present' ? '✓' : '✕'} {record.status}
                  </span>
                </td>
                <td className="text-muted text-sm">{record.remarks || '-'}</td>
                <td>
                  <button
                    onClick={() => onDelete(record._id)}
                    className="btn btn-danger btn-sm"
                    disabled={isLoading}
                    title="Delete attendance record"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="text-sm text-muted mt-lg">
        Total records: <strong className="text-base">{attendance.length}</strong>
      </div>
    </div>
  );
};
