import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';

const API_BASE = 'http://localhost:5000/api';
const token = () => localStorage.getItem('admin_token');

export default function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [deleting, setDeleting] = useState(null);

  const fetchUsers = () => {
    fetch(`${API_BASE}/admin/users`, { headers: { Authorization: `Bearer ${token()}` } })
      .then(r => r.json()).then(d => { setUsers(Array.isArray(d) ? d : []); setLoading(false); });
  };

  useEffect(() => { fetchUsers(); }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this user permanently?')) return;
    setDeleting(id);
    await fetch(`${API_BASE}/admin/users/${id}`, { method: 'DELETE', headers: { Authorization: `Bearer ${token()}` } });
    fetchUsers();
    setDeleting(null);
  };

  const filtered = users.filter(u =>
    u.name?.toLowerCase().includes(search.toLowerCase()) ||
    u.mobile?.includes(search)
  );

  const donors = users.filter(u => u.isDonor).length;
  const withBloodGroup = users.filter(u => u.bloodGroup).length;

  const bloodGroupCount = {};
  users.forEach(u => { if (u.bloodGroup) bloodGroupCount[u.bloodGroup] = (bloodGroupCount[u.bloodGroup] || 0) + 1; });

  return (
    <div className="admin-layout">
      <Sidebar />
      <div className="admin-main">
        <div className="admin-topbar">
          <div><div className="topbar-title">👥 Users</div><div className="topbar-sub">Manage registered users</div></div>
          <div style={{ display: 'flex', gap: 16, fontSize: 13 }}>
            <span style={{ color: '#276749', fontWeight: 700 }}>🏆 {donors} Donors</span>
            <span style={{ color: '#64748b' }}>Total: {users.length}</span>
          </div>
        </div>
        <div className="admin-content">
          {/* Summary Cards */}
          <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)', marginBottom: 24 }}>
            <div className="stat-card">
              <div className="stat-icon">👥</div>
              <div className="stat-number">{users.length}</div>
              <div className="stat-label">Total Users</div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">🏆</div>
              <div className="stat-number">{donors}</div>
              <div className="stat-label">Registered Donors</div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">🩸</div>
              <div className="stat-number">{withBloodGroup}</div>
              <div className="stat-label">With Blood Group</div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">📱</div>
              <div className="stat-number">{users.length - withBloodGroup}</div>
              <div className="stat-label">Incomplete Profiles</div>
            </div>
          </div>

          <div className="table-card">
            <div className="table-card-header">
              <span className="table-card-title">All Users ({filtered.length})</span>
              <input className="search-input" style={{ width: 240 }}
                placeholder="🔍 Search by name or mobile..."
                value={search} onChange={e => setSearch(e.target.value)} />
            </div>
            {loading ? <div className="loading-box"><div className="spinner" /></div> : filtered.length === 0 ? (
              <div className="empty-state"><div style={{ fontSize: 48, marginBottom: 12 }}>👥</div><div>No users found</div></div>
            ) : (
              <table className="data-table">
                <thead>
                  <tr><th>#</th><th>Name</th><th>Mobile</th><th>Blood Group</th><th>Donor</th><th>Address</th><th>Joined</th><th>Actions</th></tr>
                </thead>
                <tbody>
                  {filtered.map((u, i) => (
                    <tr key={u._id}>
                      <td>{i + 1}</td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                          <div style={{ width: 36, height: 36, background: '#fff5f5', border: '2px solid #fed7d7', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, color: '#e53e3e', fontSize: 14 }}>
                            {u.name?.[0]?.toUpperCase()}
                          </div>
                          <span style={{ fontWeight: 600 }}>{u.name}</span>
                        </div>
                      </td>
                      <td><a href={`tel:${u.mobile}`} style={{ color: '#e53e3e', fontWeight: 600, textDecoration: 'none' }}>{u.mobile}</a></td>
                      <td>
                        {u.bloodGroup ? (
                          <span style={{ fontWeight: 800, fontSize: 16, color: '#e53e3e', fontFamily: 'Poppins,sans-serif' }}>{u.bloodGroup}</span>
                        ) : <span style={{ color: '#94a3b8', fontSize: 12 }}>Not set</span>}
                      </td>
                      <td>
                        <span className={`status-pill ${u.isDonor ? 'completed' : 'cancelled'}`}>
                          {u.isDonor ? '🏆 Donor' : 'No'}
                        </span>
                      </td>
                      <td style={{ fontSize: 12, color: '#64748b', maxWidth: 160 }}>{u.address || '—'}</td>
                      <td style={{ fontSize: 12, color: '#64748b' }}>{new Date(u.createdAt).toLocaleDateString('en-IN')}</td>
                      <td>
                        <button className="btn btn-danger btn-sm" onClick={() => handleDelete(u._id)} disabled={deleting === u._id}>
                          {deleting === u._id ? '⏳' : '🗑️ Delete'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
