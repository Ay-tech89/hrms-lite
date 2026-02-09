from rest_framework import serializers
from .models import Employee, Attendance


class EmployeeSerializer(serializers.Serializer):
    """Serializer for Employee model"""
    id = serializers.CharField(read_only=True)
    employee_id = serializers.CharField(max_length=50, required=True)
    name = serializers.CharField(max_length=255, required=True)
    email = serializers.EmailField(required=True)
    phone = serializers.CharField(max_length=20, required=True)
    department = serializers.CharField(max_length=100, required=True)
    position = serializers.CharField(max_length=100, required=True)
    salary = serializers.IntegerField(required=True, min_value=0)
    hire_date = serializers.DateTimeField(required=True)
    created_at = serializers.DateTimeField(read_only=True)
    updated_at = serializers.DateTimeField(read_only=True)

    def create(self, validated_data):
        """Create a new employee"""
        try:
            employee = Employee(**validated_data)
            employee.save()
            return employee
        except Exception as e:
            raise serializers.ValidationError(f"Error creating employee: {str(e)}")

    def update(self, instance, validated_data):
        """Update an existing employee"""
        from datetime import datetime
        instance.name = validated_data.get('name', instance.name)
        instance.email = validated_data.get('email', instance.email)
        instance.phone = validated_data.get('phone', instance.phone)
        instance.department = validated_data.get('department', instance.department)
        instance.position = validated_data.get('position', instance.position)
        instance.salary = validated_data.get('salary', instance.salary)
        instance.hire_date = validated_data.get('hire_date', instance.hire_date)
        instance.updated_at = datetime.utcnow()
        instance.save()
        return instance


class AttendanceSerializer(serializers.Serializer):
    """Serializer for Attendance model"""
    id = serializers.CharField(read_only=True)
    employee_id = serializers.CharField(max_length=50, required=True)
    employee_name = serializers.CharField(max_length=255, required=True)
    date = serializers.DateTimeField(required=True)
    status = serializers.ChoiceField(choices=['present', 'absent', 'leave'], required=True)
    notes = serializers.CharField(required=False, allow_blank=True)
    created_at = serializers.DateTimeField(read_only=True)
    updated_at = serializers.DateTimeField(read_only=True)

    def create(self, validated_data):
        """Create or update attendance record"""
        try:
            # Ensure one record per employee per date
            attendance = Attendance.objects(
                employee_id=validated_data['employee_id'],
                date__gte=validated_data['date'].replace(hour=0, minute=0, second=0),
                date__lt=validated_data['date'].replace(hour=23, minute=59, second=59)
            ).first()
            
            if attendance:
                # Update existing
                attendance.status = validated_data.get('status', attendance.status)
                attendance.notes = validated_data.get('notes', attendance.notes)
                from datetime import datetime
                attendance.updated_at = datetime.utcnow()
                attendance.save()
                return attendance
            else:
                # Create new
                attendance = Attendance(**validated_data)
                attendance.save()
                return attendance
        except Exception as e:
            raise serializers.ValidationError(f"Error marking attendance: {str(e)}")

    def update(self, instance, validated_data):
        """Update an existing attendance record"""
        from datetime import datetime
        instance.status = validated_data.get('status', instance.status)
        instance.notes = validated_data.get('notes', instance.notes)
        instance.updated_at = datetime.utcnow()
        instance.save()
        return instance
