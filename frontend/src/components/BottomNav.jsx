import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useLang } from '../context/LanguageContext';

// ─── CONSISTENT PREMIUM OUTLINE SVG ICONS ───

const HomeIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
    <polyline points="9 22 9 12 15 12 15 22"/>
  </svg>
);

const NeedBloodIcon = () => (
  <svg width="22" height="22" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="50" cy="16" r="12" stroke="currentColor" strokeWidth="5.5" fill="none"/>
    <line x1="50" y1="9" x2="50" y2="23" stroke="currentColor" strokeWidth="5.5" strokeLinecap="round"/>
    <line x1="43" y1="16" x2="57" y2="16" stroke="currentColor" strokeWidth="5.5" strokeLinecap="round"/>
    <path d="M22 40 C13 50 9 63 11 73 C13 79 22 84 34 84 C40 84 45 84 50 84" stroke="currentColor" strokeWidth="5" strokeLinecap="round" fill="none"/>
    <path d="M78 40 C87 50 91 63 89 73 C87 79 78 84 66 84 C60 84 55 84 50 84" stroke="currentColor" strokeWidth="5" strokeLinecap="round" fill="none"/>
    <path d="M50 33 C45 41 40 52 40 60 C40 68 44.5 74 50 74 C55.5 74 60 68 60 60 C60 52 55 41 50 33Z" fill="currentColor"/>
  </svg>
);

const DonateBloodIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="7" y="6" width="10" height="14" rx="2" />
    <path d="M10 2h4M12 2v4M9 11h6M12 8v6" />
  </svg>
);

const HospitalsIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
    <path d="M9 21V11h6v10M12 6v6M10 9h4" />
  </svg>
);

const ProfileIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

export default function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useLang();
  const path = location.pathname;

  const items = [
    { route: '/',             icon: <HomeIcon />,          label: t('home') },
    { route: '/need-blood',   icon: <NeedBloodIcon />,     label: t('needBlood') },
    { route: '/donate-blood', icon: <DonateBloodIcon />,   label: t('donateBlood') },
    { route: '/hospitals',    icon: <HospitalsIcon />,     label: t('hospitals') },
    { route: '/profile',      icon: <ProfileIcon />,       label: t('profile') },
  ];

  return (
    <nav className="bottom-nav">
      {items.map(({ route, icon, label }) => (
        <button
          key={route}
          className={`nav-item ${path === route ? 'active' : ''}`}
          onClick={() => navigate(route)}
          aria-label={label}
        >
          <span className="nav-icon">{icon}</span>
          <span className="nav-label">
            {label}
          </span>
          {path === route && (
            <span style={{ width: 4, height: 4, background: '#e53e3e', borderRadius: '50%', position: 'absolute', bottom: 2 }} />
          )}
        </button>
      ))}
    </nav>
  );
}
