from mongoengine import Document, StringField, EmailField, DateTimeField, IntField, ListField, EmbeddedDocument
from datetime import datetime

class Employee(Document):
    """Employee document for MongoDB"""
    employee_id = StringField(required=True, unique=True)
    name = StringField(required=True)
    email = EmailField(required=True, unique=True)
    phone = StringField(required=True)
    department = StringField(required=True)
    position = StringField(required=True)
    salary = IntField(required=True)
    hire_date = DateTimeField(required=True)
    created_at = DateTimeField(default=datetime.utcnow)
    updated_at = DateTimeField(default=datetime.utcnow)

    meta = {
        'collection': 'employees',
        'indexes': ['employee_id', 'email']
    }

    def to_dict(self):
        return {
            'id': str(self.id),
            'employee_id': self.employee_id,
            'name': self.name,
            'email': self.email,
            'phone': self.phone,
            'department': self.department,
            'position': self.position,
            'salary': self.salary,
            'hire_date': self.hire_date.isoformat() if self.hire_date else None,
            'created_at': self.created_at.isoformat() if self.created_at else None,
            'updated_at': self.updated_at.isoformat() if self.updated_at else None,
        }


class Attendance(Document):
    """Attendance document for MongoDB"""
    employee_id = StringField(required=True)
    employee_name = StringField(required=True)
    date = DateTimeField(required=True)
    status = StringField(choices=['present', 'absent', 'leave'], required=True)
    notes = StringField(default='')
    created_at = DateTimeField(default=datetime.utcnow)
    updated_at = DateTimeField(default=datetime.utcnow)

    meta = {
        'collection': 'attendance',
        'indexes': [
            ('employee_id', 'date'),  # Ensure one record per employee per date
        ]
    }

    def to_dict(self):
        return {
            'id': str(self.id),
            'employee_id': self.employee_id,
            'employee_name': self.employee_name,
            'date': self.date.isoformat() if self.date else None,
            'status': self.status,
            'notes': self.notes,
            'created_at': self.created_at.isoformat() if self.created_at else None,
            'updated_at': self.updated_at.isoformat() if self.updated_at else None,
        }
