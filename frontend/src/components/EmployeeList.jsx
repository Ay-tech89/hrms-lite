export const EmployeeList = ({ employees, onDelete, isLoading }) => {
  if (employees.length === 0) {
    return (
      <div className="card text-center">
        <div className="empty-state">
          <div className="empty-state-icon">👥</div>
          <h3 className="empty-state-title">No Employees Found</h3>
          <p className="empty-state-text">
            Start by adding your first employee above
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <h2>Employee Directory</h2>

      <div className="table-responsive mt-lg">
        <table className="table">
          <thead>
            <tr>
              <th>Employee ID</th>
              <th>Full Name</th>
              <th>Email</th>
              <th>Department</th>
              <th style={{ width: '100px' }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((employee) => (
              <tr key={employee._id}>
                <td>
                  <strong>{employee.employeeId}</strong>
                </td>
                <td>{employee.fullName}</td>
                <td className="text-muted">{employee.email}</td>
                <td>{employee.department}</td>
                <td>
                  <button
                    onClick={() => onDelete(employee._id)}
                    className="btn btn-danger btn-sm"
                    disabled={isLoading}
                    title="Delete employee"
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
        Total employees: <strong className="text-base">{employees.length}</strong>
      </div>
    </div>
  );
};
