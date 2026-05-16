import React, { useState } from 'react';

const technologies = [
  { icon: "🚁", title: "Agri-Drones", stat: "30% less chemicals", statIcon: "🧪",
    description: "Drones for precision pesticide spraying, crop monitoring, and health assessment. Save 30% chemicals and 90% water vs traditional spraying.",
    details: "Agricultural drones equipped with multispectral cameras can detect crop stress, nutrient deficiencies, and pest infestations before they're visible to the naked eye. They can spray pesticides precisely where needed.",
    link: "https://en.wikipedia.org/wiki/Agricultural_drone", color: "#e3f2fd", border: "#1565c0" },
  { icon: "💧", title: "Smart Irrigation", stat: "50% water saved", statIcon: "💦",
    description: "IoT-based sensors detect soil moisture and automate water pumps. Prevents over-watering and saves electricity.",
    details: "Smart irrigation combines soil moisture sensors, weather data, and AI to deliver the exact amount of water each crop needs. Systems can be controlled via mobile apps remotely.",
    link: "https://en.wikipedia.org/wiki/Smart_irrigation", color: "#e0f7fa", border: "#00838f" },
  { icon: "🌱", title: "Hydroponics", stat: "90% less water", statIcon: "🏙️",
    description: "Soilless farming using mineral nutrient solutions. Ideal for urban areas with limited space.",
    details: "Hydroponics allows year-round farming in controlled environments. Crops grow 2x faster with up to 90% less water than traditional methods. Perfect for leafy greens and herbs.",
    link: "https://en.wikipedia.org/wiki/Hydroponics", color: "#e8f5e9", border: "#2e7d32" },
  { icon: "🤖", title: "AI Crop Detection", stat: "95% accuracy", statIcon: "📸",
    description: "Machine learning models identify diseases, pests, and nutrient deficiencies from crop photos instantly.",
    details: "Upload a photo of your crop leaf and AI models trained on millions of images can detect 30+ diseases across 15+ crops. Available in Hindi and regional languages.",
    link: "https://en.wikipedia.org/wiki/Precision_agriculture", color: "#f3e5f5", border: "#7b1fa2" },
  { icon: "📡", title: "IoT Soil Sensors", stat: "Real-time data", statIcon: "📊",
    description: "Buried sensors measure soil pH, NPK levels, moisture, and temperature — sending data to your phone.",
    details: "Low-cost IoT soil sensors from Indian startups can monitor 6+ soil parameters continuously. Data syncs to cloud dashboards for actionable insights on fertilization and irrigation.",
    link: "https://en.wikipedia.org/wiki/Precision_agriculture", color: "#fff3e0", border: "#e65100" },
  { icon: "☀️", title: "Solar-Powered Pumps", stat: "Zero electricity cost", statIcon: "⚡",
    description: "Government-subsidized solar pumps for irrigation — eliminating electricity bills for farmers.",
    details: "Under PM-KUSUM scheme, farmers get up to 90% subsidy on solar pumps. A 5HP solar pump can irrigate 4-5 acres and has 25-year lifespan with minimal maintenance.",
    link: "https://mnre.gov.in/solar/schemes", color: "#fffde7", border: "#f9a825" },
];

const Technology = () => {
  const [flipped, setFlipped] = useState(null);

  return (
    <div className="tech-v2 page-enter">
      <section className="tech-hero">
        <div className="container">
          <h1>🚜 Modern Agriculture Technology / आधुनिक कृषि तकनीक</h1>
          <p>Explore how new technologies are revolutionizing Indian farming</p>
        </div>
      </section>

      <div className="container tech-body">
        {/* Stats Bar */}
        <div className="tech-stats-bar">
          {[
            { num: '30%', label: 'Less Chemicals', icon: '🧪' },
            { num: '50%', label: 'Water Saved', icon: '💧' },
            { num: '2x', label: 'Faster Growth', icon: '🌱' },
            { num: '90%', label: 'Subsidy Available', icon: '💰' },
          ].map((s, i) => (
            <div key={i} className="ts-item">
              <span className="ts-icon">{s.icon}</span>
              <span className="ts-num">{s.num}</span>
              <span className="ts-label">{s.label}</span>
            </div>
          ))}
        </div>

        <div className="tech-grid-v2">
          {technologies.map((tech, index) => (
            <div key={index} className={`tech-card-v2 ${flipped === index ? 'flipped' : ''}`}
              style={{ borderTop: `4px solid ${tech.border}` }}
              onClick={() => setFlipped(flipped === index ? null : index)}>

              {flipped !== index ? (
                <div className="tc-front" style={{ background: tech.color }}>
                  <div className="tc-icon">{tech.icon}</div>
                  <h3>{tech.title}</h3>
                  <p className="tc-desc">{tech.description}</p>
                  <div className="tc-stat">
                    <span>{tech.statIcon}</span> <strong>{tech.stat}</strong>
                  </div>
                  <span className="tc-flip-hint">Tap for details →</span>
                </div>
              ) : (
                <div className="tc-back">
                  <h3>{tech.icon} {tech.title}</h3>
                  <p className="tc-details">{tech.details}</p>
                  <a href={tech.link} target="_blank" rel="noopener noreferrer" className="tc-link" onClick={e => e.stopPropagation()}>
                    📖 Learn More →
                  </a>
                  <span className="tc-flip-hint">Tap to go back ←</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .tech-hero { background:linear-gradient(135deg,#e65100,#ff9800,#ffb74d); color:white; padding:3rem 0; text-align:center; border-bottom-left-radius:40px; border-bottom-right-radius:40px; margin-bottom:2rem; }
        .tech-hero h1 { font-size:2rem; color:white; margin-bottom:0.5rem; }
        .tech-hero p { opacity:0.9; }

        .tech-body { padding-bottom:4rem; }

        .tech-stats-bar { display:grid; grid-template-columns:repeat(4,1fr); background:white; border-radius:16px; box-shadow:var(--shadow-md); margin-bottom:2.5rem; overflow:hidden; }
        .ts-item { display:flex; flex-direction:column; align-items:center; padding:1.2rem 0.5rem; gap:0.2rem; border-right:1px solid #f0f0f0; }
        .ts-item:last-child { border-right:none; }
        .ts-icon { font-size:1.5rem; }
        .ts-num { font-size:1.5rem; font-weight:900; color:var(--primary-dark); }
        .ts-label { font-size:0.75rem; color:#888; }

        .tech-grid-v2 { display:grid; grid-template-columns:repeat(auto-fit,minmax(320px,1fr)); gap:1.5rem; }
        .tech-card-v2 { border-radius:16px; cursor:pointer; transition:all 0.4s; min-height:280px; }
        .tech-card-v2:hover { transform:translateY(-4px); box-shadow:var(--shadow-lg); }

        .tc-front,.tc-back { padding:2rem; border-radius:16px; height:100%; display:flex; flex-direction:column; }
        .tc-front { animation:fadeIn 0.3s ease; }
        .tc-back { background:white; animation:fadeIn 0.3s ease; box-shadow:var(--shadow-sm); }
        @keyframes fadeIn { from{opacity:0} to{opacity:1} }

        .tc-icon { font-size:3rem; margin-bottom:0.8rem; }
        .tc-front h3,.tc-back h3 { font-size:1.2rem; color:var(--primary-dark); margin-bottom:0.6rem; }
        .tc-desc { color:#555; font-size:0.9rem; line-height:1.5; flex:1; }
        .tc-stat { margin-top:1rem; padding:0.5rem 0.8rem; background:rgba(0,0,0,0.06); border-radius:8px; font-size:0.85rem; display:inline-flex; gap:0.3rem; align-items:center; width:fit-content; }
        .tc-details { color:#555; font-size:0.9rem; line-height:1.7; flex:1; margin-bottom:1rem; }
        .tc-link { display:inline-block; padding:0.5rem 1.2rem; background:var(--primary-color); color:white; border-radius:8px; font-size:0.85rem; font-weight:600; transition:all 0.3s; width:fit-content; }
        .tc-link:hover { background:var(--primary-dark); }
        .tc-flip-hint { font-size:0.75rem; color:#aaa; margin-top:0.8rem; }

        @media(max-width:768px) {
          .tech-hero h1 { font-size:1.4rem; }
          .tech-stats-bar { grid-template-columns:repeat(2,1fr); }
          .ts-item { border-bottom:1px solid #f0f0f0; }
        }
      `}</style>
    </div>
  );
};

export default Technology;

