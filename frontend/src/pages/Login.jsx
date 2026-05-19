import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLang } from '../context/LanguageContext';
import { api } from '../utils/api';

export default function Login() {
  const { login } = useAuth();
  const { t, lang, switchLang } = useLang();
  const navigate = useNavigate();
  const [form, setForm] = useState({ mobile: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handle = async (e) => {
    e.preventDefault();
    setError(''); setLoading(true);
    try {
      const res = await api.login(form);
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

        <h1 className="form-title">{t('welcomeBack')} 👋</h1>
        <p className="form-subtitle">{t('login')} to {t('appName')}</p>

        {error && <div className="error-msg">⚠️ {error}</div>}

        <form onSubmit={handle}>
          <div className="form-group">
            <label className="form-label">📱 {t('mobile')}</label>
            <input className="form-input" type="tel" placeholder="10-digit mobile number"
              value={form.mobile} onChange={e => setForm({...form, mobile: e.target.value})} required />
          </div>
          <div className="form-group">
            <label className="form-label">🔒 {t('password')}</label>
            <input className="form-input" type="password" placeholder="Enter password"
              value={form.password} onChange={e => setForm({...form, password: e.target.value})} required />
          </div>
          <button className="btn-primary" type="submit" disabled={loading}>
            {loading ? t('loading') : t('login')}
          </button>
        </form>

        <div className="form-switch">
          {t('noAccount')}{' '}
          <button onClick={() => navigate('/register')}>{t('register')}</button>
        </div>
      </div>
    </div>
  );
}
