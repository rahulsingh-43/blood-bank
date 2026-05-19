import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';

const API_BASE = 'http://localhost:5000/api';
const token = () => localStorage.getItem('admin_token');
const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

const EMPTY_FORM = { name: '', address: '', phone: '', district: 'Allahabad', isActive: true };

export default function AdminHospitals() {
  const [hospitals, setHospitals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(null); // null | 'add' | 'edit'
  const [form, setForm] = useState(EMPTY_FORM);
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState('');
  const [saving, setSaving] = useState(false);

  const fetchHospitals = () => {
    fetch(`${API_BASE}/admin/hospitals`, { headers: { Authorization: `Bearer ${token()}` } })
      .then(r => r.json()).then(d => { setHospitals(Array.isArray(d) ? d : []); setLoading(false); });
  };

  useEffect(() => { fetchHospitals(); }, []);

  const openAdd = () => { setForm(EMPTY_FORM); setEditId(null); setModal('add'); };
  const openEdit = (h) => { setForm({ name: h.name, address: h.address, phone: h.phone, district: h.district, isActive: h.isActive }); setEditId(h._id); setModal('edit'); };
  const closeModal = () => { setModal(null); setEditId(null); };

  const handleSave = async (e) => {
    e.preventDefault(); setSaving(true);
    try {
      const url = editId ? `${API_BASE}/admin/hospitals/${editId}` : `${API_BASE}/admin/hospitals`;
      const method = editId ? 'PUT' : 'POST';
      await fetch(url, { method, headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token()}` }, body: JSON.stringify(form) });
      fetchHospitals(); closeModal();
    } finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this hospital?')) return;
    await fetch(`${API_BASE}/admin/hospitals/${id}`, { method: 'DELETE', headers: { Authorization: `Bearer ${token()}` } });
    fetchHospitals();
  };

  const filtered = hospitals.filter(h => h.name?.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="admin-layout">
      <Sidebar />
      <div className="admin-main">
        <div className="admin-topbar">
          <div><div className="topbar-title">🏥 Hospitals</div><div className="topbar-sub">Manage district hospitals</div></div>
          <button className="btn btn-red" onClick={openAdd}>+ Add Hospital</button>
        </div>
        <div className="admin-content">
          <div className="table-card">
            <div className="table-card-header">
              <span className="table-card-title">All Hospitals ({filtered.length})</span>
              <input className="search-input" style={{ width: 220 }} placeholder="🔍 Search..." value={search} onChange={e => setSearch(e.target.value)} />
            </div>
            {loading ? <div className="loading-box"><div className="spinner" /></div> : (
              <div style={{ overflowX: 'auto' }}>
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>#</th><th>Hospital Name</th><th>Address</th><th>Phone</th><th>District</th><th>Status</th>
                      {BLOOD_GROUPS.map(g => <th key={g}>{g}</th>)}
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((h, i) => (
                      <tr key={h._id}>
                        <td>{i + 1}</td>
                        <td style={{ fontWeight: 600, minWidth: 180 }}>{h.name}</td>
                        <td style={{ fontSize: 12, color: '#64748b', maxWidth: 200 }}>{h.address}</td>
                        <td><a href={`tel:${h.phone}`} style={{ color: '#e53e3e', fontWeight: 600, textDecoration: 'none' }}>{h.phone}</a></td>
                        <td>{h.district}</td>
                        <td><span className={`status-pill ${h.isActive ? 'active' : 'cancelled'}`}>{h.isActive ? 'Active' : 'Inactive'}</span></td>
                        {BLOOD_GROUPS.map(g => (
                          <td key={g} style={{ textAlign: 'center', fontWeight: 700, color: (h.bloodInventory?.[g] || 0) > 0 ? '#276749' : '#9b2c2c' }}>
                            {h.bloodInventory?.[g] || 0}
                          </td>
                        ))}
                        <td>
                          <div style={{ display: 'flex', gap: 8 }}>
                            <button className="btn btn-outline btn-sm" onClick={() => openEdit(h)}>✏️ Edit</button>
                            <button className="btn btn-danger btn-sm" onClick={() => handleDelete(h._id)}>🗑️</button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>

      {modal && (
        <div className="modal-overlay" onClick={e => e.target === e.currentTarget && closeModal()}>
          <div className="modal">
            <div className="modal-title">{modal === 'add' ? '+ Add New Hospital' : '✏️ Edit Hospital'}</div>
            <form onSubmit={handleSave}>
              <div className="admin-form-group">
                <label className="admin-label">Hospital Name</label>
                <input className="admin-input" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
              </div>
              <div className="admin-form-group">
                <label className="admin-label">Full Address</label>
                <input className="admin-input" value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} required />
              </div>
              <div className="form-row">
                <div className="admin-form-group">
                  <label className="admin-label">Phone Number</label>
                  <input className="admin-input" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} required />
                </div>
                <div className="admin-form-group">
                  <label className="admin-label">District</label>
                  <input className="admin-input" value={form.district} onChange={e => setForm({ ...form, district: e.target.value })} required />
                </div>
              </div>
              <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
                <input type="checkbox" id="isActive" checked={form.isActive} onChange={e => setForm({ ...form, isActive: e.target.checked })} style={{ accentColor: '#e53e3e' }} />
                <label htmlFor="isActive" style={{ fontSize: 14, fontWeight: 600, color: '#334155' }}>Active Hospital</label>
              </div>
              <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
                <button type="button" className="btn btn-outline" onClick={closeModal} style={{ flex: 1 }}>Cancel</button>
                <button type="submit" className="btn btn-red" disabled={saving} style={{ flex: 2 }}>
                  {saving ? '⏳ Saving...' : modal === 'add' ? '+ Add Hospital' : '✅ Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
