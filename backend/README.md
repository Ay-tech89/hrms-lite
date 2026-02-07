# HRMS Backend - README

## Quick Start

```bash
# Install dependencies
npm install

# Create .env file (copy from .env.sample)
cp .env.sample .env

# Start development server
npm run dev

# Start production server
npm start
```

## API Routes

### Employees
- `POST /api/employees` - Add employee
- `GET /api/employees` - Get all employees
- `GET /api/employees/:id` - Get employee by ID
- `PUT /api/employees/:id` - Update employee
- `DELETE /api/employees/:id` - Delete employee

### Attendance
- `POST /api/attendance` - Mark attendance
- `GET /api/attendance` - Get all attendance records
- `GET /api/attendance/employee/:employeeId` - Get employee attendance
- `DELETE /api/attendance/:id` - Delete attendance record

## Environment Variables

```env
PORT              # Server port (default: 5000)
MONGODB_URI       # MongoDB connection string
NODE_ENV          # Environment (development/production)
FRONTEND_URL      # Frontend URL for CORS
```

## Features

- ✅ RESTful API
- ✅ MongoDB with Mongoose
- ✅ Input validation
- ✅ Error handling middleware
- ✅ CORS enabled
- ✅ Environment variables

## Folder Structure

```
src/
├── config/        # Database configuration
├── models/        # Mongoose schemas
├── controllers/   # Request handlers
├── routes/        # API routes
├── middleware/    # Custom middleware
├── utils/         # Utility functions
└── server.js      # Main server file
```

## Database Setup

### Local MongoDB
```bash
# macOS
brew services start mongodb-community

# Windows (with MongoDB installed)
mongod
```

### MongoDB Atlas (Cloud)
1. Create account at mongodb.com
2. Create cluster
3. Get connection string
4. Add to .env: `MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/hrms_lite`

## Deployment

### Render.com
1. Push code to GitHub
2. Create new Web Service on Render
3. Set environment variables
4. Deploy

### Railway.app
1. Connect repository
2. Add environment variables
3. Railway auto-deploys

### AWS/Azure/GCP
- Use Node.js runtime
- Set environment variables
- Deploy to your cloud provider
