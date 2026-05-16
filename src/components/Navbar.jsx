import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import '../styles/index.css';

const Navbar = ({ activePage, setActivePage }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout } = useAuth();

  const navLinks = [
    { id: 'home', label: 'Home', icon: '🏠' },
    { id: 'solutions', label: 'Solutions', icon: '🌾' },
    { id: 'tech', label: 'Technology', icon: '🚜' },
    { id: 'weather', label: 'Weather', icon: '🌦️' },
    { id: 'schemes', label: 'Schemes', icon: '🏛️' },
    { id: 'map', label: 'Map', icon: '📍' },
    { id: 'calculator', label: 'Calculator', icon: '💰' },
  ];

  const handleNavClick = (pageId) => { setActivePage(pageId); setIsOpen(false); };
  const handleLogout = () => { logout(); setIsOpen(false); };
  const getInitials = (name) => name ? name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) : '?';

  return (
    <>
      {/* Tricolor Strip */}
      <div className="tricolor-strip">
        <div className="saffron"></div><div className="white"></div><div className="green"></div>
      </div>

      {/* Government Info Bar */}
      <div className="gov-info-bar">
        <div className="container gov-info-inner">
          <span className="gov-info-left">
            <img src="https://upload.wikimedia.org/wikipedia/commons/5/55/Emblem_of_India.svg" alt="Emblem" className="gov-mini-emblem" />
            कृषि एवं किसान कल्याण मंत्रालय | Ministry of Agriculture
          </span>
          <span className="gov-info-right">🇮🇳 Digital India</span>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className="navbar">
        <div className="container nav-container">
          <div className="logo" onClick={() => handleNavClick('home')}>
            🌱 Krishi<span className="logo-accent">Neuron</span>
          </div>

          <div className={`nav-links ${isOpen ? 'open' : ''}`}>
            {navLinks.map((link) => (
              <button key={link.id} className={`nav-item ${activePage === link.id ? 'active' : ''}`} onClick={() => handleNavClick(link.id)}>
                <span className="nav-icon">{link.icon}</span> {link.label}
              </button>
            ))}
            <div className="nav-auth-mobile">
              {user && <button className="nav-logout-btn-mobile" onClick={handleLogout}>Logout</button>}
            </div>
          </div>

          <div className="nav-auth-desktop">
            {user && (
              <div className="nav-user-info">
                {user.picture ? (
                  <img src={user.picture} alt={user.name} className="nav-avatar-img" />
                ) : (
                  <div className="nav-avatar">{getInitials(user.name)}</div>
                )}
                <span className="nav-username">नमस्ते, {user.name.split(' ')[0]}</span>
                <button className="nav-logout-btn" onClick={handleLogout}>Logout</button>
              </div>
            )}
          </div>

          <button className="menu-toggle" onClick={() => setIsOpen(!isOpen)}>{isOpen ? '✕' : '☰'}</button>
        </div>
      </nav>

      <style>{`
        .gov-info-bar { background:var(--gov-navy); color:rgba(255,255,255,0.85); font-size:0.72rem; padding:0.35rem 0; }
        .gov-info-inner { display:flex; justify-content:space-between; align-items:center; }
        .gov-info-left { display:flex; align-items:center; gap:0.5rem; }
        .gov-mini-emblem { height:20px; filter:brightness(0) invert(1); }
        .gov-info-right { font-weight:600; opacity:0.9; }

        .navbar { background:rgba(255,255,255,0.95); backdrop-filter:blur(20px); position:sticky; top:0; z-index:1000; border-bottom:1px solid rgba(0,0,0,0.08); padding:0.7rem 0; box-shadow:0 2px 10px rgba(0,0,0,0.05); }
        .nav-container { display:flex; justify-content:space-between; align-items:center; }
        .logo { font-size:1.6rem; font-weight:800; color:var(--primary-dark); cursor:pointer; transition:transform 0.2s; }
        .logo:hover { transform:scale(1.02); }
        .logo-accent { color:var(--primary-color); }

        .nav-links { display:flex; gap:0.3rem; align-items:center; }
        .nav-item { background:transparent; color:var(--text-dark); font-size:0.85rem; padding:0.45rem 0.8rem; border-radius:8px; transition:all 0.25s ease; font-weight:500; display:flex; align-items:center; gap:0.3rem; position:relative; }
        .nav-icon { font-size:0.9rem; }
        .nav-item:hover { background:rgba(46,125,50,0.08); color:var(--primary-dark); }
        .nav-item.active { background:var(--primary-color); color:white; box-shadow:0 2px 8px rgba(46,125,50,0.3); }

        .nav-auth-desktop { display:flex; align-items:center; }
        .nav-user-info { display:flex; align-items:center; gap:0.6rem; }
        .nav-avatar { width:34px; height:34px; border-radius:50%; background:linear-gradient(135deg,var(--primary-color),var(--primary-dark)); color:white; display:flex; align-items:center; justify-content:center; font-size:0.75rem; font-weight:700; }
        .nav-avatar-img { width:34px; height:34px; border-radius:50%; object-fit:cover; border:2px solid var(--primary-color); }
        .nav-username { font-weight:600; color:var(--primary-dark); font-size:0.85rem; }
        .nav-logout-btn { background:transparent; color:var(--error-color); padding:0.35rem 0.8rem; border-radius:8px; font-size:0.8rem; font-weight:600; border:1.5px solid var(--error-color); transition:all 0.3s; }
        .nav-logout-btn:hover { background:var(--error-color); color:white; }

        .nav-auth-mobile { display:none; }
        .nav-logout-btn-mobile { width:100%; background:transparent; color:var(--error-color); padding:0.5rem; border-radius:8px; font-size:0.9rem; font-weight:600; border:1.5px solid var(--error-color); }
        .menu-toggle { display:none; font-size:1.5rem; background:none; color:var(--primary-dark); }

        @media(max-width:768px) {
          .gov-info-bar { font-size:0.6rem; }
          .gov-info-right { display:none; }
          .nav-links { position:absolute; top:100%; left:0; width:100%; background:white; flex-direction:column; padding:1rem; gap:0.5rem; box-shadow:var(--shadow-lg); transform:translateY(-150%); transition:transform 0.3s; z-index:999; }
          .nav-links.open { transform:translateY(0); }
          .menu-toggle { display:block; }
          .nav-auth-desktop { display:none; }
          .nav-auth-mobile { display:block; width:100%; padding-top:0.5rem; border-top:1px solid rgba(0,0,0,0.08); }
          .nav-item { width:100%; justify-content:center; }
        }
      `}</style>
    </>
  );
};

export default Navbar;

