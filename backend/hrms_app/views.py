from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from .models import Employee, Attendance
from .serializers import EmployeeSerializer, AttendanceSerializer
from mongoengine.errors import ValidationError, NotUniqueError
from datetime import datetime, timedelta


class EmployeeViewSet(viewsets.ModelViewSet):
    """ViewSet for Employee CRUD operations"""
    serializer_class = EmployeeSerializer

    def get_queryset(self):
        """Return all employees"""
        try:
            return list(Employee.objects.all())
        except Exception as e:
            return []

    def list(self, request, *args, **kwargs):
        """Get all employees"""
        try:
            employees = Employee.objects.all().order_by('-created_at')
            data = [emp.to_dict() for emp in employees]
            return Response({'data': data, 'message': 'Employees retrieved successfully'})
        except Exception as e:
            return Response(
                {'error': str(e)},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )

    def create(self, request, *args, **kwargs):
        """Create a new employee"""
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        try:
            employee = serializer.save()
            return Response(
                {'data': employee.to_dict(), 'message': 'Employee created successfully'},
                status=status.HTTP_201_CREATED
            )
        except NotUniqueError:
            return Response(
                {'error': 'Employee ID or Email already exists'},
                status=status.HTTP_400_BAD_REQUEST
            )
        except Exception as e:
            return Response(
                {'error': str(e)},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )

    def retrieve(self, request, pk=None):
        """Get a single employee by ID"""
        try:
            employee = Employee.objects.get(id=pk)
            return Response({'data': employee.to_dict()})
        except Employee.DoesNotExist:
            return Response(
                {'error': 'Employee not found'},
                status=status.HTTP_404_NOT_FOUND
            )
        except Exception as e:
            return Response(
                {'error': str(e)},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )

    def update(self, request, pk=None):
        """Update an employee"""
        try:
            employee = Employee.objects.get(id=pk)
            serializer = self.get_serializer(employee, data=request.data, partial=True)
            serializer.is_valid(raise_exception=True)
            employee = serializer.save()
            return Response(
                {'data': employee.to_dict(), 'message': 'Employee updated successfully'}
            )
        except Employee.DoesNotExist:
            return Response(
                {'error': 'Employee not found'},
                status=status.HTTP_404_NOT_FOUND
            )
        except NotUniqueError:
            return Response(
                {'error': 'Email or Employee ID already in use'},
                status=status.HTTP_400_BAD_REQUEST
            )
        except Exception as e:
            return Response(
                {'error': str(e)},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )

    def destroy(self, request, pk=None):
        """Delete an employee"""
        try:
            employee = Employee.objects.get(id=pk)
            employee.delete()
            # Also delete associated attendance records
            Attendance.objects(employee_id=employee.employee_id).delete()
            return Response({'message': 'Employee deleted successfully'})
        except Employee.DoesNotExist:
            return Response(
                {'error': 'Employee not found'},
                status=status.HTTP_404_NOT_FOUND
            )
        except Exception as e:
            return Response(
                {'error': str(e)},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )


class AttendanceViewSet(viewsets.ModelViewSet):
    """ViewSet for Attendance operations"""
    serializer_class = AttendanceSerializer

    def get_queryset(self):
        """Return all attendance records"""
        try:
            return list(Attendance.objects.all())
        except Exception as e:
            return []

    def list(self, request, *args, **kwargs):
        """Get all attendance records"""
        try:
            attendance_records = Attendance.objects.all().order_by('-date')
            data = [rec.to_dict() for rec in attendance_records]
            return Response({'data': data, 'message': 'Attendance records retrieved successfully'})
        except Exception as e:
            return Response(
                {'error': str(e)},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )

    def create(self, request, *args, **kwargs):
        """Mark attendance (create or update)"""
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        try:
            attendance = serializer.save()
            return Response(
                {'data': attendance.to_dict(), 'message': 'Attendance marked successfully'},
                status=status.HTTP_201_CREATED
            )
        except Exception as e:
            return Response(
                {'error': str(e)},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )

    def retrieve(self, request, pk=None):
        """Get a single attendance record"""
        try:
            attendance = Attendance.objects.get(id=pk)
            return Response({'data': attendance.to_dict()})
        except Attendance.DoesNotExist:
            return Response(
                {'error': 'Attendance record not found'},
                status=status.HTTP_404_NOT_FOUND
            )
        except Exception as e:
            return Response(
                {'error': str(e)},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )

    def update(self, request, pk=None):
        """Update an attendance record"""
        try:
            attendance = Attendance.objects.get(id=pk)
            serializer = self.get_serializer(attendance, data=request.data, partial=True)
            serializer.is_valid(raise_exception=True)
            attendance = serializer.save()
            return Response(
                {'data': attendance.to_dict(), 'message': 'Attendance updated successfully'}
            )
        except Attendance.DoesNotExist:
            return Response(
                {'error': 'Attendance record not found'},
                status=status.HTTP_404_NOT_FOUND
            )
        except Exception as e:
            return Response(
                {'error': str(e)},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )

    def destroy(self, request, pk=None):
        """Delete an attendance record"""
        try:
            attendance = Attendance.objects.get(id=pk)
            attendance.delete()
            return Response({'message': 'Attendance record deleted successfully'})
        except Attendance.DoesNotExist:
            return Response(
                {'error': 'Attendance record not found'},
                status=status.HTTP_404_NOT_FOUND
            )
        except Exception as e:
            return Response(
                {'error': str(e)},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )

    @action(detail=False, methods=['get'])
    def by_employee(self, request):
        """Get attendance records for a specific employee"""
        employee_id = request.query_params.get('employee_id')
        if not employee_id:
            return Response(
                {'error': 'employee_id query parameter is required'},
                status=status.HTTP_400_BAD_REQUEST
            )
        try:
            records = Attendance.objects(employee_id=employee_id).order_by('-date')
            data = [rec.to_dict() for rec in records]
            return Response({'data': data, 'message': 'Employee attendance retrieved successfully'})
        except Exception as e:
            return Response(
                {'error': str(e)},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )
