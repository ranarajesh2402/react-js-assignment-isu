import React, { useState } from 'react';

// Common Components
import Button from './components/common/Button';
import Input from './components/common/Input';

// Layout Components
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';

// Dashboard Components
import Dashboard from './components/dashboard/Dashboard';

// Auth Components
import UserGateway from './components/auth/UserGateway';

function App() {
  // Logic for switching user status for testing
  const [currentUser, setCurrentUser] = useState({ name: "Alex", role: "admin", status: "active" });

  function handleSwitch() {
    if (currentUser.role === "admin") {
      setCurrentUser({ name: "Sam", role: "user", status: "active" });
    } else if (currentUser.status === "active") {
      setCurrentUser({ name: "Jordan", role: "user", status: "suspended" });
    } else {
      setCurrentUser({ name: "Alex", role: "admin", status: "active" });
    }
  }

  // JSX Element Exercise (displays current year) - Requirement #4
  const currentYearElement = (
    <div>
      The current year is: {new Date().getFullYear()}
    </div>
  );

  return (
    <div>
      <Navbar />
      
      <div>
        <h1>Assignment Day 1</h1>
        
        <div>
           <button onClick={handleSwitch}>Change User Role</button>
           <div>
             <b>User Gateway:</b>
             <UserGateway user={currentUser} />
           </div>
        </div>

        <div>
          <h3>Dashboard</h3>
          <Dashboard />
        </div>

        {/* JSX Year Element - Requirement #4 */}
        <div>
          {currentYearElement}
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default App;
