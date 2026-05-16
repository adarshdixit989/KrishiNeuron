import React from 'react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="footer-grid">
          <div className="footer-section">
            <h3>🌱 KrishiNeuron</h3>
            <p className="footer-tagline">Empowering Indian Farmers with AI & Technology</p>
            <p className="footer-tagline-hi">कृषिन्यूरॉन — भारतीय किसानों को सशक्त बनाना</p>
          </div>

          <div className="footer-section">
            <h3>Quick Links</h3>
            <div className="footer-quick-links">
              <span>Home</span><span>Solutions</span><span>Weather</span><span>Schemes</span><span>Calculator</span>
            </div>
          </div>

          <div className="footer-section">
            <h3>Connect With Us</h3>
            <div className="social-links">
              <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Facebook">
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
              </a>
              <a href="https://instagram.com/its_adarsh998" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Instagram">
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Twitter">
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-12.7 12.9-4.5-6 5.5-15.4 14.7-16.3"></path></svg>
              </a>
              <a href="mailto:adarsh.support@krishineuron.in" className="social-link" aria-label="Email">
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
              </a>
            </div>
          </div>

          <div className="footer-section">
            <h3>Helpline</h3>
            <p className="helpline-number">📞 1800-180-1551</p>
            <p className="helpline-label">Kisan Call Center (Toll-Free)</p>
            <div className="app-buttons">
              <button className="btn btn-app">▶ Google Play</button>
              <button className="btn btn-app">🍎 App Store</button>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2025 KrishiNeuron | Designed & Developed by <strong>Adarsh Dixit</strong></p>
          <div className="footer-links">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
            <span>Accessibility</span>
            <span>Sitemap</span>
          </div>
          <p className="footer-gov-note">This portal is aligned with Digital India initiative | NIC compliant</p>
        </div>
      </div>

      {/* Bottom Tricolor */}
      <div className="tricolor-strip">
        <div className="saffron"></div><div className="white"></div><div className="green"></div>
      </div>

      <style>{`
        .footer { background:linear-gradient(180deg,#1a2a1d,#0d1b0f); color:rgba(255,255,255,0.85); padding:3rem 0 0; margin-top:auto; }
        .footer-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(220px,1fr)); gap:2rem; margin-bottom:2rem; }
        .footer-section h3 { color:var(--accent-color); margin-bottom:0.8rem; font-size:1rem; }
        .footer-tagline { font-size:0.85rem; opacity:0.8; margin-bottom:0.2rem; }
        .footer-tagline-hi { font-size:0.8rem; opacity:0.6; }

        .footer-quick-links { display:flex; flex-wrap:wrap; gap:0.5rem; }
        .footer-quick-links span { background:rgba(255,255,255,0.08); padding:0.3rem 0.8rem; border-radius:6px; font-size:0.8rem; cursor:pointer; transition:all 0.3s; }
        .footer-quick-links span:hover { background:rgba(255,255,255,0.15); }

        .social-links { display:flex; gap:0.8rem; flex-wrap:wrap; }
        .social-link { color:rgba(255,255,255,0.7); transition:all 0.3s; display:flex; align-items:center; justify-content:center; width:38px; height:38px; border-radius:50%; background:rgba(255,255,255,0.08); }
        .social-link:hover { color:white; background:var(--primary-color); transform:translateY(-3px); }

        .helpline-number { font-size:1.3rem; font-weight:700; color:var(--accent-color); }
        .helpline-label { font-size:0.78rem; opacity:0.6; margin-bottom:0.8rem; }
        .app-buttons { display:flex; gap:0.5rem; margin-top:0.5rem; }
        .btn-app { background:rgba(255,255,255,0.1); color:white; border:1px solid rgba(255,255,255,0.2); padding:0.4rem 0.8rem; font-size:0.75rem; border-radius:8px; transition:all 0.3s; }
        .btn-app:hover { background:rgba(255,255,255,0.2); }

        .footer-bottom { border-top:1px solid rgba(255,255,255,0.1); padding:1.2rem 0; text-align:center; }
        .footer-bottom p { font-size:0.8rem; opacity:0.7; margin-bottom:0.4rem; }
        .footer-links { display:flex; gap:1.2rem; font-size:0.78rem; opacity:0.5; justify-content:center; flex-wrap:wrap; margin-bottom:0.4rem; }
        .footer-links span { cursor:pointer; transition:opacity 0.3s; }
        .footer-links span:hover { opacity:1; }
        .footer-gov-note { font-size:0.7rem; opacity:0.4; }

        @media(max-width:600px) {
          .footer-grid { text-align:center; }
          .social-links,.footer-quick-links,.app-buttons { justify-content:center; }
        }
      `}</style>
    </footer>
  );
};

export default Footer;

