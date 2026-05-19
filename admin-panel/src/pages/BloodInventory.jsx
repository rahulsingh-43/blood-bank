import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';

const API_BASE = 'http://localhost:5000/api';
const token = () => localStorage.getItem('admin_token');
const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

export default function BloodInventory() {
  const [hospitals, setHospitals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null); // { hospitalId, bloodGroup, units }
  const [savingKey, setSavingKey] = useState(null);

  useEffect(() => {
    fetch(`${API_BASE}/admin/hospitals`, { headers: { Authorization: `Bearer ${token()}` } })
      .then(r => r.json()).then(d => { setHospitals(Array.isArray(d) ? d : []); setLoading(false); });
  }, []);

  const startEdit = (hospitalId, bloodGroup, units) => setEditing({ hospitalId, bloodGroup, units });

  const saveUnits = async () => {
    if (!editing) return;
    const key = `${editing.hospitalId}-${editing.bloodGroup}`;
    setSavingKey(key);
    await fetch(`${API_BASE}/admin/inventory/${editing.hospitalId}/${editing.bloodGroup}`, {
      method: 'PUT', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token()}` },
      body: JSON.stringify({ units: Number(editing.units) })
    });
    // Update local state
    setHospitals(prev => prev.map(h => {
      if (h._id !== editing.hospitalId) return h;
      return { ...h, bloodInventory: { ...h.bloodInventory, [editing.bloodGroup]: Number(editing.units) } };
    }));
    setEditing(null);
    setSavingKey(null);
  };

  const totalByGroup = {};
  BLOOD_GROUPS.forEach(g => {
    totalByGroup[g] = hospitals.reduce((sum, h) => sum + (h.bloodInventory?.[g] || 0), 0);
  });

  return (
    <div className="admin-layout">
      <Sidebar />
      <div className="admin-main">
        <div className="admin-topbar">
          <div><div className="topbar-title">🩸 Blood Inventory</div><div className="topbar-sub">Manage blood stock per hospital</div></div>
          <div style={{ fontSize: 13, color: '#64748b' }}>Click any cell to edit units</div>
        </div>
        <div className="admin-content">
          {/* District Total */}
          <div className="table-card" style={{ marginBottom: 24 }}>
            <div className="table-card-header"><span className="table-card-title">District Total</span></div>
            <div style={{ padding: 20 }}>
              <div className="admin-blood-grid">
                {BLOOD_GROUPS.map(g => (
                  <div key={g} className={`admin-blood-card ${totalByGroup[g] > 0 ? 'has' : ''}`}>
                    <div className="admin-blood-label">{g}</div>
                    <div className="admin-blood-units">{totalByGroup[g]} units</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Per Hospital Inventory */}
          <div className="table-card">
            <div className="table-card-header"><span className="table-card-title">Hospital-wise Inventory</span></div>
            {loading ? <div className="loading-box"><div className="spinner" /></div> : (
              <div style={{ overflowX: 'auto' }}>
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Hospital</th>
                      {BLOOD_GROUPS.map(g => <th key={g} style={{ textAlign: 'center' }}>{g}</th>)}
                      <th>Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {hospitals.map(h => {
                      const total = BLOOD_GROUPS.reduce((s, g) => s + (h.bloodInventory?.[g] || 0), 0);
                      return (
                        <tr key={h._id}>
                          <td style={{ fontWeight: 600, minWidth: 180 }}>{h.name}</td>
                          {BLOOD_GROUPS.map(g => {
                            const key = `${h._id}-${g}`;
                            const isEditing = editing?.hospitalId === h._id && editing?.bloodGroup === g;
                            const units = h.bloodInventory?.[g] || 0;
                            return (
                              <td key={g} style={{ textAlign: 'center', cursor: 'pointer' }} onClick={() => !isEditing && startEdit(h._id, g, units)}>
                                {isEditing ? (
                                  <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
                                    <input type="number" min="0" value={editing.units}
                                      onChange={e => setEditing({ ...editing, units: e.target.value })}
                                      style={{ width: 60, padding: '4px 6px', border: '2px solid #e53e3e', borderRadius: 6, textAlign: 'center', fontSize: 13 }}
                                      autoFocus onKeyDown={e => e.key === 'Enter' && saveUnits()} />
                                    <button className="btn btn-green btn-sm" onClick={saveUnits} disabled={savingKey === key} style={{ padding: '4px 8px' }}>✓</button>
                                    <button className="btn btn-outline btn-sm" onClick={() => setEditing(null)} style={{ padding: '4px 8px' }}>✕</button>
                                  </div>
                                ) : (
                                  <span style={{ fontWeight: 700, color: units > 0 ? '#276749' : '#9b2c2c', background: units > 0 ? '#f0fff4' : '#fff5f5', padding: '4px 10px', borderRadius: 6, cursor: 'pointer', fontSize: 14, display: 'inline-block', minWidth: 40 }}>
                                    {units}
                                  </span>
                                )}
                              </td>
                            );
                          })}
                          <td style={{ fontWeight: 800, color: '#0f172a' }}>{total}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
