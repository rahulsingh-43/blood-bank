import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useLang } from '../context/LanguageContext';
import { api } from '../utils/api';

const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

export default function DonateBlood() {
  const { user, token } = useAuth();
  const { t } = useLang();
  const [hospitals, setHospitals] = useState([]);
  const [donations, setDonations] = useState([]);
  const [tab, setTab] = useState('form');
  const [form, setForm] = useState({
    hospital: '', bloodGroup: user?.bloodGroup || '', scheduledDate: '', notes: ''
  });
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState({ type: '', text: '' });

  useEffect(() => {
    api.getHospitals().then(r => r.json()).then(setHospitals);
    api.getMyDonations(token).then(r => r.json()).then(data => Array.isArray(data) && setDonations(data));
  }, [token]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true); setMsg({ type: '', text: '' });
    try {
      const res = await api.scheduleDonation(token, form);
      const data = await res.json();
      if (!res.ok) { setMsg({ type: 'error', text: data.message }); return; }
      setMsg({ type: 'success', text: '✅ Donation scheduled successfully!' });
      setForm({ hospital: '', bloodGroup: user?.bloodGroup || '', scheduledDate: '', notes: '' });
      api.getMyDonations(token).then(r => r.json()).then(d => Array.isArray(d) && setDonations(d));
    } catch { setMsg({ type: 'error', text: t('error') }); }
    finally { setLoading(false); }
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="responsive-container">
      <div style={{ background: 'linear-gradient(135deg,#276749,#22543d)', padding: '20px 16px', color: 'white' }}>
        <div style={{ fontSize: 32, marginBottom: 4 }}>💉</div>
        <div style={{ fontFamily: 'Poppins,sans-serif', fontSize: 20, fontWeight: 700 }}>{t('donateBlood')}</div>
        <div style={{ fontSize: 13, opacity: 0.8, marginTop: 4 }}>Schedule your blood donation appointment</div>
      </div>

      {/* Donor info card */}
      <div style={{ margin: '16px', background: '#f0fff4', border: '1.5px solid #9ae6b4', borderRadius: 12, padding: '14px 16px', display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ fontSize: 32 }}>🏆</div>
        <div>
          <div style={{ fontWeight: 700, color: '#276749', fontSize: 14 }}>Why Donate Blood?</div>
          <div style={{ fontSize: 12, color: '#38a169', marginTop: 2 }}>One donation can save up to 3 lives. You can donate every 3 months.</div>
        </div>
      </div>

      <div className="tabs">
        <button className={`tab-btn ${tab === 'form' ? 'active' : ''}`} onClick={() => setTab('form')}>📅 Schedule</button>
        <button className={`tab-btn ${tab === 'history' ? 'active' : ''}`} onClick={() => setTab('history')}>📋 {t('myDonations')}</button>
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
              <label className="form-label">🏥 {t('selectHospital')}</label>
              <select className="form-select" value={form.hospital}
                onChange={e => setForm({ ...form, hospital: e.target.value })} required>
                <option value="">{t('selectHospital')}</option>
                {hospitals.map(h => <option key={h._id} value={h._id}>{h.name}</option>)}
              </select>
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
              <label className="form-label">📅 {t('donationDate')}</label>
              <input className="form-input" type="date" min={today}
                value={form.scheduledDate} onChange={e => setForm({ ...form, scheduledDate: e.target.value })} required />
            </div>
            <div className="form-group">
              <label className="form-label">📝 {t('notes')}</label>
              <input className="form-input" placeholder="Any health conditions or notes..."
                value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} />
            </div>
            <button className="btn-primary" type="submit" disabled={loading}
              style={{ background: 'linear-gradient(135deg,#276749,#22543d)' }}>
              {loading ? t('loading') : '💉 ' + t('scheduleDonation')}
            </button>
          </form>
        </div>
      ) : (
        <div style={{ padding: '0 16px 20px' }}>
          {donations.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">💉</div>
              <div className="empty-state-text">{t('noDonations')}</div>
            </div>
          ) : (
            donations.map(d => (
              <div key={d._id} className="request-item">
                <div className="request-header">
                  <div>
                    <span className="request-blood" style={{ color: '#276749' }}>{d.bloodGroup}</span>
                    <div className="request-hospital">🏥 {d.hospital?.name}</div>
                    <div style={{ fontSize: 12, color: '#64748b', marginTop: 4 }}>
                      📅 {new Date(d.scheduledDate).toLocaleDateString('en-IN')}
                    </div>
                  </div>
                  <span className={`status-pill ${d.status}`}>{t(d.status)}</span>
                </div>
                {d.notes && <div style={{ fontSize: 12, color: '#64748b', marginTop: 6 }}>📝 {d.notes}</div>}
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
