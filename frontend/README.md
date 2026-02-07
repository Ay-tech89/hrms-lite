# HRMS Lite Frontend

React + Vite + Tailwind CSS frontend for HRMS Lite application.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create `.env.local` file:
```env
VITE_API_BASE_URL=http://localhost:5000/api
```

3. Start development server:
```bash
npm run dev
```

4. Build for production:
```bash
npm run build
```

## Project Structure

```
src/
├── components/          # Reusable React components
├── pages/              # Page components
├── services/           # API service layer
├── styles/             # CSS files and Tailwind config
└── App.jsx            # Main app component
```

## Components

- **Header**: Application header
- **Navigation**: Page navigation
- **AddEmployeeForm**: Form to add new employees
- **EmployeeList**: Display all employees
- **AttendanceForm**: Form to mark attendance
- **AttendanceList**: Display attendance records
- **Alert**: Notification component
