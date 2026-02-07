import { useState } from 'react';
import { Header } from './components/Header';
import { Navigation } from './components/Navigation';
import { EmployeesPage } from './pages/EmployeesPage';
import { AttendancePage } from './pages/AttendancePage';
import './styles/index.css';

function App() {
  const [currentPage, setCurrentPage] = useState('employees');

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <Navigation currentPage={currentPage} onPageChange={setCurrentPage} />
      <main className="pb-16">
        {currentPage === 'employees' && <EmployeesPage />}
        {currentPage === 'attendance' && <AttendancePage />}
      </main>
    </div>
  );
}

export default App;
