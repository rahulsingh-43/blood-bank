import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useLang } from '../context/LanguageContext';
import { api } from '../utils/api';

const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

export default function NeedBlood() {
  const { user, token } = useAuth();
  const { t } = useLang();
  const [hospitals, setHospitals] = useState([]);
  const [requests, setRequests] = useState([]);
  const [tab, setTab] = useState('form');
  const [form, setForm] = useState({
    patientName: '', bloodGroup: '', units: 1,
    hospital: '', contactNumber: user?.mobile || '', urgency: 'normal', notes: ''
  });
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState({ type: '', text: '' });

  useEffect(() => {
    api.getHospitals().then(r => r.json()).then(setHospitals);
    api.getMyRequests(token).then(r => r.json()).then(data => Array.isArray(data) && setRequests(data));
  }, [token]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true); setMsg({ type: '', text: '' });
    try {
      const res = await api.submitRequest(token, form);
      const data = await res.json();
      if (!res.ok) { setMsg({ type: 'error', text: data.message }); return; }
      setMsg({ type: 'success', text: t('success') + ' — ' + t('submitRequest') });
      setForm({ patientName: '', bloodGroup: '', units: 1, hospital: '', contactNumber: user?.mobile || '', urgency: 'normal', notes: '' });
      // Refresh requests
      api.getMyRequests(token).then(r => r.json()).then(d => Array.isArray(d) && setRequests(d));
    } catch { setMsg({ type: 'error', text: t('error') }); }
    finally { setLoading(false); }
  };

  return (
    <div className="responsive-container">
      <div style={{ background: 'linear-gradient(135deg,#e53e3e,#9b2c2c)', padding: '20px 16px', color: 'white' }}>
        <div style={{ fontSize: 32, marginBottom: 4 }}>
          <svg width="48" height="48" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="50" cy="18" r="14" stroke="white" strokeWidth="5" fill="none"/>
            <line x1="50" y1="10" x2="50" y2="26" stroke="white" strokeWidth="5" strokeLinecap="round"/>
            <line x1="42" y1="18" x2="58" y2="18" stroke="white" strokeWidth="5" strokeLinecap="round"/>
            <path d="M22 42 C14 50 10 62 12 72 C14 76 20 80 28 82 C34 84 40 84 50 84" stroke="white" strokeWidth="5" strokeLinecap="round" fill="none"/>
            <path d="M78 42 C86 50 90 62 88 72 C86 76 80 80 72 82 C66 84 60 84 50 84" stroke="white" strokeWidth="5" strokeLinecap="round" fill="none"/>
            <path d="M22 42 C18 38 16 44 20 46" stroke="white" strokeWidth="4" strokeLinecap="round" fill="none"/>
            <path d="M26 38 C22 34 18 40 22 43" stroke="white" strokeWidth="4" strokeLinecap="round" fill="none"/>
            <path d="M78 42 C82 38 84 44 80 46" stroke="white" strokeWidth="4" strokeLinecap="round" fill="none"/>
            <path d="M74 38 C78 34 82 40 78 43" stroke="white" strokeWidth="4" strokeLinecap="round" fill="none"/>
            <path d="M50 36 C44 44 38 54 38 62 C38 70 43.6 76 50 76 C56.4 76 62 70 62 62 C62 54 56 44 50 36Z" fill="white" opacity="0.9"/>
          </svg>
        </div>
        <div style={{ fontFamily: 'Poppins,sans-serif', fontSize: 20, fontWeight: 700 }}>{t('needBlood')}</div>
        <div style={{ fontSize: 13, opacity: 0.8, marginTop: 4 }}>Submit a blood requirement request</div>
      </div>

      <div className="tabs" style={{ marginTop: 16 }}>
        <button className={`tab-btn ${tab === 'form' ? 'active' : ''}`} onClick={() => setTab('form')}>📝 New Request</button>
        <button className={`tab-btn ${tab === 'history' ? 'active' : ''}`} onClick={() => setTab('history')}>📋 {t('myRequests')}</button>
      </div>

      {tab === 'form' ? (
        <div style={{ padding: '0 16px 20px' }}>
          {msg.text && (
            <div className={msg.type === 'error' ? 'error-msg' : 'success-msg'}>
              {msg.type === 'error' ? '⚠️' : '✅'} {msg.text}
            </div>
          )}
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">👤 {t('patientName')}</label>
              <input className="form-input" placeholder="Patient's full name"
                value={form.patientName} onChange={e => setForm({ ...form, patientName: e.target.value })} required />
            </div>
            <div className="form-group">
              <label className="form-label">🩸 {t('bloodGroup')}</label>
              <select className="form-select" value={form.bloodGroup}
                onChange={e => setForm({ ...form, bloodGroup: e.target.value })} required>
                <option value="">{t('selectBloodGroup')}</option>
                {BLOOD_GROUPS.map(g => <option key={g} value={g}>{g}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">🏥 {t('selectHospital')}</label>
              <select className="form-select" value={form.hospital}
                onChange={e => setForm({ ...form, hospital: e.target.value })} required>
                <option value="">{t('selectHospital')}</option>
                {hospitals.map(h => <option key={h._id} value={h._id}>{h.name}</option>)}
              </select>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <div className="form-group">
                <label className="form-label">💉 {t('requiredUnits')}</label>
                <input className="form-input" type="number" min="1" max="20"
                  value={form.units} onChange={e => setForm({ ...form, units: +e.target.value })} required />
              </div>
              <div className="form-group">
                <label className="form-label">⚡ {t('urgency')}</label>
                <select className="form-select" value={form.urgency}
                  onChange={e => setForm({ ...form, urgency: e.target.value })}>
                  <option value="normal">{t('normal')}</option>
                  <option value="urgent">{t('urgent')}</option>
                  <option value="critical">{t('critical')}</option>
                </select>
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">📞 {t('contactNumber')}</label>
              <input className="form-input" type="tel" placeholder="Contact number"
                value={form.contactNumber} onChange={e => setForm({ ...form, contactNumber: e.target.value })} required />
            </div>
            <div className="form-group">
              <label className="form-label">📝 {t('notes')}</label>
              <input className="form-input" placeholder="Additional notes..."
                value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} />
            </div>
            <button className="btn-primary" type="submit" disabled={loading}>
              {loading ? t('loading') : '🆘 ' + t('submitRequest')}
            </button>
          </form>
        </div>
      ) : (
        <div style={{ padding: '0 16px 20px' }}>
          {requests.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">📋</div>
              <div className="empty-state-text">{t('noRequests')}</div>
            </div>
          ) : (
            requests.map(r => (
              <div key={r._id} className="request-item">
                <div className="request-header">
                  <div>
                    <span className="request-blood">{r.bloodGroup}</span>
                    <div style={{ fontSize: 13, fontWeight: 600, marginTop: 2 }}>{r.patientName}</div>
                    <div className="request-hospital">🏥 {r.hospital?.name}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <span className={`status-pill ${r.status}`}>{t(r.status)}</span>
                    <div style={{ marginTop: 4 }}><span className={`status-pill ${r.urgency}`}>{t(r.urgency)}</span></div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 12, fontSize: 12, color: '#64748b', marginTop: 6 }}>
                  <span>💉 {r.units} units</span>
                  <span>📞 {r.contactNumber}</span>
                  <span className="request-date">{new Date(r.createdAt).toLocaleDateString('en-IN')}</span>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
