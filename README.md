# 🏢 HRMS Lite - Human Resource Management System

A lightweight, production-ready internal HR system for managing employees and tracking daily attendance. Built with modern technologies for simplicity and reliability.

## 📸 Features

- ✅ **Employee Management**
  - Add new employees with ID, name, email, and department
  - View all employees in a table format
  - Delete employees
  - Unique validation for Employee ID and Email

- ✅ **Attendance Management**
  - Mark attendance (Present/Absent) for employees
  - One record per employee per date
  - Track attendance history
  - Add optional remarks

- ✅ **Production-Ready**
  - RESTful API with proper HTTP status codes
  - Server-side validation
  - Centralized error handling
  - CORS enabled
  - Environment variable configuration
  - Deployable on Render, Railway, Vercel, Netlify

## 🔧 Tech Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM

### Frontend
- **React 18** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Utility-first CSS framework
- **Fetch API** - HTTP client

### Environment & Tools
- **dotenv** - Environment variable management
- **CORS** - Cross-origin resource sharing
- **Nodemon** - Development server auto-reload

## 📂 Project Structure

```
HRMS/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js          # MongoDB connection
│   │   ├── models/
│   │   │   ├── Employee.js          # Employee schema
│   │   │   └── Attendance.js        # Attendance schema
│   │   ├── controllers/
│   │   │   ├── employeeController.js
│   │   │   └── attendanceController.js
│   │   ├── routes/
│   │   │   ├── employeeRoutes.js
│   │   │   └── attendanceRoutes.js
│   │   ├── middleware/
│   │   │   └── errorHandler.js
│   │   ├── utils/
│   │   │   └── validators.js
│   │   └── server.js                # Express app entry point
│   ├── package.json
│   ├── .env.sample
│   └── .gitignore
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.jsx
│   │   │   ├── Navigation.jsx
│   │   │   ├── AddEmployeeForm.jsx
│   │   │   ├── EmployeeList.jsx
│   │   │   ├── AttendanceForm.jsx
│   │   │   ├── AttendanceList.jsx
│   │   │   └── Alert.jsx
│   │   ├── pages/
│   │   │   ├── EmployeesPage.jsx
│   │   │   └── AttendancePage.jsx
│   │   ├── services/
│   │   │   └── api.js               # API service layer
│   │   ├── styles/
│   │   │   └── index.css
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── .env.sample
│   └── .gitignore
│
└── README.md (this file)
```

## 🗄️ Database Schema

### Employee Collection
```javascript
{
  _id: ObjectId,
  employeeId: String (unique),      // e.g., "EMP001"
  fullName: String,                  // e.g., "John Doe"
  email: String (unique),            // e.g., "john@example.com"
  department: String,                // e.g., "Engineering"
  status: String,                    // "active" or "inactive", default: "active"
  createdAt: Timestamp,
  updatedAt: Timestamp
}
```

### Attendance Collection
```javascript
{
  _id: ObjectId,
  employeeId: ObjectId (ref: Employee),
  date: Date,                        // Stored at 00:00:00 UTC
  status: String,                    // "Present" or "Absent"
  remarks: String (optional),        // e.g., "Half day"
  createdAt: Timestamp,
  updatedAt: Timestamp
  
  // Unique index on (employeeId, date) - enforces one record per employee per date
}
```

## 🚀 Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create `.env` file (copy from `.env.sample`):**
   ```bash
   cp .env.sample .env
   ```

4. **Update `.env` with your configuration:**
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/hrms_lite
   NODE_ENV=development
   FRONTEND_URL=http://localhost:5173
   ```

   For MongoDB Atlas (cloud):
   ```env
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/hrms_lite?retryWrites=true&w=majority
   ```

5. **Start the server:**
   ```bash
   # Development (with auto-reload)
   npm run dev

   # Production
   npm start
   ```

   Server will run on `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create `.env.local` file:**
   ```bash
   cp .env.sample .env.local
   ```

4. **Start development server:**
   ```bash
   npm run dev
   ```

   Frontend will run on `http://localhost:5173`

5. **Build for production:**
   ```bash
   npm run build
   ```

## 📡 API Documentation

### Base URL
- Development: `http://localhost:5000/api`
- Production: `https://your-backend-url/api`

### Health Check
```
GET /api/health
Response: { success: true, message: "Server is running" }
```

### Employee Endpoints

#### Add Employee
```
POST /api/employees
Content-Type: application/json

Request Body:
{
  "employeeId": "EMP001",
  "fullName": "John Doe",
  "email": "john@example.com",
  "department": "Engineering"
}

Response (201 Created):
{
  "success": true,
  "message": "Employee added successfully",
  "data": {
    "_id": "...",
    "employeeId": "EMP001",
    "fullName": "John Doe",
    "email": "john@example.com",
    "department": "Engineering",
    "status": "active",
    "createdAt": "2024-02-07T...",
    "updatedAt": "2024-02-07T..."
  }
}
```

#### Get All Employees
```
GET /api/employees

Response (200 OK):
{
  "success": true,
  "data": [
    { employee objects... }
  ],
  "total": 5
}
```

#### Get Employee by ID
```
GET /api/employees/:id

Response (200 OK):
{
  "success": true,
  "data": { employee object... }
}
```

#### Update Employee
```
PUT /api/employees/:id
Content-Type: application/json

Request Body:
{
  "fullName": "Jane Doe",
  "email": "jane@example.com",
  "department": "HR"
}

Response (200 OK):
{
  "success": true,
  "message": "Employee updated successfully",
  "data": { updated employee object... }
}
```

#### Delete Employee
```
DELETE /api/employees/:id

Response (200 OK):
{
  "success": true,
  "message": "Employee deleted successfully",
  "data": { deleted employee object... }
}
```

### Attendance Endpoints

#### Mark Attendance
```
POST /api/attendance
Content-Type: application/json

Request Body:
{
  "employeeId": "507f1f77bcf86cd799439011",  // MongoDB ID
  "date": "2024-02-07",
  "status": "Present",
  "remarks": "Regular day"  // Optional
}

Response (201 Created):
{
  "success": true,
  "message": "Attendance marked successfully",
  "data": {
    "_id": "...",
    "employeeId": "...",
    "date": "2024-02-07T00:00:00Z",
    "status": "Present",
    "remarks": "Regular day",
    "createdAt": "...",
    "updatedAt": "..."
  }
}
```

#### Get All Attendance
```
GET /api/attendance?date=2024-02-07&employeeId=507f1f77bcf86cd799439011

Query Parameters (optional):
- date: Specific date (YYYY-MM-DD)
- employeeId: Filter by employee

Response (200 OK):
{
  "success": true,
  "data": [ attendance objects... ],
  "total": 10
}
```

#### Get Employee Attendance History
```
GET /api/attendance/employee/:employeeId?startDate=2024-02-01&endDate=2024-02-07

Query Parameters (optional):
- startDate: Start date (YYYY-MM-DD)
- endDate: End date (YYYY-MM-DD)

Response (200 OK):
{
  "success": true,
  "data": [ attendance objects... ],
  "total": 7
}
```

#### Delete Attendance Record
```
DELETE /api/attendance/:id

Response (200 OK):
{
  "success": true,
  "message": "Attendance record deleted successfully",
  "data": { deleted attendance object... }
}
```

### Error Responses

#### 400 Bad Request
```json
{
  "success": false,
  "message": "All fields are required",
  "errors": ["Field validation errors..."]
}
```

#### 409 Conflict (Duplicate)
```json
{
  "success": false,
  "message": "Employee ID already exists"
}
```

#### 404 Not Found
```json
{
  "success": false,
  "message": "Employee not found"
}
```

#### 500 Internal Server Error
```json
{
  "success": false,
  "message": "Internal server error"
}
```

## 🌐 Deployment Guide

### Backend Deployment (Render)

1. **Create Render Account and Connect Repository**
   - Go to [render.com](https://render.com)
   - Sign up and connect your GitHub/GitLab repository

2. **Create New Web Service**
   - Click "New+" → "Web Service"
   - Select your repository
   - Set build command: `npm install`
   - Set start command: `npm start`

3. **Configure Environment Variables**
   - Go to "Environment" tab
   - Add the following:
     ```
     MONGODB_URI = mongodb+srv://user:password@cluster.mongodb.net/hrms_lite
     NODE_ENV = production
     FRONTEND_URL = https://your-frontend-url.vercel.app
     PORT = 5000
     ```

4. **Deploy**
   - Click "Deploy Web Service"
   - Your backend URL: `https://yourapp.onrender.com`

### Frontend Deployment (Vercel)

1. **Create Vercel Account**
   - Go to [vercel.com](https://vercel.com)
   - Sign up and connect your GitHub repository

2. **Import Project**
   - Click "Add New" → "Project"
   - Select your repository
   - Set root directory to `frontend`

3. **Configure Environment Variables**
   - Under "Environment Variables" add:
     ```
     VITE_API_BASE_URL = https://yourapp.onrender.com/api
     ```

4. **Deploy**
   - Vercel will auto-deploy on every push
   - Your frontend URL: `https://your-app.vercel.app`

### Alternative: Deploy Frontend on Netlify

1. **Create Netlify Account**
   - Go to [netlify.com](https://netlify.com)
   - Sign up and connect repository

2. **New Site from Git**
   - Click "Add new site" → "Import an existing project"
   - Select repository
   - Set base directory: `frontend`
   - Build command: `npm run build`
   - Publish directory: `dist`

3. **Add Environment Variables**
   - Go to "Site settings" → "Build & deploy" → "Environment"
   - Add `VITE_API_BASE_URL`

### Using MongoDB Atlas (Cloud)

1. **Create Account at [mongodb.com/cloud/atlas](https://mongodb.com/cloud/atlas)**

2. **Create Cluster**
   - Click "Create" cluster
   - Choose free tier
   - Select region

3. **Get Connection String**
   - Click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy connection string
   - Replace `<password>` and `<username>`

4. **Add to Environment Variables**
   ```
   MONGODB_URI = mongodb+srv://user:password@cluster.mongodb.net/hrms_lite?retryWrites=true&w=majority
   ```

## 🧪 Testing the Application

### Test with cURL (Backend)

```bash
# Add employee
curl -X POST http://localhost:5000/api/employees \
  -H "Content-Type: application/json" \
  -d '{
    "employeeId": "EMP001",
    "fullName": "John Doe",
    "email": "john@example.com",
    "department": "Engineering"
  }'

# Get all employees
curl http://localhost:5000/api/employees

# Mark attendance
curl -X POST http://localhost:5000/api/attendance \
  -H "Content-Type: application/json" \
  -d '{
    "employeeId": "507f1f77bcf86cd799439011",
    "date": "2024-02-07",
    "status": "Present"
  }'
```

### Test Frontend UI
1. Open `http://localhost:5173`
2. Add employees via the form
3. View employees in the table
4. Mark attendance for employees
5. View attendance records

## ✅ Validation Rules

### Employee
- **Employee ID**: Required, unique, max 20 characters
- **Full Name**: Required, 2-100 characters
- **Email**: Required, unique, valid format
- **Department**: Required, 2-50 characters

### Attendance
- **Employee ID**: Required, must exist in database
- **Date**: Required, valid date format
- **Status**: Required, must be "Present" or "Absent"
- **Remarks**: Optional, max 200 characters
- **Uniqueness**: One record per employee per date

## 📋 Assumptions & Limitations

### Assumptions
1. Single admin user (no authentication implemented)
2. Monthly data volume is reasonable for MongoDB
3. Application runs within organizational firewall
4. Attendance marked at end of day or next day
5. No real-time notifications needed

### Limitations
1. **No Authentication/Authorization** - Implement JWT/OAuth for production
2. **No User Roles** - Only admin functionality available
3. **No Audit Trail** - No history of who changed what
4. **No Bulk Operations** - One record at a time
5. **No Data Export** - No CSV/Excel export feature
6. **No Notifications** - No email/SMS integration
7. **No Advanced Reporting** - Only basic views
8. **No Mobile App** - Web-only for now

### Future Enhancements
- User authentication and role-based access
- Advanced analytics and reporting
- Export to CSV/Excel/PDF
- Email notifications
- Mobile app (React Native)
- Dashboard with statistics
- Leave management
- Payroll integration
- Multi-company support

## 🛠️ Troubleshooting

### MongoDB Connection Issues
```
Error: connect ECONNREFUSED
Solution: Ensure MongoDB is running locally or use cloud MongoDB Atlas
```

### CORS Error
```
Error: Access to XMLHttpRequest blocked by CORS
Solution: Ensure FRONTEND_URL is correctly set in backend .env
```

### Port Already in Use
```
Error: listen EADDRINUSE: address already in use :::5000
Solution: Change PORT in .env or kill process: lsof -ti:5000 | xargs kill -9
```

### Module Not Found
```
Error: Cannot find module 'express'
Solution: Run npm install in the respective directory
```

## 📖 Resources

- [Express.js Documentation](https://expressjs.com/)
- [MongoDB Mongoose Documentation](https://mongoosejs.com/)
- [React Documentation](https://react.dev/)
- [Vite Documentation](https://vitejs.dev/)
- [Tailwind CSS Documentation](https://tailwindcss.com/)

## 📝 License

This project is open source and available under the MIT License.

## 📞 Support

For issues or questions:
1. Check the Troubleshooting section
2. Review API documentation
3. Check browser console for client-side errors
4. Check server logs for backend errors

---

**Ready to deploy?** Follow the deployment guide above and your HRMS Lite will be live in minutes!
