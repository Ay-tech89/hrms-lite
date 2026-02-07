# 📘 API Reference - HRMS Lite

## Base URL

- **Development:** `http://localhost:5000/api`
- **Production:** `https://your-backend-domain.com/api`

## Response Format

All API responses follow this structure:

### Success Response (2xx)
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { /* response data */ }
}
```

### Error Response (4xx, 5xx)
```json
{
  "success": false,
  "message": "Error description",
  "errors": [ /* validation errors if any */ ]
}
```

## Status Codes

- **200 OK** - Request successful
- **201 Created** - Resource created successfully
- **400 Bad Request** - Invalid request or validation error
- **404 Not Found** - Resource not found
- **409 Conflict** - Duplicate record (unique constraint violated)
- **500 Internal Server Error** - Server error

---

## EMPLOYEE ENDPOINTS

### 1. Add Employee

**Endpoint:** `POST /api/employees`

**Request:**
```json
{
  "employeeId": "EMP001",
  "fullName": "John Doe",
  "email": "john@example.com",
  "department": "Engineering"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "message": "Employee added successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "employeeId": "EMP001",
    "fullName": "John Doe",
    "email": "john@example.com",
    "department": "Engineering",
    "status": "active",
    "createdAt": "2024-02-07T10:30:00Z",
    "updatedAt": "2024-02-07T10:30:00Z"
  }
}
```

**Error Examples:**

Missing required fields:
```json
{
  "success": false,
  "message": "All fields are required"
}
```

Duplicate Employee ID:
```json
{
  "success": false,
  "message": "Employee ID already exists"
}
```

Duplicate Email:
```json
{
  "success": false,
  "message": "Email already exists"
}
```

---

### 2. Get All Employees

**Endpoint:** `GET /api/employees`

**Query Parameters:** None

**Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "employeeId": "EMP001",
      "fullName": "John Doe",
      "email": "john@example.com",
      "department": "Engineering",
      "status": "active",
      "createdAt": "2024-02-07T10:30:00Z",
      "updatedAt": "2024-02-07T10:30:00Z"
    },
    {
      "_id": "507f1f77bcf86cd799439012",
      "employeeId": "EMP002",
      "fullName": "Jane Smith",
      "email": "jane@example.com",
      "department": "HR",
      "status": "active",
      "createdAt": "2024-02-06T15:20:00Z",
      "updatedAt": "2024-02-06T15:20:00Z"
    }
  ],
  "total": 2
}
```

---

### 3. Get Employee by ID

**Endpoint:** `GET /api/employees/:id`

**Path Parameters:**
- `id` (string) - Employee MongoDB ID

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "employeeId": "EMP001",
    "fullName": "John Doe",
    "email": "john@example.com",
    "department": "Engineering",
    "status": "active",
    "createdAt": "2024-02-07T10:30:00Z",
    "updatedAt": "2024-02-07T10:30:00Z"
  }
}
```

**Error (404 Not Found):**
```json
{
  "success": false,
  "message": "Employee not found"
}
```

---

### 4. Update Employee

**Endpoint:** `PUT /api/employees/:id`

**Path Parameters:**
- `id` (string) - Employee MongoDB ID

**Request (all fields optional):**
```json
{
  "fullName": "John Updated",
  "email": "john.updated@example.com",
  "department": "Marketing"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Employee updated successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "employeeId": "EMP001",
    "fullName": "John Updated",
    "email": "john.updated@example.com",
    "department": "Marketing",
    "status": "active",
    "createdAt": "2024-02-07T10:30:00Z",
    "updatedAt": "2024-02-07T14:45:00Z"
  }
}
```

---

### 5. Delete Employee

**Endpoint:** `DELETE /api/employees/:id`

**Path Parameters:**
- `id` (string) - Employee MongoDB ID

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Employee deleted successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "employeeId": "EMP001",
    "fullName": "John Doe",
    "email": "john@example.com",
    "department": "Engineering",
    "status": "active",
    "createdAt": "2024-02-07T10:30:00Z",
    "updatedAt": "2024-02-07T10:30:00Z"
  }
}
```

---

## ATTENDANCE ENDPOINTS

### 1. Mark Attendance

**Endpoint:** `POST /api/attendance`

**Request:**
```json
{
  "employeeId": "507f1f77bcf86cd799439011",
  "date": "2024-02-07",
  "status": "Present",
  "remarks": "Regular day"
}
```

**Fields:**
- `employeeId` (ObjectId) - MongoDB ID of employee (required)
- `date` (string) - Date in YYYY-MM-DD format (required)
- `status` (string) - "Present" or "Absent" (required)
- `remarks` (string) - Optional notes (max 200 chars)

**Response (201 Created) - New Record:**
```json
{
  "success": true,
  "message": "Attendance marked successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439020",
    "employeeId": "507f1f77bcf86cd799439011",
    "date": "2024-02-07T00:00:00Z",
    "status": "Present",
    "remarks": "Regular day",
    "createdAt": "2024-02-07T11:00:00Z",
    "updatedAt": "2024-02-07T11:00:00Z"
  }
}
```

**Response (200 OK) - Update Existing:**
```json
{
  "success": true,
  "message": "Attendance updated successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439020",
    "employeeId": "507f1f77bcf86cd799439011",
    "date": "2024-02-07T00:00:00Z",
    "status": "Absent",
    "remarks": "Updated to absent",
    "createdAt": "2024-02-07T11:00:00Z",
    "updatedAt": "2024-02-07T11:30:00Z"
  }
}
```

**Errors:**

Employee not found:
```json
{
  "success": false,
  "message": "Employee not found"
}
```

Invalid status:
```json
{
  "success": false,
  "message": "Status must be either Present or Absent"
}
```

---

### 2. Get All Attendance

**Endpoint:** `GET /api/attendance`

**Query Parameters (all optional):**
- `date` - Specific date (YYYY-MM-DD)
- `employeeId` - Filter by employee MongoDB ID

**Examples:**
```
GET /api/attendance
GET /api/attendance?date=2024-02-07
GET /api/attendance?employeeId=507f1f77bcf86cd799439011
GET /api/attendance?date=2024-02-07&employeeId=507f1f77bcf86cd799439011
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439020",
      "employeeId": "507f1f77bcf86cd799439011",
      "date": "2024-02-07T00:00:00Z",
      "status": "Present",
      "remarks": "Regular day",
      "createdAt": "2024-02-07T11:00:00Z",
      "updatedAt": "2024-02-07T11:00:00Z"
    }
  ],
  "total": 1
}
```

---

### 3. Get Employee Attendance History

**Endpoint:** `GET /api/attendance/employee/:employeeId`

**Path Parameters:**
- `employeeId` (ObjectId) - Employee MongoDB ID

**Query Parameters (all optional):**
- `startDate` - Start date (YYYY-MM-DD)
- `endDate` - End date (YYYY-MM-DD)

**Examples:**
```
GET /api/attendance/employee/507f1f77bcf86cd799439011
GET /api/attendance/employee/507f1f77bcf86cd799439011?startDate=2024-02-01&endDate=2024-02-07
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439020",
      "employeeId": "507f1f77bcf86cd799439011",
      "date": "2024-02-07T00:00:00Z",
      "status": "Present",
      "remarks": "Regular day",
      "createdAt": "2024-02-07T11:00:00Z",
      "updatedAt": "2024-02-07T11:00:00Z"
    },
    {
      "_id": "507f1f77bcf86cd799439021",
      "employeeId": "507f1f77bcf86cd799439011",
      "date": "2024-02-06T00:00:00Z",
      "status": "Present",
      "remarks": null,
      "createdAt": "2024-02-06T09:30:00Z",
      "updatedAt": "2024-02-06T09:30:00Z"
    }
  ],
  "total": 2
}
```

---

### 4. Delete Attendance Record

**Endpoint:** `DELETE /api/attendance/:id`

**Path Parameters:**
- `id` (string) - Attendance MongoDB ID

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Attendance record deleted successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439020",
    "employeeId": "507f1f77bcf86cd799439011",
    "date": "2024-02-07T00:00:00Z",
    "status": "Present",
    "remarks": "Regular day",
    "createdAt": "2024-02-07T11:00:00Z",
    "updatedAt": "2024-02-07T11:00:00Z"
  }
}
```

---

## HEALTH CHECK

### Check Server Status

**Endpoint:** `GET /api/health`

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Server is running"
}
```

---

## cURL Examples

### Add Employee
```bash
curl -X POST http://localhost:5000/api/employees \
  -H "Content-Type: application/json" \
  -d '{
    "employeeId": "EMP001",
    "fullName": "John Doe",
    "email": "john@example.com",
    "department": "Engineering"
  }'
```

### Get All Employees
```bash
curl http://localhost:5000/api/employees
```

### Mark Attendance
```bash
curl -X POST http://localhost:5000/api/attendance \
  -H "Content-Type: application/json" \
  -d '{
    "employeeId": "507f1f77bcf86cd799439011",
    "date": "2024-02-07",
    "status": "Present",
    "remarks": "Regular day"
  }'
```

### Get Attendance for Specific Date
```bash
curl "http://localhost:5000/api/attendance?date=2024-02-07"
```

### Delete Employee
```bash
curl -X DELETE http://localhost:5000/api/employees/507f1f77bcf86cd799439011
```

---

## JavaScript (Fetch API) Examples

### Add Employee
```javascript
const response = await fetch('http://localhost:5000/api/employees', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    employeeId: 'EMP001',
    fullName: 'John Doe',
    email: 'john@example.com',
    department: 'Engineering'
  })
});

const data = await response.json();
console.log(data);
```

### Get All Employees
```javascript
const response = await fetch('http://localhost:5000/api/employees');
const data = await response.json();
console.log(data);
```

---

## Rate Limiting & Best Practices

- No rate limiting implemented (add for production)
- Keep pagination in mind for large datasets
- Cache GET requests where appropriate
- Validate data on client side before sending
- Handle errors gracefully in frontend

---

## Common HTTP Status Codes

| Code | Meaning | When |
|------|---------|------|
| 200 | OK | Request successful |
| 201 | Created | Resource created (POST) |
| 400 | Bad Request | Invalid input data |
| 404 | Not Found | Resource doesn't exist |
| 409 | Conflict | Duplicate unique field |
| 500 | Server Error | Unexpected error |

---

For more details, check the main [README.md](./README.md)
