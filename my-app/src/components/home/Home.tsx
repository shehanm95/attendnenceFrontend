import React, { useEffect } from 'react';
import CreateProfile from '../profile/CreateProfile';
import './home.css'; // Optional: for minor custom styles

const Home: React.FC = () => {
  const [activeCreateProfileWindow, setActiveCreateProfileWindow] = React.useState(false);
  const [employee, setEmployee] = React.useState(null);

  useEffect(() => {
    // get try to get id 0 employee
  }, []);

  // Dummy user placeholder
  const user = null; // remove this and use Employee

  return (
    <div className="container-fluid p-0">
      {/* ✅ App Bar */}
      <header className="bg-primary text-white text-center py-3 shadow-sm">
        <h1 className="h4 m-0">Attendance Tracker</h1>
      </header>

      {/* ✅ Main Content */}
      <main className="d-flex flex-column align-items-center mt-4 px-3">
        {user ? (
          <div className="text-center">
            <img
              src="/placeholder-profile.png"
              alt="Profile"
              className="rounded-circle mb-3 profile-image"
            />
            <h2 className="h5">Welcome, John Doe</h2>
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
