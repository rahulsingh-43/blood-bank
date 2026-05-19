import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';

const API_BASE = 'http://localhost:5000/api';

const navItems = [
  { to: '/dashboard', icon: '📊', label: 'Dashboard' },
  { to: '/hospitals',  icon: '🏥', label: 'Hospitals' },
  { to: '/inventory',  icon: '🩸', label: 'Blood Inventory' },
  { to: '/requests',   icon: '🆘', label: 'Blood Requests' },
  { to: '/donations',  icon: '💉', label: 'Donations' },
  { to: '/users',      icon: '👥', label: 'Users' },
];

export default function Sidebar() {
  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem('admin_token');
    localStorage.removeItem('admin_user');
    navigate('/login');
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <span className="sidebar-logo-icon">🩸</span>
        <div className="sidebar-logo-name">Local Blood</div>
        <div className="sidebar-logo-sub">Admin Panel</div>
      </div>
      <nav className="sidebar-nav">
        {navItems.map(({ to, icon, label }) => (
          <NavLink key={to} to={to} className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}>
            <span className="sidebar-item-icon">{icon}</span>
            {label}
          </NavLink>
        ))}
      </nav>
      <div className="sidebar-logout">
        <button className="sidebar-item" style={{ color: '#fc8181', width: '100%' }} onClick={handleLogout}>
          <span className="sidebar-item-icon">🚪</span> Logout
        </button>
      </div>
    </aside>
  );
}
