import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const API_BASE = 'http://localhost:5000/api';

export default function AdminLogin() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ mobile: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handle = async (e) => {
    e.preventDefault();
    setError(''); setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/auth/admin/login`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (!res.ok) { setError(data.message); return; }
      localStorage.setItem('admin_token', data.token);
      localStorage.setItem('admin_user', JSON.stringify(data.user));
      navigate('/dashboard');
    } catch { setError('Server error. Please try again.'); }
    finally { setLoading(false); }
  };

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
      <div style={{ width: '100%', maxWidth: 420 }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: 32, color: 'white' }}>
          <div style={{ fontSize: 56, marginBottom: 12 }}>🩸</div>
          <div style={{ fontFamily: 'Poppins,sans-serif', fontSize: 28, fontWeight: 800, letterSpacing: -0.5 }}>Local Blood</div>
          <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.5)', marginTop: 4 }}>Admin Control Panel</div>
        </div>

        {/* Card */}
        <div style={{ background: 'white', borderRadius: 20, padding: '32px 28px', boxShadow: '0 24px 60px rgba(0,0,0,0.3)' }}>
          <h1 style={{ fontFamily: 'Poppins,sans-serif', fontSize: 22, fontWeight: 700, marginBottom: 6 }}>Admin Login</h1>
          <p style={{ fontSize: 13, color: '#64748b', marginBottom: 24 }}>Secure access to Local Blood Admin Panel</p>

          {error && (
            <div style={{ background: '#fff5f5', border: '1px solid #fed7d7', color: '#c53030', borderRadius: 10, padding: '10px 14px', fontSize: 13, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
              ⚠️ {error}
            </div>
          )}

          <form onSubmit={handle}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#334155', marginBottom: 6 }}>📱 Mobile Number</label>
              <input style={{ width: '100%', padding: '12px 16px', border: '2px solid #e2e8f0', borderRadius: 10, fontSize: 15, fontFamily: 'Inter,sans-serif', outline: 'none', boxSizing: 'border-box' }}
                type="tel" placeholder="Admin mobile number"
                value={form.mobile} onChange={e => setForm({ ...form, mobile: e.target.value })} required />
            </div>
            <div style={{ marginBottom: 20 }}>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#334155', marginBottom: 6 }}>🔒 Password</label>
              <input style={{ width: '100%', padding: '12px 16px', border: '2px solid #e2e8f0', borderRadius: 10, fontSize: 15, fontFamily: 'Inter,sans-serif', outline: 'none', boxSizing: 'border-box' }}
                type="password" placeholder="Admin password"
                value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} required />
            </div>
            <button type="submit" disabled={loading}
              style={{ width: '100%', padding: 14, background: 'linear-gradient(135deg,#e53e3e,#c53030)', color: 'white', border: 'none', borderRadius: 10, fontSize: 16, fontWeight: 700, cursor: 'pointer', fontFamily: 'Inter,sans-serif', transition: 'all 0.2s' }}>
              {loading ? '⏳ Logging in...' : '🔐 Login as Admin'}
            </button>
          </form>

          <div style={{ marginTop: 20, textAlign: 'center', fontSize: 13, color: '#64748b' }}>
            New administrator?{' '}
            <button onClick={() => navigate('/register')} style={{ background: 'none', border: 'none', color: '#e53e3e', fontWeight: 700, cursor: 'pointer', padding: 0 }}>
              Register here
            </button>
          </div>

          <div style={{ marginTop: 16, padding: '12px 16px', background: '#f8fafc', borderRadius: 10, fontSize: 12, color: '#64748b', textAlign: 'center' }}>
            Default: <strong>9999999999</strong> / <strong>admin123</strong>
          </div>
        </div>
      </div>
    </div>
  );
}
