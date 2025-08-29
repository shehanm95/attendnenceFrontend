import React, { useEffect, useState } from 'react';
import CreateProfile from '../profile/CreateProfile';
import employeeService from '../../employeeService';
import type { Employee } from '../../types/Employee'; // adjust path as needed
import './home.css';

const Home: React.FC = () => {
  const [activeCreateProfileWindow, setActiveCreateProfileWindow] = useState(false);
  const [employee, setEmployee] = useState<Employee | null>(null);

  useEffect(() => {
    // Fetch employee with ID 0 on mount
    const fetchEmployee = async () => {
      try {
        const data = await employeeService.getEmployeeById(0);
        setEmployee(data);
      } catch (error) {
        console.log('No employee found with ID 0');
      }
    };

    fetchEmployee();
  }, []);

  return (
    <div className="container-fluid p-0">
      {/* ✅ App Bar */}
      <header className="bg-primary text-white text-center py-3 shadow-sm">
        <h1 className="h4 m-0">Attendance Tracker</h1>
      </header>

      {/* ✅ Main Content */}
      <main className="d-flex flex-column align-items-center mt-4 px-3">
        {employee ? (
          <div className="text-center">
            <img
              src={employee.profilePicturePath ? `/uploads/${employee.profilePicturePath}` : '/placeholder-profile.png'}
              alt="Profile"
              className="rounded-circle mb-3 profile-image"
            />
            <h2 className="h5">
              Welcome, {employee.firstName} {employee.lastName}
            </h2>
          </div>
        ) : (
          <div className="text-center">
            <button
              className="btn btn-primary btn-lg"
              onClick={() => setActiveCreateProfileWindow(true)}
            >
              Create Profile
            </button>
          </div>
        )}

        {activeCreateProfileWindow && (
          <div className="mt-4 w-100" style={{ maxWidth: '600px' }}>
            <CreateProfile />
          </div>
        )}
      </main>
    </div>
  );
};

export default Home;
