import React, { useState, useEffect, useRef } from 'react';

const AnimatedCounter = ({ end, suffix = '', duration = 2000 }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        let start = 0;
        const step = end / (duration / 16);
        const timer = setInterval(() => {
          start += step;
          if (start >= end) { setCount(end); clearInterval(timer); }
          else setCount(Math.floor(start));
        }, 16);
      }
    }, { threshold: 0.5 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end, duration]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
};

const Home = ({ setPage }) => {
  const [tickerPos, setTickerPos] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setTickerPos(p => p - 1), 30);
    return () => clearInterval(t);
  }, []);

  const schemes = ['PM-KISAN: ₹6000/year', 'PMFBY: Crop Insurance at 2%', 'KCC: Loans at 4% Interest', 'e-NAM: Online Mandi Trading', 'Soil Health Card: Free Testing'];

  return (
    <div className="home-page page-enter">
      {/* Hero */}
      <section className="hero-v2">
        <div className="hero-particles">
          {[...Array(20)].map((_, i) => <div key={i} className="particle" style={{ left: `${Math.random()*100}%`, animationDelay: `${Math.random()*5}s`, animationDuration: `${3+Math.random()*4}s` }} />)}
        </div>
        <div className="container hero-content">
          <div className="hero-badge">🇮🇳 भारत सरकार द्वारा समर्थित</div>
          <h1 className="hero-title-v2">Empowering <span className="hero-highlight">Indian Farmers</span> with AI & Technology</h1>
          <p className="hero-subtitle-v2">AI-powered crop advisory, real-time weather, government schemes & profit calculator — all in one portal.</p>
          <div className="hero-actions-v2">
            <button className="hero-btn-primary" onClick={() => setPage('solutions')}>🌾 Find Solutions</button>
            <button className="hero-btn-secondary" onClick={() => setPage('schemes')}>🏛️ Govt Schemes</button>
            <button className="hero-btn-outline" onClick={() => setPage('calculator')}>💰 Calculate Profit</button>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="stats-section">
        <div className="container stats-grid">
          <div className="stat-card"><div className="stat-number"><AnimatedCounter end={10} suffix="L+" /></div><div className="stat-label">Farmers Served</div></div>
          <div className="stat-card"><div className="stat-number"><AnimatedCounter end={50} suffix="+" /></div><div className="stat-label">Crop Solutions</div></div>
          <div className="stat-card"><div className="stat-number"><AnimatedCounter end={500} suffix="+" /></div><div className="stat-label">Villages Covered</div></div>
          <div className="stat-card"><div className="stat-number"><AnimatedCounter end={24} suffix="/7" /></div><div className="stat-label">AI Support</div></div>
        </div>
      </section>

      {/* Schemes Ticker */}
      <section className="ticker-section">
        <div className="ticker-wrapper">
          <div className="ticker-content" style={{ transform: `translateX(${tickerPos}px)` }}>
            {[...schemes, ...schemes, ...schemes].map((s, i) => <span key={i} className="ticker-item">📢 {s}</span>)}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="features-v2 container">
        <h2 className="section-title">Why KrishiNeuron?</h2>
        <div className="features-grid-v2">
          {[
            { icon: '🤖', title: 'AI Assistant', desc: '24/7 AI-powered answers to all your farming queries in Hindi & English.', color: '#e8f5e9' },
            { icon: '🌦️', title: 'Weather Forecast', desc: 'Real-time weather data for 15+ Indian cities with farming advisories.', color: '#e3f2fd' },
            { icon: '🚜', title: 'Modern Technology', desc: 'Learn about Drones, Hydroponics, IoT sensors & solar-powered farming.', color: '#fff3e0' },
            { icon: '💰', title: 'Profit Calculator', desc: 'Estimate costs and profits with auto MSP data for 10+ crops.', color: '#f3e5f5' },
            { icon: '🏛️', title: 'Govt Schemes', desc: 'PM-KISAN, PMFBY, KCC & 6+ government schemes with eligibility details.', color: '#e0f7fa' },
            { icon: '📍', title: 'Farm Mapping', desc: 'GPS-verified farm location tracking with interactive map.', color: '#fce4ec' },
          ].map((f, i) => (
            <div key={i} className="feature-card-v2" style={{ background: f.color }}>
              <div className="feature-icon-v2">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* About */}
      <section className="about-v2">
        <div className="container about-content-v2">
          <h2 className="section-title" style={{ color: 'white' }}>About KrishiNeuron</h2>
          <p>KrishiNeuron is India's first AI-powered farming portal, dedicated to transforming agriculture through technology. We bridge the gap between farmers and modern solutions — making weather prediction, crop management, government schemes, and expert AI guidance accessible to every village.</p>
          <p>कृषिन्यूरॉन प्रौद्योगिकी के माध्यम से भारतीय कृषि को बदलने के लिए समर्पित है।</p>
        </div>
      </section>

      {/* Founder */}
      <section className="founder-v2 container">
        <h2 className="section-title">Meet the Founder</h2>
        <div className="founder-card-v2">
          <div className="founder-img-wrap"><img src="/adarsh.png" alt="Adarsh Dixit" className="founder-img-v2" /></div>
          <div className="founder-info-v2">
            <h3>Adarsh Dixit</h3>
            <p className="founder-role-v2">Founder & Visionary</p>
            <p className="founder-bio-v2">Passionate about leveraging technology to solve real-world problems for Indian farmers. Adarsh leads KrishiNeuron with a vision to make smart farming accessible to every village in India.</p>
            <div className="founder-social">
              <a href="https://instagram.com/its_adarsh998" target="_blank" rel="noopener noreferrer">📸 Instagram</a>
              <a href="mailto:adarsh.support@krishineuron.in">📧 Email</a>
              <a href="tel:+919569522432">📞 Call</a>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials container">
        <h2 className="section-title">What Farmers Say</h2>
        <div className="testimonial-grid">
          {[
            { name: 'Rajesh Kumar', location: 'Madhya Pradesh', text: 'KrishiNeuron की मदद से मैंने अपनी फसल 30% बढ़ाई! AI assistant बहुत helpful है।', crop: '🌾 Wheat' },
            { name: 'Sunita Devi', location: 'Bihar', text: 'Weather forecast feature से मुझे बुवाई का सही समय पता चला। Very useful app!', crop: '🌾 Rice' },
            { name: 'Mohan Patel', location: 'Gujarat', text: 'Government schemes की जानकारी एक ही जगह मिल गई। PM-KISAN के लिए apply कर दिया!', crop: '🥜 Groundnut' },
          ].map((t, i) => (
            <div key={i} className="testimonial-card">
              <p className="testimonial-text">"{t.text}"</p>
              <div className="testimonial-author">
                <div className="testimonial-avatar">{t.name[0]}</div>
                <div><strong>{t.name}</strong><br/><span>{t.location} | {t.crop}</span></div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Collaborations */}
      <section className="collab-v2 container">
        <h2 className="section-title">Our Collaborations</h2>
        <div className="collab-grid-v2">
          {['🏛️ Govt of India', '🌾 ICAR', '🌦️ IMD Weather', '🤝 AgriTech Partners', '🏦 NABARD', '📡 ISRO'].map((c, i) => (
            <div key={i} className="collab-card-v2">{c}</div>
          ))}
        </div>
      </section>

      <style>{`
        .hero-v2 { background:linear-gradient(135deg,#0a2e0c 0%,#1a5e20 30%,#2e7d32 50%,#1b5e20 70%,#0d3b0f 100%); color:white; padding:4rem 0 3.5rem; text-align:center; position:relative; overflow:hidden; border-bottom-left-radius:50px; border-bottom-right-radius:50px; margin-bottom:0; }
        .hero-particles { position:absolute; inset:0; pointer-events:none; }
        .particle { position:absolute; width:4px; height:4px; background:rgba(255,255,255,0.3); border-radius:50%; bottom:-10px; animation:rise linear infinite; }
        @keyframes rise { 0%{transform:translateY(0) scale(1);opacity:0.6} 100%{transform:translateY(-100vh) scale(0);opacity:0} }

        .hero-content { position:relative; z-index:2; }
        .hero-badge { display:inline-block; background:rgba(255,255,255,0.15); padding:0.4rem 1.2rem; border-radius:20px; font-size:0.85rem; margin-bottom:1.5rem; border:1px solid rgba(255,255,255,0.2); backdrop-filter:blur(5px); }
        .hero-title-v2 { font-size:2.8rem; font-weight:900; margin-bottom:1rem; color:white; line-height:1.2; letter-spacing:-1px; }
        .hero-highlight { background:linear-gradient(135deg,#fdd835,#ffb300); -webkit-background-clip:text; -webkit-text-fill-color:transparent; background-clip:text; }
        .hero-subtitle-v2 { font-size:1.1rem; margin-bottom:2rem; opacity:0.85; max-width:700px; margin-left:auto; margin-right:auto; }
        .hero-actions-v2 { display:flex; gap:0.8rem; justify-content:center; flex-wrap:wrap; }
        .hero-btn-primary { background:linear-gradient(135deg,#fdd835,#f9a825); color:#1a1a1a; padding:0.8rem 1.8rem; border-radius:12px; font-weight:700; font-size:0.95rem; border:none; transition:all 0.3s; box-shadow:0 4px 15px rgba(253,216,53,0.4); }
        .hero-btn-primary:hover { transform:translateY(-2px); box-shadow:0 6px 25px rgba(253,216,53,0.5); }
        .hero-btn-secondary { background:rgba(255,255,255,0.15); color:white; padding:0.8rem 1.8rem; border-radius:12px; font-weight:600; font-size:0.95rem; border:1px solid rgba(255,255,255,0.3); backdrop-filter:blur(5px); transition:all 0.3s; }
        .hero-btn-secondary:hover { background:white; color:var(--primary-dark); }
        .hero-btn-outline { background:transparent; color:white; padding:0.8rem 1.8rem; border-radius:12px; font-weight:600; font-size:0.95rem; border:1.5px solid rgba(255,255,255,0.5); transition:all 0.3s; }
        .hero-btn-outline:hover { background:rgba(255,255,255,0.1); }

        /* Stats */
        .stats-section { background:var(--gov-navy); padding:0; margin-top:-25px; position:relative; z-index:5; border-radius:20px; max-width:900px; margin-left:auto; margin-right:auto; }
        .stats-grid { display:grid; grid-template-columns:repeat(4,1fr); }
        .stat-card { text-align:center; padding:1.5rem 1rem; color:white; }
        .stat-number { font-size:2rem; font-weight:900; color:var(--accent-color); }
        .stat-label { font-size:0.8rem; opacity:0.7; margin-top:0.2rem; }

        /* Ticker */
        .ticker-section { background:var(--gov-saffron); padding:0.6rem 0; overflow:hidden; margin:2rem 0; }
        .ticker-wrapper { overflow:hidden; }
        .ticker-content { display:flex; gap:3rem; white-space:nowrap; }
        .ticker-item { font-size:0.85rem; font-weight:600; color:#1a1a1a; }

        /* Features */
        .features-v2 { padding:4rem 1rem; }
        .features-grid-v2 { display:grid; grid-template-columns:repeat(auto-fit,minmax(280px,1fr)); gap:1.5rem; }
        .feature-card-v2 { padding:2rem; border-radius:16px; transition:all 0.3s; border:1px solid rgba(0,0,0,0.05); }
        .feature-card-v2:hover { transform:translateY(-5px); box-shadow:var(--shadow-lg); }
        .feature-icon-v2 { font-size:2.5rem; margin-bottom:0.8rem; }
        .feature-card-v2 h3 { color:var(--primary-dark); font-size:1.15rem; margin-bottom:0.4rem; }
        .feature-card-v2 p { color:#555; font-size:0.9rem; line-height:1.5; }

        /* About */
        .about-v2 { background:linear-gradient(135deg,var(--primary-dark),var(--primary-color)); color:white; padding:4rem 0; text-align:center; margin:3rem 0; }
        .about-content-v2 { max-width:800px; margin:0 auto; font-size:1.05rem; line-height:1.8; }
        .about-content-v2 p { margin-bottom:1rem; }

        /* Founder */
        .founder-v2 { padding:4rem 1rem; text-align:center; }
        .founder-card-v2 { background:white; padding:2.5rem; border-radius:20px; box-shadow:var(--shadow-lg); max-width:800px; margin:0 auto; display:flex; align-items:center; gap:2rem; text-align:left; border:1px solid rgba(0,0,0,0.05); }
        .founder-img-wrap { flex-shrink:0; }
        .founder-img-v2 { width:140px; height:140px; border-radius:50%; object-fit:cover; border:4px solid var(--primary-color); box-shadow:0 4px 20px rgba(46,125,50,0.3); }
        .founder-info-v2 h3 { color:var(--primary-dark); font-size:1.6rem; margin-bottom:0.3rem; }
        .founder-role-v2 { color:var(--accent-hover); font-weight:700; margin-bottom:0.8rem; font-size:0.9rem; }
        .founder-bio-v2 { color:#555; line-height:1.6; font-size:0.95rem; margin-bottom:1rem; }
        .founder-social { display:flex; gap:0.8rem; flex-wrap:wrap; }
        .founder-social a { padding:0.4rem 1rem; background:var(--bg-light); border-radius:8px; font-size:0.8rem; color:var(--primary-dark); font-weight:600; transition:all 0.3s; }
        .founder-social a:hover { background:var(--primary-color); color:white; }

        /* Testimonials */
        .testimonials { padding:4rem 1rem; }
        .testimonial-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(300px,1fr)); gap:1.5rem; }
        .testimonial-card { background:white; padding:1.8rem; border-radius:16px; box-shadow:var(--shadow-sm); border-left:4px solid var(--primary-color); transition:all 0.3s; }
        .testimonial-card:hover { transform:translateY(-3px); box-shadow:var(--shadow-md); }
        .testimonial-text { font-size:0.95rem; color:#444; line-height:1.6; font-style:italic; margin-bottom:1rem; }
        .testimonial-author { display:flex; align-items:center; gap:0.8rem; }
        .testimonial-avatar { width:40px; height:40px; border-radius:50%; background:var(--primary-color); color:white; display:flex; align-items:center; justify-content:center; font-weight:700; font-size:1.1rem; }
        .testimonial-author span { font-size:0.78rem; color:#888; }

        /* Collaborations */
        .collab-v2 { padding:3rem 1rem 4rem; }
        .collab-grid-v2 { display:grid; grid-template-columns:repeat(auto-fit,minmax(160px,1fr)); gap:1rem; }
        .collab-card-v2 { background:white; padding:1.5rem; border-radius:12px; box-shadow:var(--shadow-sm); font-weight:700; font-size:1rem; color:var(--primary-dark); text-align:center; border:1px solid #eee; transition:all 0.3s; }
        .collab-card-v2:hover { transform:translateY(-3px); box-shadow:var(--shadow-md); border-color:var(--primary-color); }

        @media(max-width:768px) {
          .hero-title-v2 { font-size:1.8rem; }
          .stats-grid { grid-template-columns:repeat(2,1fr); }
          .stats-section { margin:0 1rem; margin-top:-20px; }
          .founder-card-v2 { flex-direction:column; text-align:center; }
          .founder-social { justify-content:center; }
        }
      `}</style>
    </div>
  );
};

export default Home;

