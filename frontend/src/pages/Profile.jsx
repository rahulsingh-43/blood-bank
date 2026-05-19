import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLang } from '../context/LanguageContext';
import { api } from '../utils/api';

const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

export default function Profile() {
  const { user, token, logout, updateUser } = useAuth();
  const { t, lang, switchLang } = useLang();
  const navigate = useNavigate();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ name: user?.name || '', bloodGroup: user?.bloodGroup || '', address: user?.address || '', isDonor: user?.isDonor || false });
  const [msg, setMsg] = useState({ type: '', text: '' });
  const [saving, setSaving] = useState(false);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true); setMsg({ type: '', text: '' });
    try {
      const res = await api.updateProfile(token, form);
      const data = await res.json();
      if (!res.ok) { setMsg({ type: 'error', text: data.message }); return; }
      updateUser(data);
      setEditing(false);
      setMsg({ type: 'success', text: 'Profile updated!' });
    } catch { setMsg({ type: 'error', text: t('error') }); }
    finally { setSaving(false); }
  };

  const handleLogout = () => { logout(); navigate('/login'); };

  return (
    <div className="responsive-container">
      {/* Profile Header */}
      <div className="profile-header">
        <div className="profile-avatar">
          {user?.name?.[0]?.toUpperCase() || '👤'}
        </div>
        <div className="profile-name-display">{user?.name}</div>
        <div style={{ fontSize: 13, opacity: 0.8, marginTop: 2 }}>📱 {user?.mobile}</div>
        {user?.bloodGroup && (
          <div className="profile-blood-badge">🩸 {user.bloodGroup}</div>
        )}
        {user?.isDonor && (
          <div style={{ marginTop: 8, display: 'inline-block', background: 'rgba(255,255,255,0.2)', padding: '3px 12px', borderRadius: 20, fontSize: 12 }}>
            🏆 {t('donor')}
          </div>
        )}
      </div>

      <div className="profile-body">
        {/* Language Toggle */}
        <div className="profile-card">
          <div className="profile-card-title">🌐 {t('language')}</div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button onClick={() => switchLang('en')}
              style={{ flex: 1, padding: '10px', borderRadius: 10, border: `2px solid ${lang === 'en' ? '#e53e3e' : '#e2e8f0'}`, background: lang === 'en' ? '#fff5f5' : 'white', color: lang === 'en' ? '#e53e3e' : '#64748b', fontWeight: 700, cursor: 'pointer', fontSize: 14, transition: 'all 0.2s' }}>
              🇬🇧 English
            </button>
            <button onClick={() => switchLang('hi')}
              style={{ flex: 1, padding: '10px', borderRadius: 10, border: `2px solid ${lang === 'hi' ? '#e53e3e' : '#e2e8f0'}`, background: lang === 'hi' ? '#fff5f5' : 'white', color: lang === 'hi' ? '#e53e3e' : '#64748b', fontWeight: 700, cursor: 'pointer', fontSize: 14, transition: 'all 0.2s' }}>
              🇮🇳 हिंदी
            </button>
          </div>
        </div>

        {/* Edit Profile */}
        {msg.text && (
          <div className={msg.type === 'error' ? 'error-msg' : 'success-msg'}>
            {msg.type === 'error' ? '⚠️' : '✅'} {msg.text}
          </div>
        )}

        <div className="profile-card">
          <div className="profile-card-title">
            ✏️ {t('editProfile')}
            <button onClick={() => setEditing(!editing)}
              style={{ marginLeft: 'auto', fontSize: 12, color: '#e53e3e', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 700 }}>
              {editing ? 'Cancel' : 'Edit'}
            </button>
          </div>

          {editing ? (
            <form onSubmit={handleSave}>
              <div className="form-group">
                <label className="form-label">👤 {t('name')}</label>
                <input className="form-input" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
              </div>
              <div className="form-group">
                <label className="form-label">🩸 {t('bloodGroup')}</label>
                <select className="form-select" value={form.bloodGroup} onChange={e => setForm({ ...form, bloodGroup: e.target.value })}>
                  <option value="">{t('selectBloodGroup')}</option>
                  {BLOOD_GROUPS.map(g => <option key={g} value={g}>{g}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">📍 {t('address')}</label>
                <input className="form-input" placeholder="Your address..." value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} />
              </div>
              <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <input type="checkbox" id="isDonor" checked={form.isDonor}
                  onChange={e => setForm({ ...form, isDonor: e.target.checked })}
                  style={{ width: 18, height: 18, accentColor: '#e53e3e' }} />
                <label htmlFor="isDonor" style={{ fontSize: 14, fontWeight: 600, color: '#334155', cursor: 'pointer' }}>
                  🏆 Register as Blood Donor
                </label>
              </div>
              <button className="btn-primary" type="submit" disabled={saving}>
                {saving ? t('loading') : t('saveProfile')}
              </button>
            </form>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {[
                ['👤 ' + t('name'), user?.name],
                ['📱 ' + t('mobile'), user?.mobile],
                ['🩸 ' + t('bloodGroup'), user?.bloodGroup || '—'],
                ['📍 ' + t('address'), user?.address || '—'],
                ['🏆 Donor', user?.isDonor ? t('donor') : t('notDonor')],
              ].map(([label, val]) => (
                <div key={label} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, padding: '8px 0', borderBottom: '1px solid #f1f5f9' }}>
                  <span style={{ color: '#64748b', fontWeight: 500 }}>{label}</span>
                  <span style={{ fontWeight: 700, color: '#0f172a' }}>{val}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Logout */}
        <button onClick={handleLogout}
          style={{ width: '100%', padding: '14px', background: '#fff5f5', color: '#e53e3e', border: '2px solid #fed7d7', borderRadius: 12, fontSize: 15, fontWeight: 700, cursor: 'pointer', transition: 'all 0.2s', fontFamily: 'Inter,sans-serif' }}>
          🚪 {t('logout')}
        </button>
      </div>
    </div>
  );
}
