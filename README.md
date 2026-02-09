# HRMS Lite - Human Resource Management System

## Overview

HRMS Lite is a lightweight, full-stack web application designed for managing employee records and tracking daily attendance. This project demonstrates end-to-end full-stack development skills including frontend development, backend API design, database modeling, error handling, and deployment.

The application is built for simplicity and usability, focusing on essential HR operations with a clean, professional interface.

## Features

### ✅ Employee Management
- **Add employees** with Employee ID, Full Name, Email, Phone, Department, Position, Salary, and Hire Date
- **View all employees** in a responsive table format
- **Edit employee** information
- **Delete employees** from the system
- **Unique validation** for Employee ID and Email
- **Server-side validation** for all inputs

### ✅ Attendance Management
- **Mark attendance** for employees with Date and Status (Present/Absent/Leave)
- **One record per employee per date** (enforced by unique compound index)
- **View attendance records** with employee details
- **Edit attendance** status and notes
- **Delete attendance** records
- **Attendance history** per employee

### ✅ Professional UI
- Clean, intuitive layout with proper spacing
- Responsive design for all devices
- Meaningful UI states (loading, empty states, errors)
- Reusable, modular components
- Professional typography and consistent styling
- Smooth user experience

### ✅ Production-Ready
- RESTful API with proper HTTP status codes
- Comprehensive server-side validation
- Centralized error handling
- CORS enabled for cross-origin requests
- Environment variable configuration
- Proper database indexing

## Tech Stack

### Frontend
- **React 18** - UI library for building interactive interfaces
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework for styling
- **Fetch API** - Native HTTP client for API calls

### Backend
- **Python 3.9+** - Programming language
- **Django** - Web framework
- **Django REST Framework** - API development toolkit
- **MongoEngine** - MongoDB ODM (Object Document Mapper)
- **MongoDB** - NoSQL database for data persistence

### Database
- **MongoDB** - NoSQL database
- Unique indexes on Employee ID and Email
- Compound unique index on (employee_id, date) for attendance

### Deployment
- **Render** - Backend deployment platform
- **Vercel** - Frontend deployment platform
- **MongoDB Atlas** - Cloud MongoDB (optional)

## Project Structure

```
HRMS/
├── backend/                  ← Django Backend (Python)
│   ├── hrms_project/         ← Django project settings
│   │   ├── settings.py       ← Django configuration
│   │   ├── urls.py           ← API routes
│   │   └── wsgi.py           ← Application entry point
│   ├── hrms_app/             ← Main application
│   │   ├── models.py         ← Employee & Attendance models
│   │   ├── serializers.py    ← Data validation & serialization
│   │   ├── views.py          ← API endpoints (ViewSets)
│   │   ├── exception_handler.py ← Error handling
│   │   └── apps.py           ← App configuration
│   ├── manage.py             ← Django CLI tool
│   ├── requirements.txt       ← Python dependencies
│   ├── .env.sample           ← Environment variables template
│   ├── .env.local            ← Local settings (git-ignored)
│   └── README.md             ← Backend setup guide
│
├── frontend/                 ← React Frontend
│   ├── src/
│   │   ├── components/       ← Reusable UI components
│   │   ├── pages/            ← Full page views
│   │   ├── services/         ← API service layer
│   │   ├── styles/           ← CSS styling
│   │   ├── App.jsx           ← Main React app
│   │   └── main.jsx          ← Entry point
│   ├── public/               ← Static assets
│   ├── index.html            ← HTML template
│   ├── package.json          ← JavaScript dependencies
│   ├── vite.config.js        ← Vite configuration
│   ├── tailwind.config.js    ← Tailwind CSS config
│   ├── .env.sample           ← Environment variables template
│   ├── .env.local            ← Local settings (git-ignored)
│   └── README.md             ← Frontend setup guide
│
├── .venv/                    ← Python virtual environment
├── .git/                     ← Git version control
└── README.md                 ← This file
```

## Quick Start (5 Minutes)

### Prerequisites
- Python 3.9+ installed
- Node.js 16+ installed
- MongoDB installed locally or MongoDB Atlas account
- Git installed

### Step 1: Start MongoDB

**Windows:**
```powershell
mongod --dbpath C:\data\db
```

**Mac/Linux:**
```bash
mongod --dbpath /data/db
```

### Step 2: Start Backend (Terminal 1)

```powershell
cd backend

# Activate Python virtual environment
.\.venv\Scripts\Activate.ps1

# Install Python dependencies
pip install -r requirements.txt

# Copy environment file
copy .env.sample .env.local

# Start Django server
python manage.py runserver 0.0.0.0:8000
```

**Backend will be available at:** `http://localhost:8000/api/`

**Health check:** `http://localhost:8000/api/health/`

### Step 3: Start Frontend (Terminal 2)

```powershell
cd frontend

# Install JavaScript dependencies
npm install

# Copy environment file
copy .env.sample .env.local

# Start development server
npm run dev
```

**Frontend will be available at:** `http://localhost:5173`

### Step 4: Access the Application

Open your browser and go to: **`http://localhost:5173`**

Now you can:
- ✅ Add employees
- ✅ Mark attendance
- ✅ View and manage records

## API Endpoints

All endpoints are under `/api/` prefix.

### Health Check
```
GET /api/health/
Response: { "status": "ok" }
```

### Employee Endpoints

| Action | Endpoint | Method | Status Code |
|--------|----------|--------|-------------|
| List all | `/api/employees/` | GET | 200 |
| Create | `/api/employees/` | POST | 201 |
| Retrieve | `/api/employees/{id}/` | GET | 200 |
| Update | `/api/employees/{id}/` | PUT | 200 |
| Delete | `/api/employees/{id}/` | DELETE | 204 |

#### Example: Create Employee
```bash
curl -X POST http://localhost:8000/api/employees/ \
  -H "Content-Type: application/json" \
  -d '{
    "employee_id": "EMP001",
    "name": "John Doe",
    "email": "john@company.com",
    "phone": "555-1234",
    "department": "Engineering",
    "position": "Senior Developer",
    "salary": 80000,
    "hire_date": "2023-01-15T00:00:00Z"
  }'
```

### Attendance Endpoints

| Action | Endpoint | Method | Status Code |
|--------|----------|--------|-------------|
| List all | `/api/attendance/` | GET | 200 |
| Mark | `/api/attendance/` | POST | 201 |
| Retrieve | `/api/attendance/{id}/` | GET | 200 |
| Update | `/api/attendance/{id}/` | PUT | 200 |
| Delete | `/api/attendance/{id}/` | DELETE | 204 |
| Get by employee | `/api/attendance/by_employee/?employee_id={id}` | GET | 200 |

#### Example: Mark Attendance
```bash
curl -X POST http://localhost:8000/api/attendance/ \
  -H "Content-Type: application/json" \
  -d '{
    "employee_id": "EMP001",
    "employee_name": "John Doe",
    "date": "2024-02-07T00:00:00Z",
    "status": "present",
    "notes": ""
  }'
```

## Database Schema

### Employee Collection
```javascript
{
  _id: ObjectId,
  employee_id: String (unique),
  name: String,
  email: String (unique),
  phone: String,
  department: String,
  position: String,
  salary: Integer,
  hire_date: DateTime,
  created_at: DateTime,
  updated_at: DateTime
}
```

### Attendance Collection
```javascript
{
  _id: ObjectId,
  employee_id: String,
  employee_name: String,
  date: DateTime,
  status: String (present/absent/leave),
  notes: String,
  created_at: DateTime,
  updated_at: DateTime
  
  // Unique compound index on (employee_id, date)
}
```

## Validation Rules

### Employee
- **Employee ID**: Required, unique, max 50 characters
- **Name**: Required, max 255 characters
- **Email**: Required, unique, valid email format
- **Phone**: Required, max 20 characters
- **Department**: Required, max 100 characters
- **Position**: Required, max 100 characters
- **Salary**: Required, positive integer
- **Hire Date**: Required, valid date format

### Attendance
- **Employee ID**: Required, must exist
- **Employee Name**: Required
- **Date**: Required, valid date format
- **Status**: Required, one of (present, absent, leave)
- **Notes**: Optional, max 255 characters
- **Uniqueness**: One record per employee per date

## Error Handling

All errors return meaningful messages with appropriate HTTP status codes:

### Success Response
```json
{
  "data": { /* object or array */ },
  "message": "Operation successful"
}
```

### Error Response
```json
{
  "error": "Error message describing what went wrong"
}
```

### HTTP Status Codes
- `200` - OK (successful GET/PUT)
- `201` - Created (successful POST)
- `204` - No Content (successful DELETE)
- `400` - Bad Request (validation error)
- `404` - Not Found (resource doesn't exist)
- `409` - Conflict (duplicate entry)
- `500` - Server Error

## Deployment

> **📖 For detailed deployment instructions, see [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md)**

This section provides a quick overview. Refer to the complete guide for step-by-step instructions with screenshots and troubleshooting tips.

### Frontend Deployment (Render or Vercel)

1. **Connect Repository**
   - Push code to GitHub
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository

2. **Configure**
   - Set root directory to `frontend`
   - Add environment variable:
     ```
     VITE_API_BASE_URL = https://your-backend-url.onrender.com/api
     ```

3. **Deploy**
   - Vercel auto-deploys on every push
   - Your live URL: `https://your-app.vercel.app`

### Backend Deployment (Render)

1. **Connect Repository**
   - Push code to GitHub
   - Go to [render.com](https://render.com)
   - Create new Web Service
   - Select your GitHub repository

2. **Configure**
   - **Build Command:** `pip install -r backend/requirements.txt`
   - **Start Command:** `cd backend && gunicorn hrms_project.wsgi:application`
   - **Environment Variables:**
     ```
     DJANGO_SECRET_KEY = <generate-random-key>
     DEBUG = False
     MONGODB_URI = mongodb+srv://user:password@cluster.mongodb.net/hrms_lite
     ALLOWED_HOSTS = your-app.onrender.com
     CORS_ALLOWED_ORIGINS = https://your-app.vercel.app
     ```

3. **Deploy**
   - Render auto-deploys on every push
   - Your live URL: `https://your-app.onrender.com`

### Database (MongoDB Atlas)

1. **Create Account** - Go to [mongodb.com/cloud/atlas](https://mongodb.com/cloud/atlas)

2. **Create Cluster**
   - Choose free tier
   - Select region closest to you

3. **Get Connection String**
   - Click "Connect" → "Connect your application"
   - Copy connection string
   - Replace `<username>`, `<password>`, and database name

4. **Update Environment**
   ```
   MONGODB_URI = mongodb+srv://user:password@cluster.mongodb.net/hrms_lite
   ```

## Local Development

### Install Dependencies

**Backend:**
```powershell
cd backend
pip install -r requirements.txt
```

**Frontend:**
```powershell
cd frontend
npm install
```

### Environment Setup

**Backend (.env.local):**
```env
DJANGO_SECRET_KEY=your-secret-key-here
DEBUG=True
MONGODB_URI=mongodb://localhost:27017/hrms_lite
ALLOWED_HOSTS=localhost,127.0.0.1
CORS_ALLOWED_ORIGINS=http://localhost:5173,http://localhost:3000
```

**Frontend (.env.local):**
```env
VITE_API_BASE_URL=http://localhost:8000/api
```

### Run Locally

**Backend:**
```powershell
cd backend
python manage.py runserver
```

**Frontend:**
```powershell
cd frontend
npm run dev
```

## Troubleshooting

### MongoDB Connection Error
```
Error: connect ECONNREFUSED
```
**Solution:** Ensure MongoDB is running on port 27017
```powershell
mongod --dbpath C:\data\db
```

### CORS Error
```
Error: Access to XMLHttpRequest blocked by CORS
```
**Solution:** Ensure `CORS_ALLOWED_ORIGINS` in `.env.local` matches your frontend URL

### Port Already in Use
```
Error: Address already in use
```
**Solution:** 
- Backend: Change port in command: `python manage.py runserver 0.0.0.0:8001`
- Frontend: The frontend will auto-select another port

### Module Not Found
```
Error: No module named 'django'
```
**Solution:** Install dependencies: `pip install -r requirements.txt`

## Assumptions & Limitations

### Assumptions
1. Single admin user (no authentication required as per requirements)
2. Basic HR operations only (no payroll, leaves, etc.)
3. One employee per record (not supporting multiple positions)
4. Attendance marked at end of day or next day
5. No real-time notifications

### Limitations
1. **No User Authentication** - Single admin user only
2. **No Role-Based Access Control** - Not required for HRMS Lite
3. **No Audit Trail** - No history of who changed what
4. **No Bulk Operations** - One record at a time
5. **No Data Export** - No CSV/Excel export feature
6. **No File Uploads** - No employee photos or documents
7. **No Email Notifications** - No automated emails
8. **Local Development Only** - MongoDB Atlas setup required for production

## Future Enhancements (Bonus Features)

- [ ] Filter attendance records by date range
- [ ] Display total present/absent days per employee
- [ ] Dashboard summary with statistics
- [ ] User authentication and authorization
- [ ] Email notifications
- [ ] Advanced reporting and analytics
- [ ] Photo uploads for employees
- [ ] Leave management
- [ ] Payroll integration

## Submission

### Required Links
- **Live Application URL:** [Add your Vercel URL]
- **GitHub Repository:** [Add your GitHub URL]
- **Deployed Backend:** [Add your Render URL]

### How to Verify
1. Open live application URL
2. Add employees through the UI
3. Mark attendance
4. Verify data persists in MongoDB
5. Check backend API directly at `/api/` endpoints

## README Files

- **Root README.md** - This file (project overview & setup)
- **backend/README.md** - Backend-specific configuration
- **frontend/README.md** - Frontend-specific setup

## Code Quality

- ✅ Modular and reusable components
- ✅ Proper error handling
- ✅ Environment-based configuration
- ✅ Server-side validation
- ✅ Clean code structure
- ✅ Professional naming conventions
- ✅ Meaningful comments where needed

## License

MIT License - Feel free to use this project for learning or as a base for your own applications.

## Support

For issues or questions:
1. Check the Troubleshooting section
2. Review backend/README.md and frontend/README.md
3. Check browser console for frontend errors
4. Check terminal for backend errors

---

**Built with ❤️ for full-stack development**

Last Updated: February 7, 2026
