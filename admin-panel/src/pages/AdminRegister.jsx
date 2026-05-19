import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const API_BASE = 'http://localhost:5000/api';

export default function AdminRegister() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', mobile: '', password: '', adminSecret: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handle = async (e) => {
    e.preventDefault();
    setError(''); setSuccess(''); setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/auth/admin/register`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (!res.ok) { setError(data.message); return; }
      
      setSuccess('Admin registered successfully! Redirecting...');
      setTimeout(() => {
        navigate('/login');
      }, 2000);
    } catch { setError('Server error. Please try again.'); }
    finally { setLoading(false); }
  };

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
      <div style={{ width: '100%', maxWidth: 440 }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: 24, color: 'white' }}>
          <div style={{ fontSize: 50, marginBottom: 8 }}>🩸</div>
          <div style={{ fontFamily: 'Poppins,sans-serif', fontSize: 28, fontWeight: 800, letterSpacing: -0.5 }}>Local Blood</div>
          <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)', marginTop: 4 }}>Admin Control Panel</div>
        </div>

        {/* Card */}
        <div style={{ background: 'white', borderRadius: 20, padding: '32px 28px', boxShadow: '0 24px 60px rgba(0,0,0,0.3)' }}>
          <h1 style={{ fontFamily: 'Poppins,sans-serif', fontSize: 22, fontWeight: 700, marginBottom: 6 }}>Admin Registration</h1>
          <p style={{ fontSize: 13, color: '#64748b', marginBottom: 24 }}>Create a new administrative account</p>

          {error && (
            <div style={{ background: '#fff5f5', border: '1px solid #fed7d7', color: '#c53030', borderRadius: 10, padding: '10px 14px', fontSize: 13, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
              ⚠️ {error}
            </div>
          )}

          {success && (
            <div style={{ background: '#f0fff4', border: '1px solid #9ae6b4', color: '#276749', borderRadius: 10, padding: '10px 14px', fontSize: 13, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
              ✅ {success}
            </div>
          )}

          <form onSubmit={handle}>
            <div style={{ marginBottom: 14 }}>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#334155', marginBottom: 6 }}>👤 Full Name</label>
              <input style={{ width: '100%', padding: '11px 14px', border: '2px solid #e2e8f0', borderRadius: 10, fontSize: 14, fontFamily: 'Inter,sans-serif', outline: 'none', boxSizing: 'border-box' }}
                type="text" placeholder="Your name"
                value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
            </div>
            
            <div style={{ marginBottom: 14 }}>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#334155', marginBottom: 6 }}>📱 Mobile Number</label>
              <input style={{ width: '100%', padding: '11px 14px', border: '2px solid #e2e8f0', borderRadius: 10, fontSize: 14, fontFamily: 'Inter,sans-serif', outline: 'none', boxSizing: 'border-box' }}
                type="tel" placeholder="Mobile number"
                value={form.mobile} onChange={e => setForm({ ...form, mobile: e.target.value })} required />
            </div>

            <div style={{ marginBottom: 14 }}>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#334155', marginBottom: 6 }}>🔒 Password</label>
              <input style={{ width: '100%', padding: '11px 14px', border: '2px solid #e2e8f0', borderRadius: 10, fontSize: 14, fontFamily: 'Inter,sans-serif', outline: 'none', boxSizing: 'border-box' }}
                type="password" placeholder="Choose password"
                value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} required />
            </div>

            <div style={{ marginBottom: 20 }}>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#334155', marginBottom: 6 }}>🔑 Admin Secret Key</label>
              <input style={{ width: '100%', padding: '11px 14px', border: '2px solid #e53e3e', borderRadius: 10, fontSize: 14, fontFamily: 'Inter,sans-serif', outline: 'none', boxSizing: 'border-box' }}
                type="password" placeholder="Enter system admin secret key"
                value={form.adminSecret} onChange={e => setForm({ ...form, adminSecret: e.target.value })} required />
            </div>

            <button type="submit" disabled={loading}
              style={{ width: '100%', padding: 13, background: 'linear-gradient(135deg,#e53e3e,#c53030)', color: 'white', border: 'none', borderRadius: 10, fontSize: 15, fontWeight: 700, cursor: 'pointer', fontFamily: 'Inter,sans-serif', transition: 'all 0.2s' }}>
              {loading ? '⏳ Registering...' : '📝 Register Admin'}
            </button>
          </form>

          <div style={{ marginTop: 20, textAlign: 'center', fontSize: 13, color: '#64748b' }}>
            Already have an admin account?{' '}
            <button onClick={() => navigate('/login')} style={{ background: 'none', border: 'none', color: '#e53e3e', fontWeight: 700, cursor: 'pointer', padding: 0 }}>
              Login here
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
