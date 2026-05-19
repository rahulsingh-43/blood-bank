import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';

const API_BASE = 'http://localhost:5000/api';
const token = () => localStorage.getItem('admin_token');

const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_BASE}/admin/stats`, { headers: { Authorization: `Bearer ${token()}` } })
      .then(r => r.json()).then(d => { setStats(d); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return (
    <div className="admin-layout">
      <Sidebar />
      <div className="admin-main"><div className="loading-box"><div className="spinner" /></div></div>
    </div>
  );

  const statCards = [
    { icon: '👥', label: 'Total Users', value: stats?.totalUsers || 0, trend: '↑ Active', color: '#dbeafe' },
    { icon: '🏥', label: 'Hospitals', value: stats?.totalHospitals || 0, trend: 'District', color: '#d1fae5' },
    { icon: '🆘', label: 'Pending Requests', value: stats?.pendingRequests || 0, trend: 'Awaiting', color: '#fef3c7' },
    { icon: '💉', label: 'Donations Done', value: stats?.totalDonations || 0, trend: 'Completed', color: '#ede9fe' },
  ];

  return (
    <div className="admin-layout">
      <Sidebar />
      <div className="admin-main">
        <div className="admin-topbar">
          <div>
            <div className="topbar-title">Dashboard</div>
            <div className="topbar-sub">Welcome back, Admin 👋</div>
          </div>
          <div style={{ fontSize: 13, color: '#64748b' }}>{new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</div>
        </div>
        <div className="admin-content">
          {/* Stat Cards */}
          <div className="stats-grid">
            {statCards.map(({ icon, label, value, trend, color }) => (
              <div key={label} className="stat-card" style={{ borderTop: `4px solid ${color.replace('1', '5')}` }}>
                <div className="stat-card-top">
                  <span className="stat-icon">{icon}</span>
                  <span className="stat-trend up">{trend}</span>
                </div>
                <div className="stat-number">{value}</div>
                <div className="stat-label">{label}</div>
              </div>
            ))}
          </div>

          {/* District Blood Summary */}
          <div className="table-card" style={{ marginBottom: 24 }}>
            <div className="table-card-header">
              <span className="table-card-title">🩸 District Blood Inventory Summary</span>
              <span style={{ fontSize: 13, color: '#64748b' }}>
                Total: {Object.values(stats?.bloodSummary || {}).reduce((a, b) => a + b, 0)} units
              </span>
            </div>
            <div style={{ padding: '20px' }}>
              <div className="admin-blood-grid">
                {BLOOD_GROUPS.map(g => {
                  const units = stats?.bloodSummary?.[g] || 0;
                  return (
                    <div key={g} className={`admin-blood-card ${units > 0 ? 'has' : ''}`}>
                      <div className="admin-blood-label">{g}</div>
                      <div className="admin-blood-units">{units} units</div>
                      <div style={{ fontSize: 11, marginTop: 4, color: units > 0 ? '#276749' : '#9b2c2c', fontWeight: 600 }}>
                        {units > 0 ? '✓ Available' : '✗ Empty'}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
            {[
              { to: '/hospitals', icon: '🏥', title: 'Manage Hospitals', desc: 'Add, edit or remove hospitals' },
              { to: '/inventory', icon: '🩸', title: 'Update Inventory', desc: 'Set blood unit counts per hospital' },
              { to: '/requests',  icon: '🆘', title: 'Review Requests', desc: 'Approve or reject blood requests' },
            ].map(({ to, icon, title, desc }) => (
              <a key={to} href={to} style={{ textDecoration: 'none' }}>
                <div className="stat-card" style={{ cursor: 'pointer' }}>
                  <div style={{ fontSize: 28, marginBottom: 10 }}>{icon}</div>
                  <div style={{ fontWeight: 700, color: '#0f172a', marginBottom: 4 }}>{title}</div>
                  <div style={{ fontSize: 12, color: '#64748b' }}>{desc}</div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
