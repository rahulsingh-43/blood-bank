import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import AdminLogin from './pages/AdminLogin';
import AdminRegister from './pages/AdminRegister';
import Dashboard from './pages/Dashboard';
import Hospitals from './pages/Hospitals';
import BloodInventory from './pages/BloodInventory';
import BloodRequests from './pages/BloodRequests';
import Donations from './pages/Donations';
import Users from './pages/Users';
import './index.css';

function ProtectedRoute({ children }) {
  const token = localStorage.getItem('admin_token');
  return token ? children : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<AdminLogin />} />
        <Route path="/register" element={<AdminRegister />} />
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/hospitals" element={<ProtectedRoute><Hospitals /></ProtectedRoute>} />
        <Route path="/inventory" element={<ProtectedRoute><BloodInventory /></ProtectedRoute>} />
        <Route path="/requests" element={<ProtectedRoute><BloodRequests /></ProtectedRoute>} />
        <Route path="/donations" element={<ProtectedRoute><Donations /></ProtectedRoute>} />
        <Route path="/users" element={<ProtectedRoute><Users /></ProtectedRoute>} />
        <Route path="*" element={<Navigate to="/dashboard" />} />
      </Routes>
    </BrowserRouter>
  );
}
