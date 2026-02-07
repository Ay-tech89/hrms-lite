import { useState, useEffect } from 'react';
import { AddEmployeeForm } from '../components/AddEmployeeForm';
import { EmployeeList } from '../components/EmployeeList';
import { Alert } from '../components/Alert';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { LoadingSpinner, SkeletonLoader } from '../components/LoadingSpinner';
import { employeeAPI } from '../services/api';

export const EmployeesPage = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [alert, setAlert] = useState(null);
  const [deleteDialog, setDeleteDialog] = useState(null);

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      setLoading(true);
      const response = await employeeAPI.getAllEmployees();
      setEmployees(response.data || []);
    } catch (error) {
      setAlert({
        type: 'error',
        message: error.message || 'Failed to load employees',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleAddEmployee = async (data) => {
    try {
      setSubmitting(true);
      const response = await employeeAPI.addEmployee(data);
      setEmployees((prev) => [response.data, ...prev]);
      setAlert({
        type: 'success',
        message: '✓ Employee added successfully',
      });
      setTimeout(() => setAlert(null), 3000);
    } catch (error) {
      setAlert({
        type: 'error',
        message: error.message || 'Failed to add employee',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteEmployee = (id) => {
    setDeleteDialog({ id, type: 'employee' });
  };

  const confirmDelete = async () => {
    if (!deleteDialog?.id) return;

    try {
      setSubmitting(true);
      await employeeAPI.deleteEmployee(deleteDialog.id);
      setEmployees((prev) => prev.filter((emp) => emp._id !== deleteDialog.id));
      setAlert({
        type: 'success',
        message: '✓ Employee deleted successfully',
      });
      setDeleteDialog(null);
      setTimeout(() => setAlert(null), 3000);
    } catch (error) {
      setAlert({
        type: 'error',
        message: error.message || 'Failed to delete employee',
      });
      setDeleteDialog(null);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container-custom mt-lg pb-lg">
      {alert && (
        <Alert
          type={alert.type}
          message={alert.message}
          onClose={() => setAlert(null)}
        />
      )}

      {deleteDialog && (
        <ConfirmDialog
          title="Delete Employee"
          message="This action cannot be undone. All attendance records for this employee will remain in the system."
          onConfirm={confirmDelete}
          onCancel={() => setDeleteDialog(null)}
          isLoading={submitting}
        />
      )}

      <AddEmployeeForm onSubmit={handleAddEmployee} isLoading={submitting} />

      {loading ? (
        <SkeletonLoader />
      ) : (
        <EmployeeList
          employees={employees}
          onDelete={handleDeleteEmployee}
          isLoading={submitting}
        />
      )}
    </div>
  );
};
