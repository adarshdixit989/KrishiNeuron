import React, { useState } from 'react';

const Solutions = () => {
  const solutions = [
    { title: "Pest Infestation (Stem Borer)", category: "Pest", icon: "🐛", severity: "High",
      problem: "Leaves turning yellow, holes in stems, and drying central shoot (dead heart).",
      solution: "Apply Neem Oil (5ml/liter water) or use Pheromone traps (5-10 per acre). Release Trichogramma chilonis at 20 days after transplanting. For severe cases, apply Chlorantraniliprole 18.5 SC." },
    { title: "Soil Salinity & Alkalinity", category: "Soil", icon: "🧪", severity: "Medium",
      problem: "White salt crust on soil surface, stunted plant growth, and leaf burn.",
      solution: "Improve drainage to leach salts. Apply Gypsum based on soil test. Use salt-tolerant crops like Barley, Cotton, or Spinach. Incorporate organic matter (FYM)." },
    { title: "Water Scarcity & Irrigation", category: "Water", icon: "💧", severity: "High",
      problem: "Low groundwater levels, drying crops, and inefficient water use.",
      solution: "Adopt Drip or Sprinkler Irrigation (saves 30-50% water). Practice Mulching to retain moisture. Implement rainwater harvesting. Shift to Millets or Pulses." },
    { title: "Fungal Diseases (Blights)", category: "Disease", icon: "🍄", severity: "High",
      problem: "Powdery growth on leaves, brown spots (Blight), or rotting roots.",
      solution: "Use Carbendazim or Mancozeb. Try Sour Milk spray (1:10). Ensure proper spacing and sunlight penetration." },
    { title: "Nutrient Deficiency (N/Zn)", category: "Soil", icon: "🌿", severity: "Medium",
      problem: "Yellowing of older leaves (Nitrogen) or dusty brown spots (Zinc).",
      solution: "For N: Apply Urea in split doses, grow leguminous cover crops. For Zinc: Apply Zinc Sulfate (25kg/ha) or foliar spray of 0.5% Zinc Sulfate + Lime." },
    { title: "Weed Management", category: "Pest", icon: "🌱", severity: "Low",
      problem: "Excessive weed growth competing for nutrients and water.",
      solution: "Practice crop rotation and intercropping. Use mechanical weeding or mulching. Pre-emergence herbicides like Pendimethalin." },
    { title: "Market Price Fluctuation", category: "Market", icon: "📊", severity: "Medium",
      problem: "Uncertainty in crop prices leading to financial loss.",
      solution: "Check e-NAM for real-time prices. Use cold storage. Diversify crops. Form FPOs for better bargaining power." },
    { title: "Weather Uncertainty", category: "Weather", icon: "⛈️", severity: "High",
      problem: "Crop damage due to extreme cold (frost) or heatwaves.",
      solution: "For Frost: Irrigate lightly, create smoke cover. For Heatwave: Frequent light irrigation, shade nets, apply Potassium." },
    { title: "Post-Harvest Loss", category: "Market", icon: "📦", severity: "High",
      problem: "Up to 30% crop lost due to poor storage and handling after harvest.",
      solution: "Use hermetic storage bags or metal bins. Dry grains to safe moisture (<14%). Avoid ground storage. Use cold chains for perishables." },
    { title: "Seed Quality Issues", category: "Soil", icon: "🌰", severity: "Medium",
      problem: "Poor germination rates and weak seedlings from low-quality seeds.",
      solution: "Buy certified seeds from government seed banks. Treat seeds with Thiram/Carbendazim before sowing. Conduct germination test at home." },
    { title: "Climate Change Adaptation", category: "Weather", icon: "🌍", severity: "High",
      problem: "Shifting rainfall patterns and rising temperatures affecting traditional crops.",
      solution: "Adopt climate-resilient varieties (drought/flood tolerant). Diversify with short-duration crops. Use conservation agriculture techniques." },
    { title: "Organic Farming Transition", category: "Soil", icon: "🌿", severity: "Low",
      problem: "High chemical input costs and soil degradation from conventional farming.",
      solution: "Start with Vermicomposting and Jeevamrut preparation. Register under PGS-India for organic certification. Grow niche organic crops for premium pricing." },
  ];

  const categories = ['All', 'Pest', 'Soil', 'Water', 'Disease', 'Market', 'Weather'];
  const [expanded, setExpanded] = useState(null);
  const [activeCategory, setActiveCategory] = useState('All');
  const [search, setSearch] = useState('');

  const filtered = solutions.filter(s => {
    const matchCat = activeCategory === 'All' || s.category === activeCategory;
    const matchSearch = search === '' || s.title.toLowerCase().includes(search.toLowerCase()) || s.problem.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const severityColor = { High: '#d32f2f', Medium: '#ff9800', Low: '#2e7d32' };

  return (
    <div className="solutions-v2 page-enter">
      <section className="solutions-hero">
        <div className="container">
          <h1>🌾 Farming Solutions / कृषि समाधान</h1>
          <p>Common farming problems with expert solutions — {solutions.length} solutions available</p>
        </div>
      </section>

      <div className="container solutions-body">
        <div className="solutions-controls">
          <div className="solutions-search">
            <span className="s-search-icon">🔍</span>
            <input type="text" placeholder="Search problems... / समस्या खोजें..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <div className="category-chips">
            {categories.map(cat => (
              <button key={cat} className={`chip ${activeCategory === cat ? 'active' : ''}`} onClick={() => setActiveCategory(cat)}>{cat}</button>
            ))}
          </div>
        </div>

        <p className="results-count">{filtered.length} solution{filtered.length !== 1 ? 's' : ''} found</p>

        <div className="solutions-list-v2">
          {filtered.map((item, index) => (
            <div key={index} className="solution-card-v2" onClick={() => setExpanded(expanded === index ? null : index)}>
              <div className="sc-header">
                <span className="sc-icon">{item.icon}</span>
                <div className="sc-titles">
                  <h3>{item.title}</h3>
                  <div className="sc-meta">
                    <span className="sc-category">{item.category}</span>
                    <span className="sc-severity" style={{ background: severityColor[item.severity] + '20', color: severityColor[item.severity] }}>{item.severity} Priority</span>
                  </div>
                </div>
                <span className={`sc-chevron ${expanded === index ? 'open' : ''}`}>▼</span>
              </div>
              {expanded === index && (
                <div className="sc-body">
                  <div className="sc-problem"><strong>🚨 Problem:</strong> {item.problem}</div>
                  <div className="sc-solution"><strong>✅ Solution:</strong> {item.solution}</div>
                </div>
              )}
            </div>
          ))}
          {filtered.length === 0 && <p className="no-results">कोई समाधान नहीं मिला / No solutions found</p>}
        </div>
      </div>

      <style>{`
        .solutions-hero { background:linear-gradient(135deg,#1b5e20,#388e3c,#66bb6a); color:white; padding:3rem 0; text-align:center; border-bottom-left-radius:40px; border-bottom-right-radius:40px; margin-bottom:2rem; }
        .solutions-hero h1 { font-size:2.2rem; color:white; margin-bottom:0.5rem; }
        .solutions-hero p { opacity:0.85; }

        .solutions-body { padding-bottom:4rem; }
        .solutions-controls { margin-bottom:1.5rem; }
        .solutions-search { position:relative; max-width:500px; margin:0 auto 1.2rem; }
        .s-search-icon { position:absolute; left:14px; top:50%; transform:translateY(-50%); }
        .solutions-search input { width:100%; padding:0.8rem 1rem 0.8rem 2.8rem; border:2px solid #e0e0e0; border-radius:12px; font-size:1rem; font-family:inherit; outline:none; background:white; transition:border-color 0.3s; }
        .solutions-search input:focus { border-color:var(--primary-color); }
        .category-chips { display:flex; gap:0.5rem; justify-content:center; flex-wrap:wrap; }
        .chip { padding:0.4rem 1rem; border-radius:20px; font-size:0.85rem; font-weight:600; background:white; color:#555; border:1.5px solid #ddd; transition:all 0.25s; }
        .chip.active { background:var(--primary-color); color:white; border-color:var(--primary-color); }
        .chip:hover:not(.active) { border-color:var(--primary-color); color:var(--primary-color); }

        .results-count { text-align:center; color:#999; font-size:0.85rem; margin-bottom:1.5rem; }

        .solutions-list-v2 { display:flex; flex-direction:column; gap:1rem; max-width:850px; margin:0 auto; }
        .solution-card-v2 { background:white; border-radius:14px; padding:1.2rem 1.5rem; cursor:pointer; transition:all 0.3s; box-shadow:var(--shadow-sm); border:1px solid rgba(0,0,0,0.05); }
        .solution-card-v2:hover { box-shadow:var(--shadow-md); transform:translateY(-2px); }

        .sc-header { display:flex; align-items:center; gap:1rem; }
        .sc-icon { font-size:2rem; }
        .sc-titles { flex:1; }
        .sc-titles h3 { font-size:1.05rem; margin-bottom:0.3rem; color:var(--text-dark); }
        .sc-meta { display:flex; gap:0.5rem; flex-wrap:wrap; }
        .sc-category { background:#e8f5e9; color:#2e7d32; padding:0.15rem 0.6rem; border-radius:6px; font-size:0.72rem; font-weight:600; }
        .sc-severity { padding:0.15rem 0.6rem; border-radius:6px; font-size:0.72rem; font-weight:600; }
        .sc-chevron { font-size:0.8rem; color:#999; transition:transform 0.3s; }
        .sc-chevron.open { transform:rotate(180deg); }

        .sc-body { margin-top:1rem; padding-top:1rem; border-top:1px solid #f0f0f0; animation:slideDown 0.3s ease; }
        .sc-problem { background:#fff3e0; padding:0.8rem 1rem; border-radius:10px; margin-bottom:0.8rem; font-size:0.9rem; color:#e65100; border-left:3px solid #ff9800; }
        .sc-solution { background:#e8f5e9; padding:0.8rem 1rem; border-radius:10px; font-size:0.9rem; color:#1b5e20; border-left:3px solid #2e7d32; line-height:1.6; }

        .no-results { text-align:center; color:#999; padding:3rem 0; font-size:1.1rem; }

        @keyframes slideDown { from{opacity:0;transform:translateY(-10px)} to{opacity:1;transform:translateY(0)} }

        @media(max-width:768px) {
          .solutions-hero h1 { font-size:1.5rem; }
          .sc-header { flex-wrap:wrap; }
        }
      `}</style>
    </div>
  );
};

export default Solutions;

