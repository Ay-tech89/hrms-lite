import { useState, useEffect } from 'react';
import { AttendanceForm } from '../components/AttendanceForm';
import { AttendanceList } from '../components/AttendanceList';
import { Alert } from '../components/Alert';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { SkeletonLoader } from '../components/LoadingSpinner';
import { employeeAPI, attendanceAPI } from '../services/api';

export const AttendancePage = () => {
  const [employees, setEmployees] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [alert, setAlert] = useState(null);
  const [deleteDialog, setDeleteDialog] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [empResponse, attResponse] = await Promise.all([
        employeeAPI.getAllEmployees(),
        attendanceAPI.getAllAttendance(),
      ]);
      setEmployees(empResponse.data || []);
      setAttendance(attResponse.data || []);
    } catch (error) {
      setAlert({
        type: 'error',
        message: error.message || 'Failed to load data',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleMarkAttendance = async (data) => {
    try {
      setSubmitting(true);
      const response = await attendanceAPI.markAttendance(data);

      // Check if this is an update or a new record
      const existingIndex = attendance.findIndex(
        (rec) => rec._id === response.data._id
      );

      if (existingIndex >= 0) {
        // Update existing record
        setAttendance((prev) => [
          ...prev.slice(0, existingIndex),
          response.data,
          ...prev.slice(existingIndex + 1),
        ]);
        setAlert({
          type: 'success',
          message: '✓ Attendance updated successfully',
        });
      } else {
        // Add new record
        setAttendance((prev) => [response.data, ...prev]);
        setAlert({
          type: 'success',
          message: '✓ Attendance marked successfully',
        });
      }
      setTimeout(() => setAlert(null), 3000);
    } catch (error) {
      setAlert({
        type: 'error',
        message: error.message || 'Failed to mark attendance',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteAttendance = (id) => {
    setDeleteDialog({ id, type: 'attendance' });
  };

  const confirmDelete = async () => {
    if (!deleteDialog?.id) return;

    try {
      setSubmitting(true);
      await attendanceAPI.deleteAttendance(deleteDialog.id);
      setAttendance((prev) => prev.filter((rec) => rec._id !== deleteDialog.id));
      setAlert({
        type: 'success',
        message: '✓ Attendance record deleted successfully',
      });
      setDeleteDialog(null);
      setTimeout(() => setAlert(null), 3000);
    } catch (error) {
      setAlert({
        type: 'error',
        message: error.message || 'Failed to delete attendance record',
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
          title="Delete Attendance Record"
          message="This action will remove the attendance record. It cannot be undone."
          onConfirm={confirmDelete}
          onCancel={() => setDeleteDialog(null)}
          isLoading={submitting}
        />
      )}

      {loading ? (
        <>
          <SkeletonLoader />
          <div style={{ marginTop: '32px' }}>
            <SkeletonLoader />
          </div>
        </>
      ) : (
        <>
          <AttendanceForm
            employees={employees}
            onSubmit={handleMarkAttendance}
            isLoading={submitting}
          />
          <AttendanceList
            attendance={attendance}
            employees={employees}
            onDelete={handleDeleteAttendance}
            isLoading={submitting}
          />
        </>
      )}
    </div>
  );
};
