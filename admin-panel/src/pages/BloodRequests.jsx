import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';

const API_BASE = 'http://localhost:5000/api';
const token = () => localStorage.getItem('admin_token');

const STATUSES = ['pending', 'approved', 'fulfilled', 'rejected'];
const STATUS_COLORS = { pending: '#fef3c7', approved: '#d1fae5', fulfilled: '#dbeafe', rejected: '#fee2e2' };
const STATUS_TEXT = { pending: '#92400e', approved: '#065f46', fulfilled: '#1e40af', rejected: '#991b1b' };
const URGENCY_COLOR = { normal: '#0369a1', urgent: '#c2410c', critical: '#991b1b' };

export default function BloodRequests() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [updating, setUpdating] = useState(null);

  const fetchRequests = () => {
    fetch(`${API_BASE}/admin/requests`, { headers: { Authorization: `Bearer ${token()}` } })
      .then(r => r.json()).then(d => { setRequests(Array.isArray(d) ? d : []); setLoading(false); });
  };

  useEffect(() => { fetchRequests(); }, []);

  const updateStatus = async (id, status) => {
    setUpdating(id);
    await fetch(`${API_BASE}/admin/requests/${id}`, {
      method: 'PUT', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token()}` },
      body: JSON.stringify({ status })
    });
    fetchRequests();
    setUpdating(null);
  };

  const filtered = filter === 'all' ? requests : requests.filter(r => r.status === filter);
  const counts = { all: requests.length };
  STATUSES.forEach(s => { counts[s] = requests.filter(r => r.status === s).length; });

  return (
    <div className="admin-layout">
      <Sidebar />
      <div className="admin-main">
        <div className="admin-topbar">
          <div><div className="topbar-title">🆘 Blood Requests</div><div className="topbar-sub">Review and manage blood requests</div></div>
          <div style={{ fontSize: 13, fontWeight: 700, color: '#e53e3e' }}>{counts.pending} pending</div>
        </div>
        <div className="admin-content">
          {/* Filter Tabs */}
          <div style={{ display: 'flex', gap: 8, marginBottom: 20, flexWrap: 'wrap' }}>
            {['all', ...STATUSES].map(s => (
              <button key={s} onClick={() => setFilter(s)}
                style={{ padding: '8px 16px', borderRadius: 20, border: `2px solid ${filter === s ? '#e53e3e' : '#e2e8f0'}`, background: filter === s ? '#fff5f5' : 'white', color: filter === s ? '#e53e3e' : '#64748b', fontWeight: 700, cursor: 'pointer', fontSize: 13, textTransform: 'capitalize', fontFamily: 'Inter,sans-serif' }}>
                {s} ({counts[s] || 0})
              </button>
            ))}
          </div>

          <div className="table-card">
            <div className="table-card-header">
              <span className="table-card-title">Requests ({filtered.length})</span>
            </div>
            {loading ? <div className="loading-box"><div className="spinner" /></div> : filtered.length === 0 ? (
              <div className="empty-state"><div style={{ fontSize: 48, marginBottom: 12 }}>📋</div><div>No requests found</div></div>
            ) : (
              <table className="data-table">
                <thead>
                  <tr><th>#</th><th>Patient</th><th>Blood</th><th>Units</th><th>Hospital</th><th>Contact</th><th>Urgency</th><th>Date</th><th>Status</th><th>Action</th></tr>
                </thead>
                <tbody>
                  {filtered.map((r, i) => (
                    <tr key={r._id}>
                      <td>{i + 1}</td>
                      <td>
                        <div style={{ fontWeight: 600 }}>{r.patientName}</div>
                        <div style={{ fontSize: 12, color: '#64748b' }}>👤 {r.user?.name} · {r.user?.mobile}</div>
                      </td>
                      <td><span style={{ fontWeight: 800, fontSize: 18, color: '#e53e3e', fontFamily: 'Poppins,sans-serif' }}>{r.bloodGroup}</span></td>
                      <td style={{ fontWeight: 700 }}>{r.units}</td>
                      <td style={{ fontSize: 13 }}>{r.hospital?.name}</td>
                      <td><a href={`tel:${r.contactNumber}`} style={{ color: '#e53e3e', fontWeight: 600, textDecoration: 'none', fontSize: 13 }}>{r.contactNumber}</a></td>
                      <td>
                        <span className={`status-pill ${r.urgency}`} style={{ background: r.urgency === 'critical' ? '#fee2e2' : r.urgency === 'urgent' ? '#fff7ed' : '#f0f9ff', color: URGENCY_COLOR[r.urgency] }}>
                          {r.urgency}
                        </span>
                      </td>
                      <td style={{ fontSize: 12, color: '#64748b' }}>{new Date(r.createdAt).toLocaleDateString('en-IN')}</td>
                      <td><span className={`status-pill ${r.status}`}>{r.status}</span></td>
                      <td>
                        <select value={r.status} disabled={updating === r._id}
                          onChange={e => updateStatus(r._id, e.target.value)}
                          style={{ padding: '6px 10px', borderRadius: 8, border: '1.5px solid #e2e8f0', fontSize: 12, fontFamily: 'Inter,sans-serif', cursor: 'pointer', background: STATUS_COLORS[r.status], color: STATUS_TEXT[r.status], fontWeight: 700 }}>
                          {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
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
