import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';

const GOOGLE_CLIENT_ID = '281776274137-qfmsjov0s0e2jlhba3meg64v0t5sdgl2.apps.googleusercontent.com';

const Auth = ({ onAuthSuccess }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [error, setError] = useState('');
  const [isAnimating, setIsAnimating] = useState(false);
  const googleBtnRef = useRef(null);
  const { login, signup, loginWithGoogle } = useAuth();

  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;
    script.onload = () => {
      if (window.google) {
        window.google.accounts.id.initialize({
          client_id: GOOGLE_CLIENT_ID,
          callback: (resp) => {
            const result = loginWithGoogle(resp);
            if (result.success) onAuthSuccess();
            else setError(result.message);
          }
        });
        if (googleBtnRef.current) {
          window.google.accounts.id.renderButton(googleBtnRef.current, {
            theme: 'outline', size: 'large', width: '100%', text: 'signin_with', shape: 'rectangular'
          });
        }
      }
    };
    document.head.appendChild(script);
    return () => { try { document.head.removeChild(script); } catch(e){} };
  }, [loginWithGoogle, onAuthSuccess]);

  const handleToggle = () => {
    setIsAnimating(true);
    setTimeout(() => { setIsLogin(!isLogin); setError(''); setFormData({ name: '', email: '', password: '', confirmPassword: '' }); setIsAnimating(false); }, 300);
  };

  const handleChange = (e) => { setFormData({ ...formData, [e.target.name]: e.target.value }); setError(''); };

  const handleSubmit = (e) => {
    e.preventDefault(); setError('');
    if (!formData.email || !formData.password) { setError('कृपया सभी आवश्यक फ़ील्ड भरें। / Please fill all required fields.'); return; }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) { setError('कृपया एक मान्य ईमेल पता दर्ज करें।'); return; }
    if (formData.password.length < 6) { setError('पासवर्ड कम से कम 6 अक्षरों का होना चाहिए।'); return; }
    if (isLogin) {
      const result = login(formData.email, formData.password);
      if (result.success) onAuthSuccess(); else setError(result.message);
    } else {
      if (!formData.name.trim()) { setError('कृपया अपना पूरा नाम दर्ज करें।'); return; }
      if (formData.password !== formData.confirmPassword) { setError('पासवर्ड मेल नहीं खाते।'); return; }
      const result = signup(formData.name, formData.email, formData.password);
      if (result.success) onAuthSuccess(); else setError(result.message);
    }
  };

  return (
    <div className="gov-auth-page">
      {/* Top Tricolor Band */}
      <div className="gov-tricolor-top">
        <div className="band-saffron"></div>
        <div className="band-white"></div>
        <div className="band-green"></div>
      </div>

      {/* Official Header */}
      <div className="gov-header-bar">
        <div className="gov-header-inner">
          <div className="gov-emblem-section">
            <img src="https://upload.wikimedia.org/wikipedia/commons/5/55/Emblem_of_India.svg" alt="National Emblem" className="gov-emblem" />
            <div className="gov-header-text">
              <h1>कृषिन्यूरॉन / KrishiNeuron</h1>
              <p>भारत सरकार - कृषि एवं किसान कल्याण मंत्रालय</p>
              <p className="gov-sub-en">Ministry of Agriculture & Farmers Welfare, Govt. of India</p>
            </div>
          </div>
          <div className="gov-digital-india">
            <span className="gov-badge">🇮🇳 Digital India</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="gov-auth-body">
        <div className="gov-info-panel">
          <h2>🌾 किसान पोर्टल में आपका स्वागत है</h2>
          <p>Welcome to the Farmer Portal</p>
          <ul className="gov-feature-list">
            <li>✅ AI-powered Crop Advisory / फसल सलाह</li>
            <li>✅ Real-time Weather / मौसम पूर्वानुमान</li>
            <li>✅ Profit Calculator / लाभ कैलकुलेटर</li>
            <li>✅ Market Prices & Map / बाज़ार भाव</li>
            <li>✅ Government Schemes / सरकारी योजनाएं</li>
          </ul>
          <div className="gov-helpline">
            <span>📞 Kisan Helpline: <strong>1800-180-1551</strong></span>
          </div>
        </div>

        <div className={`gov-auth-card ${isAnimating ? 'gov-card-animating' : ''}`}>
          <div className="gov-card-header">
            <div className="gov-card-icon">🔐</div>
            <h2>{isLogin ? 'पोर्टल लॉगिन / Portal Login' : 'नया पंजीकरण / New Registration'}</h2>
          </div>

          {error && <div className="gov-error"><span>⚠️</span> {error}</div>}

          <form onSubmit={handleSubmit} className="gov-form">
            {!isLogin && (
              <div className="gov-field">
                <label htmlFor="auth-name">पूरा नाम / Full Name *</label>
                <input id="auth-name" type="text" name="name" placeholder="अपना पूरा नाम दर्ज करें" value={formData.name} onChange={handleChange} autoComplete="name" />
              </div>
            )}
            <div className="gov-field">
              <label htmlFor="auth-email">ईमेल / Email Address *</label>
              <input id="auth-email" type="email" name="email" placeholder="you@example.com" value={formData.email} onChange={handleChange} autoComplete="email" />
            </div>
            <div className="gov-field">
              <label htmlFor="auth-password">पासवर्ड / Password *</label>
              <input id="auth-password" type="password" name="password" placeholder="••••••••" value={formData.password} onChange={handleChange} autoComplete={isLogin ? 'current-password' : 'new-password'} />
            </div>
            {!isLogin && (
              <div className="gov-field">
                <label htmlFor="auth-confirm">पासवर्ड पुष्टि / Confirm Password *</label>
                <input id="auth-confirm" type="password" name="confirmPassword" placeholder="••••••••" value={formData.confirmPassword} onChange={handleChange} autoComplete="new-password" />
              </div>
            )}
            <button type="submit" className="gov-submit-btn">{isLogin ? 'लॉगिन करें / Sign In' : 'पंजीकरण करें / Register'}</button>
          </form>

          <div className="gov-divider"><span>या / OR</span></div>

          {/* Google Sign-In */}
          <div className="gov-google-section">
            <div ref={googleBtnRef} className="gov-google-btn-wrapper"></div>
            <p className="gov-google-note">Google खाते से साइन इन करें</p>
          </div>

          <div className="gov-toggle">
            <span>{isLogin ? 'नया उपयोगकर्ता? / New User?' : 'पहले से खाता है? / Already registered?'}</span>
            <button type="button" onClick={handleToggle} className="gov-toggle-btn">{isLogin ? 'पंजीकरण / Register' : 'लॉगिन / Login'}</button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="gov-auth-footer">
        <div className="gov-footer-inner">
          <p>© 2025 KrishiNeuron | कृषि एवं किसान कल्याण मंत्रालय | Designed & Developed by <strong>Adarsh Dixit</strong></p>
          <div className="gov-footer-links">
            <span>Terms of Use</span> | <span>Privacy Policy</span> | <span>Accessibility</span> | <span>Help</span>
          </div>
        </div>
        <div className="gov-tricolor-bottom">
          <div className="band-saffron"></div><div className="band-white"></div><div className="band-green"></div>
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;600;700&family=Inter:wght@400;500;600;700;800&display=swap');

        .gov-auth-page { min-height:100vh; display:flex; flex-direction:column; background:#f0f4f8; font-family:'Inter','Noto Sans Devanagari',sans-serif; }

        /* Tricolor bands */
        .gov-tricolor-top,.gov-tricolor-bottom { display:flex; height:6px; }
        .band-saffron { flex:1; background:#FF9933; }
        .band-white { flex:1; background:#FFFFFF; }
        .band-green { flex:1; background:#138808; }

        /* Header */
        .gov-header-bar { background:linear-gradient(135deg,#1a237e 0%,#0d47a1 50%,#1565c0 100%); color:white; padding:0.8rem 2rem; }
        .gov-header-inner { max-width:1200px; margin:0 auto; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:1rem; }
        .gov-emblem-section { display:flex; align-items:center; gap:1rem; }
        .gov-emblem { height:60px; filter:brightness(0) invert(1); }
        .gov-header-text h1 { font-size:1.3rem; margin:0; font-weight:700; letter-spacing:0.5px; }
        .gov-header-text p { margin:0; font-size:0.78rem; opacity:0.85; }
        .gov-sub-en { font-size:0.7rem !important; opacity:0.7 !important; }
        .gov-badge { background:rgba(255,255,255,0.15); padding:0.4rem 1rem; border-radius:6px; font-size:0.85rem; font-weight:600; border:1px solid rgba(255,255,255,0.25); }

        /* Body */
        .gov-auth-body { flex:1; max-width:1100px; margin:2rem auto; padding:0 1.5rem; display:grid; grid-template-columns:1fr 1fr; gap:2.5rem; align-items:start; width:100%; }

        /* Info Panel */
        .gov-info-panel { background:linear-gradient(135deg,#1b5e20,#2e7d32,#388e3c); color:white; padding:2.5rem; border-radius:16px; box-shadow:0 8px 32px rgba(0,0,0,0.15); }
        .gov-info-panel h2 { font-size:1.5rem; margin-bottom:0.5rem; color:white; }
        .gov-info-panel > p { opacity:0.85; margin-bottom:1.5rem; font-size:1rem; }
        .gov-feature-list { list-style:none; padding:0; display:flex; flex-direction:column; gap:0.8rem; }
        .gov-feature-list li { background:rgba(255,255,255,0.12); padding:0.7rem 1rem; border-radius:10px; font-size:0.92rem; border-left:3px solid #fdd835; }
        .gov-helpline { margin-top:1.5rem; background:rgba(255,255,255,0.15); padding:0.8rem 1rem; border-radius:10px; text-align:center; font-size:0.9rem; }

        /* Auth Card */
        .gov-auth-card { background:white; border-radius:16px; padding:2rem; box-shadow:0 4px 24px rgba(0,0,0,0.1); border-top:4px solid #FF9933; transition:transform 0.3s,opacity 0.3s; animation:govCardIn 0.5s ease-out; }
        .gov-card-animating { transform:scale(0.97); opacity:0.6; }
        @keyframes govCardIn { from{transform:translateY(20px);opacity:0} to{transform:translateY(0);opacity:1} }

        .gov-card-header { text-align:center; margin-bottom:1.5rem; }
        .gov-card-icon { font-size:2.5rem; margin-bottom:0.3rem; }
        .gov-card-header h2 { font-size:1.15rem; color:#1a237e; margin:0; font-weight:700; }

        /* Error */
        .gov-error { background:#fff3e0; border:1px solid #ff9800; color:#e65100; padding:0.65rem 1rem; border-radius:8px; margin-bottom:1rem; font-size:0.85rem; display:flex; align-items:center; gap:0.4rem; animation:shake 0.4s ease; }
        @keyframes shake { 0%,100%{transform:translateX(0)} 25%{transform:translateX(-6px)} 50%{transform:translateX(6px)} 75%{transform:translateX(-3px)} }

        /* Form */
        .gov-form { display:flex; flex-direction:column; gap:1rem; }
        .gov-field label { display:block; font-size:0.82rem; font-weight:600; color:#37474f; margin-bottom:0.3rem; }
        .gov-field input { width:100%; padding:0.75rem 1rem; border:1.5px solid #cfd8dc; border-radius:8px; font-size:0.95rem; font-family:inherit; transition:all 0.3s; outline:none; background:#fafafa; }
        .gov-field input:focus { border-color:#1565c0; box-shadow:0 0 0 3px rgba(21,101,192,0.12); background:white; }
        .gov-field input::placeholder { color:#90a4ae; }

        .gov-submit-btn { width:100%; padding:0.8rem; background:linear-gradient(135deg,#1a237e,#1565c0); color:white; border:none; border-radius:8px; font-size:0.95rem; font-weight:700; cursor:pointer; transition:all 0.3s; margin-top:0.3rem; letter-spacing:0.3px; }
        .gov-submit-btn:hover { transform:translateY(-2px); box-shadow:0 6px 20px rgba(21,101,192,0.35); }

        .gov-divider { display:flex; align-items:center; gap:0.8rem; margin:1.2rem 0; }
        .gov-divider::before,.gov-divider::after { content:''; flex:1; height:1px; background:#e0e0e0; }
        .gov-divider span { color:#90a4ae; font-size:0.8rem; font-weight:600; }

        .gov-google-section { text-align:center; }
        .gov-google-btn-wrapper { display:flex; justify-content:center; }
        .gov-google-note { font-size:0.75rem; color:#78909c; margin-top:0.5rem; }

        .gov-toggle { text-align:center; margin-top:1.2rem; font-size:0.88rem; color:#546e7a; }
        .gov-toggle-btn { background:none; border:none; color:#1565c0; font-weight:700; font-size:0.88rem; cursor:pointer; margin-left:0.3rem; text-decoration:underline; }
        .gov-toggle-btn:hover { color:#0d47a1; }

        /* Footer */
        .gov-auth-footer { background:#263238; color:rgba(255,255,255,0.7); text-align:center; padding:1rem 1.5rem 0; font-size:0.78rem; margin-top:auto; }
        .gov-footer-inner { max-width:1200px; margin:0 auto; padding-bottom:0.8rem; }
        .gov-footer-inner p { margin:0 0 0.4rem; }
        .gov-footer-links { display:flex; justify-content:center; gap:0.5rem; flex-wrap:wrap; opacity:0.7; }
        .gov-tricolor-bottom { margin-top:0.8rem; }

        @media(max-width:768px) {
          .gov-auth-body { grid-template-columns:1fr; gap:1.5rem; margin:1rem auto; }
          .gov-info-panel { padding:1.5rem; }
          .gov-header-inner { flex-direction:column; text-align:center; padding:0.5rem; }
          .gov-emblem-section { flex-direction:column; }
          .gov-header-text h1 { font-size:1.1rem; }
          .gov-digital-india { display:none; }
        }
      `}</style>
    </div>
  );
};

export default Auth;

