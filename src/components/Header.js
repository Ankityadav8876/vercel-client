import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Header.css';

function Header() {
  const { user, logout } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="header">
      <div className="logo">
        <img src="/logo.svg" alt="CareerCompass Logo" className="logo-icon" />
        <Link to="/">CareerCompass J&K</Link>
      </div>
      <button className="hamburger-menu" onClick={toggleMobileMenu}>
        <i className={isMobileMenuOpen ? 'fas fa-times' : 'fas fa-bars'}></i>
      </button>
      <nav className={`navigation ${isMobileMenuOpen ? 'open' : ''}`}>
        <ul>
          <li><Link to="/" onClick={closeMobileMenu}><i className="fas fa-home"></i> Home</Link></li>
          <li><Link to="/assessment" onClick={closeMobileMenu}><i className="fas fa-clipboard-list"></i> Career Assessment</Link></li>
          <li><Link to="/colleges" onClick={closeMobileMenu}><i className="fas fa-graduation-cap"></i> College Explorer</Link></li>
          <li><Link to="/career-pathways" onClick={closeMobileMenu}><i className="fas fa-route"></i> Career Pathways</Link></li>
          <li><Link to="/dashboard" onClick={closeMobileMenu}><i className="fas fa-tachometer-alt"></i> Dashboard</Link></li>
          <li><Link to="/more" onClick={closeMobileMenu}><i className="fas fa-ellipsis-h"></i> More</Link></li>
          {user ? (
            <>
              <li><Link to="/profile" onClick={closeMobileMenu}><i className="fas fa-user"></i> Profile</Link></li>
              <li><button onClick={() => { logout(); closeMobileMenu(); }} className="nav-logout-btn"><i className="fas fa-sign-out-alt"></i> Logout</button></li>
            </>
          ) : (
            <>
              <li><Link to="/login" onClick={closeMobileMenu}><i className="fas fa-sign-in-alt"></i> Login</Link></li>
              <li><Link to="/register" onClick={closeMobileMenu}><i className="fas fa-user-plus"></i> Register</Link></li>
            </>
          )}
        </ul>
      </nav>
      <div className="header-right">
        <Link to="/assessment" className="btn primary-btn">Take Assessment</Link>
      </div>
    </header>
  );
}

export default Header;