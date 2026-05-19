import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, Link, useNavigate, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { LanguageProvider, useLang } from './context/LanguageContext';
import BottomNav from './components/BottomNav';
import Login from './pages/Login';
import Register from './pages/Register';
import Home from './pages/Home';
import Hospitals from './pages/Hospitals';
import NeedBlood from './pages/NeedBlood';
import DonateBlood from './pages/DonateBlood';
import Profile from './pages/Profile';
import './index.css';

function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="loading-screen"><div className="spinner"/></div>;
  return user ? children : <Navigate to="/login" replace />;
}

function AppHeader() {
  const { t, lang, switchLang } = useLang();
  const { user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const path = location.pathname;

  const navItems = [
    { route: '/', label: t('home') },
    { route: '/need-blood', label: t('needBlood') },
    { route: '/donate-blood', label: t('donateBlood') },
    { route: '/hospitals', label: t('hospitals') },
    { route: '/profile', label: t('profile') },
  ];

  return (
    <header className="top-header">
      <div className="top-header-container">
        <div className="header-brand" style={{ cursor: 'pointer' }} onClick={() => navigate('/')}>
          <div className="header-logo">🩸</div>
          <div>
            <div className="header-title">{t('appName')}</div>
            <div className="header-subtitle">{t('appTagline')}</div>
          </div>
        </div>

        {user && (
          <nav className="desktop-nav">
            {navItems.map(item => (
              <Link key={item.route} to={item.route} className={`desktop-nav-link ${path === item.route ? 'active' : ''}`}>
                {item.label}
              </Link>
            ))}
          </nav>
        )}

        <div className="lang-switcher">
          <button className={`lang-btn ${lang === 'en' ? 'active' : ''}`} onClick={() => switchLang('en')}>EN</button>
          <button className={`lang-btn ${lang === 'hi' ? 'active' : ''}`} onClick={() => switchLang('hi')}>हिं</button>
        </div>
      </div>
    </header>
  );
}

function AppLayout({ children }) {
  return (
    <div className="app-shell">
      <AppHeader />
      <main className="page-content">{children}</main>
      <BottomNav />
    </div>
  );
}

function AppRoutes() {
  const { user } = useAuth();
  return (
    <Routes>
      <Route path="/login" element={user ? <Navigate to="/" /> : <Login />} />
      <Route path="/register" element={user ? <Navigate to="/" /> : <Register />} />
      <Route path="/" element={<ProtectedRoute><AppLayout><Home /></AppLayout></ProtectedRoute>} />
      <Route path="/hospitals" element={<ProtectedRoute><AppLayout><Hospitals /></AppLayout></ProtectedRoute>} />
      <Route path="/need-blood" element={<ProtectedRoute><AppLayout><NeedBlood /></AppLayout></ProtectedRoute>} />
      <Route path="/donate-blood" element={<ProtectedRoute><AppLayout><DonateBlood /></AppLayout></ProtectedRoute>} />
      <Route path="/profile" element={<ProtectedRoute><AppLayout><Profile /></AppLayout></ProtectedRoute>} />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <LanguageProvider>
          <AppRoutes />
        </LanguageProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
