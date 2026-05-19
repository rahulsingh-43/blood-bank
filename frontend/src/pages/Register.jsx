import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLang } from '../context/LanguageContext';
import { api } from '../utils/api';

const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

export default function Register() {
  const { login } = useAuth();
  const { t, lang, switchLang } = useLang();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', mobile: '', password: '', bloodGroup: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handle = async (e) => {
    e.preventDefault();
    setError(''); setLoading(true);
    try {
      const res = await api.register(form);
      const data = await res.json();
      if (!res.ok) { setError(data.message); return; }
      login(data.token, data.user);
      navigate('/');
    } catch { setError(t('error')); }
    finally { setLoading(false); }
  };

  return (
    <div className="form-page">
      <div className="form-logo-area">
        <span className="form-logo-icon">🩸</span>
        <div className="form-logo-name">{t('appName')}</div>
        <div className="form-logo-sub">{t('appTagline')}</div>
      </div>

      <div className="form-card">
        <div style={{ display:'flex', justifyContent:'flex-end', marginBottom:16 }}>
          <div className="lang-switcher" style={{ background:'#f1f5f9', border:'1px solid #e2e8f0' }}>
            <button className={`lang-btn ${lang==='en'?'active':''}`} style={lang==='en'?{background:'#e53e3e',color:'white'}:{color:'#64748b'}} onClick={() => switchLang('en')}>EN</button>
            <button className={`lang-btn ${lang==='hi'?'active':''}`} style={lang==='hi'?{background:'#e53e3e',color:'white'}:{color:'#64748b'}} onClick={() => switchLang('hi')}>हिं</button>
          </div>
        </div>

        <h1 className="form-title">{t('createAccount')} ✨</h1>
        <p className="form-subtitle">Join {t('appName')} — {t('appTagline')}</p>

        {error && <div className="error-msg">⚠️ {error}</div>}

        <form onSubmit={handle}>
          <div className="form-group">
            <label className="form-label">👤 {t('name')}</label>
            <input className="form-input" type="text" placeholder="Your full name"
              value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
          </div>
          <div className="form-group">
            <label className="form-label">📱 {t('mobile')}</label>
            <input className="form-input" type="tel" placeholder="10-digit mobile number"
              value={form.mobile} onChange={e => setForm({...form, mobile: e.target.value})} required />
          </div>
          <div className="form-group">
            <label className="form-label">🔒 {t('password')}</label>
            <input className="form-input" type="password" placeholder="Create a password"
              value={form.password} onChange={e => setForm({...form, password: e.target.value})} required />
          </div>
          <div className="form-group">
            <label className="form-label">🩸 {t('bloodGroup')} (optional)</label>
            <select className="form-select" value={form.bloodGroup} onChange={e => setForm({...form, bloodGroup: e.target.value})}>
              <option value="">{t('selectBloodGroup')}</option>
              {BLOOD_GROUPS.map(g => <option key={g} value={g}>{g}</option>)}
            </select>
          </div>
          <button className="btn-primary" type="submit" disabled={loading}>
            {loading ? t('loading') : t('register')}
          </button>
        </form>

        <div className="form-switch">
          {t('hasAccount')}{' '}
          <button onClick={() => navigate('/login')}>{t('login')}</button>
        </div>
      </div>
    </div>
  );
}
