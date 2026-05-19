import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLang } from '../context/LanguageContext';
import { api } from '../utils/api';

const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

const bgColors = {
  'A+': '#fff5f5', 'A-': '#fff5f5',
  'B+': '#fffaf0', 'B-': '#fffaf0',
  'AB+': '#faf5ff', 'AB-': '#faf5ff',
  'O+': '#f0fff4', 'O-': '#f0fff4',
};

export default function Home() {
  const { user } = useAuth();
  const { t, lang } = useLang();
  const navigate = useNavigate();
  const [summary, setSummary] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getDistrictSummary()
      .then(r => r.json())
      .then(data => { setSummary(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  const totalUnits = Object.values(summary).reduce((a, b) => a + b, 0);

  return (
    <div className="home-layout-container">
      {/* Restored Premium Hero Greeting Card */}
      <div className="hero-banner" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ flex: 1, zIndex: 2 }}>
          <div className="hero-greeting">👋 {lang === 'hi' ? 'नमस्ते' : 'Hello'},</div>
          <div className="hero-name">{user?.name || 'Guest'}</div>
          <div className="hero-tagline">
            {lang === 'hi'
              ? `जिले में कुल ${totalUnits} यूनिट रक्त उपलब्ध है`
              : `${totalUnits} units of blood available in your district`}
          </div>
        </div>
        
        {/* Beautiful high-fidelity SVG glossy blood drop on the right */}
        <div style={{ marginLeft: 16, flexShrink: 0, zIndex: 2, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg width="80" height="80" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ filter: 'drop-shadow(0 8px 16px rgba(0,0,0,0.15))' }}>
            <defs>
              <linearGradient id="bloodGloss" x1="50" y1="20" x2="50" y2="85" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#ffb3b3" />
                <stop offset="35%" stopColor="#f56565" />
                <stop offset="100%" stopColor="#9b2c2c" />
              </linearGradient>
              <filter id="softGlow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="5" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>
            {/* Outer soft glow drop shape */}
            <path d="M50 18 C38 33 22 52 22 68 C22 83 34.5 90 50 90 C65.5 90 78 83 78 68 C78 52 62 33 50 18Z" fill="white" opacity="0.15" filter="url(#softGlow)" />
            {/* Core red drop with glossy gradient */}
            <path d="M50 20 C40 35 25 54 25 68 C25 81 36.2 88 50 88 C63.8 88 75 81 75 68 C75 54 60 35 50 20Z" fill="url(#bloodGloss)" />
            {/* Glossy edge highlight */}
            <path d="M38 36 C34 44 29 54 29 62 C29 63.5 30.5 64 31.5 62 C32.5 60 36 50 40 42 C41 40 40 37 38 36Z" fill="white" opacity="0.45" />
            {/* Nested medical cross detail */}
            <line x1="50" y1="52" x2="50" y2="66" stroke="white" strokeWidth="4.5" strokeLinecap="round" opacity="0.3" />
            <line x1="43" y1="59" x2="57" y2="59" stroke="white" strokeWidth="4.5" strokeLinecap="round" opacity="0.3" />
          </svg>
        </div>
      </div>

      <div className="desktop-columns-container">
        
        {/* Right Column for Actions & CTA (first on mobile for priority, second on desktop) */}
        <div className="desktop-col-sidebar">
          {/* Quick Actions */}
          <div className="section-header">
            <span className="section-title">⚡ {lang === 'hi' ? 'त्वरित कार्य' : 'Quick Actions'}</span>
          </div>
          <div className="quick-actions">
            <button className="quick-action-btn need" onClick={() => navigate('/need-blood')}>
              <span className="quick-action-icon">
                <svg width="48" height="48" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="50" cy="18" r="14" stroke="#c53030" strokeWidth="5" fill="none"/>
                  <line x1="50" y1="10" x2="50" y2="26" stroke="#c53030" strokeWidth="5" strokeLinecap="round"/>
                  <line x1="42" y1="18" x2="58" y2="18" stroke="#c53030" strokeWidth="5" strokeLinecap="round"/>
                  <path d="M22 42 C14 50 10 62 12 72 C14 76 20 80 28 82 C34 84 40 84 50 84" stroke="#c53030" strokeWidth="5" strokeLinecap="round" fill="none"/>
                  <path d="M78 42 C86 50 90 62 88 72 C86 76 80 80 72 82 C66 84 60 84 50 84" stroke="#c53030" strokeWidth="5" strokeLinecap="round" fill="none"/>
                  <path d="M22 42 C18 38 16 44 20 46" stroke="#c53030" strokeWidth="4" strokeLinecap="round" fill="none"/>
                  <path d="M26 38 C22 34 18 40 22 43" stroke="#c53030" strokeWidth="4" strokeLinecap="round" fill="none"/>
                  <path d="M78 42 C82 38 84 44 80 46" stroke="#c53030" strokeWidth="4" strokeLinecap="round" fill="none"/>
                  <path d="M74 38 C78 34 82 40 78 43" stroke="#c53030" strokeWidth="4" strokeLinecap="round" fill="none"/>
                  <path d="M50 36 C44 44 38 54 38 62 C38 70 43.6 76 50 76 C56.4 76 62 70 62 62 C62 54 56 44 50 36Z" fill="#c53030"/>
                </svg>
              </span>
              <span className="quick-action-label">{t('needBlood')}</span>
            </button>
            
            <button className="quick-action-btn donate" onClick={() => navigate('/donate-blood')}>
              <span className="quick-action-icon">
                <svg width="48" height="48" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M50 80 C50 80 15 58 15 36 C15 25 24 17 34 17 C40 17 46 20 50 26 C54 20 60 17 66 17 C76 17 85 25 85 36 C85 58 50 80 50 80Z" fill="#276749" opacity="0.15" stroke="#276749" strokeWidth="4"/>
                  <path d="M50 35 C47 40 43 46 43 51 C43 55.4 46.1 59 50 59 C53.9 59 57 55.4 57 51 C57 46 53 40 50 35Z" fill="#276749"/>
                  <line x1="50" y1="43" x2="50" y2="53" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
                  <line x1="45" y1="48" x2="55" y2="48" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
                </svg>
              </span>
              <span className="quick-action-label">{t('donateBlood')}</span>
            </button>
          </div>

          <div className="hospitals-cta-wrapper">
            <button className="btn-primary" onClick={() => navigate('/hospitals')}
              style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
              🏥 {t('districtHospitals')}
            </button>
          </div>
        </div>

        {/* Left Column for Blood Inventory */}
        <div className="desktop-col-main">
          <div className="section-header">
            <span className="section-title">🩸 {t('totalAvailability')}</span>
            <span className="section-badge">{totalUnits} {t('units')}</span>
          </div>

          {loading ? (
            <div className="loading-screen"><div className="spinner"/></div>
          ) : (
            <div className="blood-grid">
              {BLOOD_GROUPS.map(group => {
                const units = summary[group] || 0;
                return (
                  <div key={group} className={`blood-card ${units > 0 ? 'has-stock' : 'no-stock'}`}
                    style={{ background: units > 0 ? bgColors[group] : undefined }}>
                    <div className="blood-group-label">{group}</div>
                    <div className="blood-units">{units}</div>
                    <div className="blood-unit-text">{t('units')}</div>
                    <div style={{ fontSize: 10, marginTop: 4, color: units > 0 ? '#276749' : '#9b2c2c', fontWeight: 600 }}>
                      {units > 0 ? '✓ ' + t('available') : '✗'}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
