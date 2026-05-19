import React, { useState, useEffect } from 'react';
import { useLang } from '../context/LanguageContext';
import { api } from '../utils/api';

const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

export default function Hospitals() {
  const { t } = useLang();
  const [hospitals, setHospitals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filterGroup, setFilterGroup] = useState('');

  useEffect(() => {
    api.getHospitals()
      .then(r => r.json())
      .then(data => { setHospitals(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  const filtered = hospitals.filter(h => {
    const matchName = h.name.toLowerCase().includes(search.toLowerCase());
    const matchGroup = filterGroup ? (h.bloodInventory?.[filterGroup] || 0) > 0 : true;
    return matchName && matchGroup;
  });

  if (loading) return <div className="loading-screen"><div className="spinner"/><p>{t('loading')}</p></div>;

  return (
    <div className="responsive-container">
      {/* Search & Filter */}
      <div style={{ padding: '16px 16px 0' }}>
        <input className="form-input" type="text" placeholder="🔍 Search hospital..."
          value={search} onChange={e => setSearch(e.target.value)}
          style={{ marginBottom: 10 }} />
        <select className="form-select" value={filterGroup} onChange={e => setFilterGroup(e.target.value)}>
          <option value="">🩸 All Blood Groups</option>
          {BLOOD_GROUPS.map(g => <option key={g} value={g}>{g} Available</option>)}
        </select>
      </div>

      <div className="section-header">
        <span className="section-title">🏥 {t('districtHospitals')}</span>
        <span className="section-badge">{filtered.length}</span>
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">🏥</div>
          <div className="empty-state-text">No hospitals found</div>
        </div>
      ) : (
        <div className="hospital-list">
          {filtered.map(h => (
            <div key={h._id} className="hospital-card">
              <div className="hospital-name">
                <span>🏥</span> {h.name}
              </div>
              <div className="hospital-meta">
                <div className="hospital-meta-row">
                  <span>📍</span><span>{h.address}</span>
                </div>
                <div className="hospital-meta-row">
                  <span>📞</span>
                  <a href={`tel:${h.phone}`} style={{ color: '#e53e3e', fontWeight: 600, textDecoration: 'none' }}>
                    {h.phone}
                  </a>
                </div>
              </div>

              <div style={{ fontSize: 12, fontWeight: 700, color: '#334155', marginBottom: 6 }}>
                🩸 {t('bloodAvailability')}
              </div>
              <div className="hospital-blood-grid">
                {BLOOD_GROUPS.map(g => {
                  const units = h.bloodInventory?.[g] || 0;
                  return (
                    <div key={g} className={`hosp-blood-pill ${units > 0 ? 'has' : ''}`}>
                      <div className="hosp-blood-group">{g}</div>
                      <div className="hosp-blood-units">{units > 0 ? `${units}u` : '—'}</div>
                    </div>
                  );
                })}
              </div>

              <a href={`tel:${h.phone}`}
                style={{ display: 'block', marginTop: 12, textAlign: 'center', padding: '8px', background: '#fff5f5', borderRadius: 8, color: '#e53e3e', fontSize: 13, fontWeight: 700, textDecoration: 'none', border: '1px solid #fed7d7' }}>
                📞 {t('contactUs')}
              </a>
            </div>
          ))}
        </div>
      )}
      <div style={{ height: 20 }} />
    </div>
  );
}
