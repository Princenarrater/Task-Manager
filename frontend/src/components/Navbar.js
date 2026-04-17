import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { logout, getUser } from '../utils/auth';
import '../styles/modern-ui.css';

const Navbar = () => {
  const navigate = useNavigate();
  const user = getUser();
  const [isDarkMode, setIsDarkMode] = useState(
    localStorage.getItem('darkMode') === 'true'
  );

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const toggleDarkMode = () => {
    const newMode = !isDarkMode;
    setIsDarkMode(newMode);
    if (newMode) {
      document.body.classList.add('dark-mode');
      localStorage.setItem('darkMode', 'true');
    } else {
      document.body.classList.remove('dark-mode');
      localStorage.setItem('darkMode', 'false');
    }
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Brand with Logo */}
        <div className="navbar-brand">
          <span style={{ fontSize: '1.5rem' }}>📋</span>
          <span>Task Manager</span>
        </div>

        {/* Right Section */}
        <div className="navbar-right">
          {/* Dark Mode Toggle */}
          <button
            className="btn btn-outline"
            onClick={toggleDarkMode}
            title={isDarkMode ? 'Light Mode' : 'Dark Mode'}
            style={{ padding: '8px 12px', fontSize: '1.2rem' }}
          >
            {isDarkMode ? '☀️' : '🌙'}
          </button>

          {/* User Info */}
          {user && (
            <div className="navbar-user">
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.95rem' }}>
                  Welcome, {user.name}
                </div>
                <div style={{ fontSize: '0.8rem', opacity: 0.7 }}>
                  {user.email}
                </div>
              </div>
            </div>
          )}

          {/* Logout Button */}
          <button className="btn btn-secondary" onClick={handleLogout}>
            👋 Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
