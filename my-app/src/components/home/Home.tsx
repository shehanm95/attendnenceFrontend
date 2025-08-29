import React, { useEffect, useState } from 'react';
import CreateProfile from '../profile/CreateProfile';
import employeeService from '../../employeeService';
import type { Employee } from '../../types/Employee';
import './home.css';

const Home: React.FC = () => {
  const [activeCreateProfileWindow, setActiveCreateProfileWindow] = useState(false);
  const [employee, setEmployee] = useState<Employee | null>(null);
  const [profileImageUrl, setProfileImageUrl] = useState<string | null>(null);

  useEffect(() => {
    const fetchEmployeeAndImage = async () => {
      try {
        const data = await employeeService.getEmployeeById(1);
        setEmployee(data);
        console.log('Fetched employee:', data);

        if (data.profilePicturePath) {
          try {
            const imageBlob = await employeeService.getImage(data.profilePicturePath);
            const url = URL.createObjectURL(imageBlob);
            setProfileImageUrl(url);
          } catch (error) {
            console.error('Error fetching profile image, falling back to user.jpg', error);
            setProfileImageUrl('/assets/proPic.png'); // fallback image in assets folder
          }
        } else {
          setProfileImageUrl('/assets/user.jpg'); // fallback image if no profilePicturePath
        }
      } catch (error) {
        console.log('No employee found with ID 1');
        setProfileImageUrl('/assets/user.jpg'); // fallback image if no employee
      }
    };

    fetchEmployeeAndImage();

    // Cleanup blob url on unmount or image change
    return () => {
      if (profileImageUrl && profileImageUrl.startsWith('blob:')) {
        URL.revokeObjectURL(profileImageUrl);
      }
    };
  }, []);

  return (
    <div className="container-fluid p-0">
      <header className="bg-primary text-white text-center py-3 shadow-sm">
        <h1 className="h4 m-0">Attendance Tracker</h1>
      </header>

      <main className="d-flex flex-column align-items-center mt-4 px-3">
        {employee ? (
          <div className="text-center">
            <img
              src={profileImageUrl || '/assets/user.jpg'}
              alt="Profile"
              className="rounded-circle mb-3 profile-image"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).src = '/assets/user.jpg';
              }}
            />
            <h2 className="h5">
              Welcome, {employee.firstName} {employee.lastName}
            </h2>
                {/* Buttons */}
    <div className="d-flex justify-content-center gap-3 mt-3">
      <button
        className="btn btn-outline-primary"
        onClick={() => alert('View Profile clicked')}
      >
        View Profile
      </button>
      <button
        className="btn btn-primary"
        onClick={() => alert('Mark Attendance clicked')}
      >
        Mark Attendance
      </button>
    </div>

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
