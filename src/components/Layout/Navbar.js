import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const isActive = (path) => {
    return location.pathname === path || location.pathname.startsWith(path + '/');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand">
          <Link to="/dashboard" className="brand-link">
            <span className="brand-icon">🧠</span>
            <span className="brand-text">DSA Tracker</span>
          </Link>
        </div>

        <div className={`navbar-menu ${isMenuOpen ? 'is-active' : ''}`}>
          <div className="navbar-nav">
            <Link
              to="/dashboard"
              className={`nav-item ${isActive('/dashboard') ? 'active' : ''}`}
              onClick={() => setIsMenuOpen(false)}
            >
              <span className="nav-icon">🏠</span>
              Dashboard
            </Link>
            
            <Link
              to="/questions"
              className={`nav-item ${isActive('/questions') ? 'active' : ''}`}
              onClick={() => setIsMenuOpen(false)}
            >
              <span className="nav-icon">📝</span>
              Questions
            </Link>
            
            <Link
              to="/progress"
              className={`nav-item ${isActive('/progress') ? 'active' : ''}`}
              onClick={() => setIsMenuOpen(false)}
            >
              <span className="nav-icon">📊</span>
              Progress
            </Link>
            
            <Link
              to="/admin"
              className={`nav-item ${isActive('/admin') ? 'active' : ''}`}
              onClick={() => setIsMenuOpen(false)}
            >
              <span className="nav-icon">⚙️</span>
              Admin
            </Link>
          </div>

          <div className="navbar-user">
            <div className="user-info">
              <span className="user-avatar">
                {user?.profile?.firstName?.charAt(0)?.toUpperCase() || user?.username?.charAt(0)?.toUpperCase() || 'U'}
              </span>
              <div className="user-details">
                <span className="user-name">
                  {user?.profile?.firstName ? `${user.profile.firstName} ${user.profile.lastName}` : user?.username}
                </span>
                <span className="user-email">{user?.email}</span>
              </div>
            </div>
            
            <button 
              onClick={handleLogout}
              className="logout-btn"
              title="Logout"
            >
              <span className="logout-icon">🚪</span>
            </button>
          </div>
        </div>

        <div className="navbar-burger" onClick={toggleMenu}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
