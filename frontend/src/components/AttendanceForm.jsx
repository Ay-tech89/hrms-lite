import { useState } from 'react';

export const AttendanceForm = ({ employees, onSubmit, isLoading }) => {
  const [formData, setFormData] = useState({
    employeeId: '',
    date: new Date().toISOString().split('T')[0],
    status: 'Present',
    remarks: '',
  });
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};

    if (!formData.employeeId) {
      newErrors.employeeId = 'Please select an employee';
    }
    if (!formData.date) {
      newErrors.date = 'Date is required';
    }
    if (!formData.status) {
      newErrors.status = 'Status is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit(formData);
      setFormData({
        employeeId: '',
        date: new Date().toISOString().split('T')[0],
        status: 'Present',
        remarks: '',
      });
    }
  };

  if (employees.length === 0) {
    return (
      <div className="card section-gap">
        <div className="alert alert-warning">
          <span>⚠</span>
          <div>
            <strong>No employees available</strong>
            <p className="text-sm mt-2">Please add employees first before marking attendance.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="card section-gap">
      <h2>Mark Attendance</h2>

      <div className="form-row mt-lg">
        <div className="form-group">
          <label htmlFor="employeeId">Employee *</label>
          <select
            id="employeeId"
            name="employeeId"
            value={formData.employeeId}
            onChange={handleChange}
            className={`input-field ${errors.employeeId ? 'error' : ''}`}
            disabled={isLoading}
          >
            <option value="">Select an employee</option>
            {employees.map((emp) => (
              <option key={emp._id} value={emp._id}>
                {emp.fullName} ({emp.employeeId})
              </option>
            ))}
          </select>
          {errors.employeeId && (
            <div className="error-message">
              <span>✕</span> {errors.employeeId}
            </div>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="date">Date *</label>
          <input
            id="date"
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            className={`input-field ${errors.date ? 'error' : ''}`}
            disabled={isLoading}
          />
          {errors.date && (
            <div className="error-message">
              <span>✕</span> {errors.date}
            </div>
          )}
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="status">Status *</label>
          <select
            id="status"
            name="status"
            value={formData.status}
            onChange={handleChange}
            className={`input-field ${errors.status ? 'error' : ''}`}
            disabled={isLoading}
          >
            <option value="Present">Present</option>
            <option value="Absent">Absent</option>
          </select>
          {errors.status && (
            <div className="error-message">
              <span>✕</span> {errors.status}
            </div>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="remarks">Remarks</label>
          <input
            id="remarks"
            type="text"
            name="remarks"
            value={formData.remarks}
            onChange={handleChange}
            className="input-field"
            placeholder="e.g., Half day, Work from home"
            disabled={isLoading}
            maxLength={100}
          />
          <div className="text-xs text-muted mt-sm">
            {formData.remarks.length}/100 characters
          </div>
        </div>
      </div>

      <div className="form-actions mt-lg">
        <button
          type="submit"
          className="btn btn-primary"
          disabled={isLoading}
        >
          {isLoading ? (
            <>
              <svg className="w-4 h-4 mr-2 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" fill="none" strokeDasharray="10" />
              </svg>
              Marking...
            </>
          ) : (
            'Mark Attendance'
          )}
        </button>
      </div>
    </form>
  );
};
