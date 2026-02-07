import { useState } from 'react';

export const AddEmployeeForm = ({ onSubmit, isLoading }) => {
  const [formData, setFormData] = useState({
    employeeId: '',
    fullName: '',
    email: '',
    department: '',
  });
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};

    if (!formData.employeeId.trim()) {
      newErrors.employeeId = 'Employee ID is required';
    }
    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full Name is required';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    if (!formData.department.trim()) {
      newErrors.department = 'Department is required';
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
        fullName: '',
        email: '',
        department: '',
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="card section-gap">
      <h2>Add New Employee</h2>

      <div className="form-row mt-lg">
        <div className="form-group">
          <label htmlFor="employeeId">Employee ID *</label>
          <input
            id="employeeId"
            type="text"
            name="employeeId"
            value={formData.employeeId}
            onChange={handleChange}
            className={`input-field ${errors.employeeId ? 'error' : ''}`}
            placeholder="e.g., EMP001"
            disabled={isLoading}
          />
          {errors.employeeId && (
            <div className="error-message">
              <span>✕</span> {errors.employeeId}
            </div>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="fullName">Full Name *</label>
          <input
            id="fullName"
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            className={`input-field ${errors.fullName ? 'error' : ''}`}
            placeholder="e.g., John Doe"
            disabled={isLoading}
          />
          {errors.fullName && (
            <div className="error-message">
              <span>✕</span> {errors.fullName}
            </div>
          )}
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="email">Email *</label>
          <input
            id="email"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={`input-field ${errors.email ? 'error' : ''}`}
            placeholder="e.g., john@example.com"
            disabled={isLoading}
          />
          {errors.email && (
            <div className="error-message">
              <span>✕</span> {errors.email}
            </div>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="department">Department *</label>
          <input
            id="department"
            type="text"
            name="department"
            value={formData.department}
            onChange={handleChange}
            className={`input-field ${errors.department ? 'error' : ''}`}
            placeholder="e.g., Engineering"
            disabled={isLoading}
          />
          {errors.department && (
            <div className="error-message">
              <span>✕</span> {errors.department}
            </div>
          )}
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
              Adding...
            </>
          ) : (
            'Add Employee'
          )}
        </button>
      </div>
    </form>
  );
};
