# ⚡ Quick Start Guide - HRMS Lite

Get the application running locally in 5 minutes!

## Prerequisites
- Node.js 16+ installed
- MongoDB running locally (or MongoDB Atlas account)
- Git installed

## 🚀 Local Setup (Development)

### Step 1: Clone & Navigate
```bash
cd d:\Code\HRMS
```

### Step 2: Backend Setup
```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Create .env file (already created at ./backend/.env)
# Update MongoDB URI if needed:
# MONGODB_URI=mongodb://localhost:27017/hrms_lite

# Start the server
npm run dev
```

**Server running at:** `http://localhost:5000`

When you see: `🚀 Server running on http://localhost:5000`

### Step 3: Frontend Setup (New Terminal)
```bash
# From HRMS root directory
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

**Frontend running at:** `http://localhost:5173`

### Step 4: Test the Application

1. **Open browser:**
   - Go to `http://localhost:5173`

2. **Add an employee:**
   - Click "Employees" tab
   - Fill in the form and click "Add Employee"
   - You should see success message

3. **Add attendance:**
   - Click "Attendance" tab
   - Select employee from dropdown
   - Choose date and status
   - Click "Mark Attendance"

4. **Verify in database:**
   - Open MongoDB Compass (if installed)
   - Connect to `mongodb://localhost:27017`
   - View `hrms_lite` database

## ✅ What's Working?

- ✅ Add employees (with validation)
- ✅ View all employees
- ✅ Delete employees
- ✅ Mark attendance
- ✅ View attendance records
- ✅ Duplicate prevention (Email, Employee ID)
- ✅ Error handling and alerts
- ✅ Responsive UI

## 🔧 Available Commands

### Backend
```bash
npm run dev      # Start with auto-reload (development)
npm start        # Start server (production)
```

### Frontend
```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
```

## 🐛 Troubleshooting

### MongoDB Connection Error
```
Error: connect ECONNREFUSED
Fix: Start MongoDB locally with: mongod
Or use MongoDB Atlas by updating MONGODB_URI
```

### Port Already in Use
```
Error: EADDRINUSE: address already in use :::5000
Fix: Kill process using lsof -ti:5000 | xargs kill -9
Or change PORT in .env
```

### CORS Error
```
Error: Access to XMLHttpRequest blocked by CORS
Fix: Ensure FRONTEND_URL in backend .env matches your frontend URL
```

### Module Not Found
```
Error: Cannot find module
Fix: Run npm install in the respective directory
```

## 📱 Useful URLs

- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:5000/api
- **Health Check:** http://localhost:5000/api/health
- **API Docs:** See [API_REFERENCE.md](../API_REFERENCE.md)

## 📊 Sample Data to Test

### Employee
```json
{
  "employeeId": "EMP001",
  "fullName": "Alice Johnson",
  "email": "alice@company.com",
  "department": "Engineering"
}
```

### Attendance
```json
{
  "date": "2024-02-07",
  "status": "Present",
  "remarks": "Regular working day"
}
```

## 🎯 Next Steps

1. **Explore the code:** Check folder structure
2. **Test API endpoints:** Use cURL or Postman
3. **Review database:** Connect with MongoDB Compass
4. **Deploy:** Follow [DEPLOYMENT.md](../DEPLOYMENT.md)

## 📚 Learn More

- [Full README](../README.md)
- [API Reference](../API_REFERENCE.md)
- [Deployment Guide](../DEPLOYMENT.md)
- [Backend README](./README.md)

## 🆘 Need Help?

Check the [Troubleshooting section](../README.md#-troubleshooting) in main README

---

**Happy coding! 🎉**
