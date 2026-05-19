import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';

const API_BASE = 'http://localhost:5000/api';
const token = () => localStorage.getItem('admin_token');
const STATUSES = ['scheduled', 'completed', 'cancelled'];

export default function Donations() {
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [updating, setUpdating] = useState(null);

  const fetchDonations = () => {
    fetch(`${API_BASE}/admin/donations`, { headers: { Authorization: `Bearer ${token()}` } })
      .then(r => r.json()).then(d => { setDonations(Array.isArray(d) ? d : []); setLoading(false); });
  };

  useEffect(() => { fetchDonations(); }, []);

  const updateStatus = async (id, status) => {
    setUpdating(id);
    await fetch(`${API_BASE}/admin/donations/${id}`, {
      method: 'PUT', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token()}` },
      body: JSON.stringify({ status })
    });
    fetchDonations();
    setUpdating(null);
  };

  const filtered = filter === 'all' ? donations : donations.filter(d => d.status === filter);
  const counts = { all: donations.length };
  STATUSES.forEach(s => { counts[s] = donations.filter(d => d.status === s).length; });

  return (
    <div className="admin-layout">
      <Sidebar />
      <div className="admin-main">
        <div className="admin-topbar">
          <div><div className="topbar-title">💉 Donations</div><div className="topbar-sub">Manage blood donation appointments</div></div>
          <div style={{ fontSize: 13, fontWeight: 700, color: '#276749' }}>{counts.scheduled || 0} scheduled</div>
        </div>
        <div className="admin-content">
          <div style={{ display: 'flex', gap: 8, marginBottom: 20, flexWrap: 'wrap' }}>
            {['all', ...STATUSES].map(s => (
              <button key={s} onClick={() => setFilter(s)}
                style={{ padding: '8px 16px', borderRadius: 20, border: `2px solid ${filter === s ? '#38a169' : '#e2e8f0'}`, background: filter === s ? '#f0fff4' : 'white', color: filter === s ? '#276749' : '#64748b', fontWeight: 700, cursor: 'pointer', fontSize: 13, textTransform: 'capitalize', fontFamily: 'Inter,sans-serif' }}>
                {s} ({counts[s] || 0})
              </button>
            ))}
          </div>

          <div className="table-card">
            <div className="table-card-header"><span className="table-card-title">Donations ({filtered.length})</span></div>
            {loading ? <div className="loading-box"><div className="spinner" /></div> : filtered.length === 0 ? (
              <div className="empty-state"><div style={{ fontSize: 48, marginBottom: 12 }}>💉</div><div>No donations found</div></div>
            ) : (
              <table className="data-table">
                <thead>
                  <tr><th>#</th><th>Donor</th><th>Blood Group</th><th>Hospital</th><th>Scheduled Date</th><th>Notes</th><th>Status</th><th>Action</th></tr>
                </thead>
                <tbody>
                  {filtered.map((d, i) => (
                    <tr key={d._id}>
                      <td>{i + 1}</td>
                      <td>
                        <div style={{ fontWeight: 600 }}>{d.donor?.name}</div>
                        <div style={{ fontSize: 12, color: '#64748b' }}>📱 {d.donor?.mobile}</div>
                      </td>
                      <td><span style={{ fontWeight: 800, fontSize: 18, color: '#276749', fontFamily: 'Poppins,sans-serif' }}>{d.bloodGroup}</span></td>
                      <td style={{ fontSize: 13 }}>{d.hospital?.name}</td>
                      <td style={{ fontSize: 13 }}>{new Date(d.scheduledDate).toLocaleDateString('en-IN')}</td>
                      <td style={{ fontSize: 12, color: '#64748b' }}>{d.notes || '—'}</td>
                      <td><span className={`status-pill ${d.status}`}>{d.status}</span></td>
                      <td>
                        <select value={d.status} disabled={updating === d._id}
                          onChange={e => updateStatus(d._id, e.target.value)}
                          style={{ padding: '6px 10px', borderRadius: 8, border: '1.5px solid #e2e8f0', fontSize: 12, fontFamily: 'Inter,sans-serif', cursor: 'pointer', fontWeight: 700 }}>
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
