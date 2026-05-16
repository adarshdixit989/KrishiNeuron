import React, { useState } from 'react';

const schemes = [
  {
    id: 1, title: 'PM-KISAN', titleHi: 'पीएम-किसान', icon: '💰', category: 'Financial',
    benefit: '₹6,000/year directly to bank account in 3 installments',
    eligibility: 'All landholding farmer families across India',
    description: 'Pradhan Mantri Kisan Samman Nidhi provides income support of ₹6,000 per year to all farmer families across the country.',
    howToApply: 'Visit pmkisan.gov.in → Register with Aadhaar → Link bank account → Receive funds directly',
    link: 'https://pmkisan.gov.in', color: '#e8f5e9', border: '#2e7d32'
  },
  {
    id: 2, title: 'PMFBY', titleHi: 'प्रधानमंत्री फसल बीमा', icon: '🛡️', category: 'Insurance',
    benefit: 'Crop insurance at just 2% premium for Kharif, 1.5% for Rabi',
    eligibility: 'All farmers including sharecroppers and tenant farmers',
    description: 'Pradhan Mantri Fasal Bima Yojana provides comprehensive crop insurance against natural calamities, pests, and diseases.',
    howToApply: 'Apply through nearest bank branch or CSC center → Pay nominal premium → Claim in case of crop loss',
    link: 'https://pmfby.gov.in', color: '#e3f2fd', border: '#1565c0'
  },
  {
    id: 3, title: 'Kisan Credit Card', titleHi: 'किसान क्रेडिट कार्ड', icon: '💳', category: 'Credit',
    benefit: 'Agricultural loans at just 4% interest (with subvention)',
    eligibility: 'All farmers, fishermen, and animal husbandry farmers',
    description: 'KCC provides short-term formal credit for cultivation, post-harvest expenses, and allied activities at subsidized interest rates.',
    howToApply: 'Visit nearest bank → Fill KCC application form → Submit land documents → Get credit limit approved',
    link: 'https://www.pmjdy.gov.in', color: '#fff3e0', border: '#e65100'
  },
  {
    id: 4, title: 'e-NAM', titleHi: 'ई-नाम', icon: '🏪', category: 'Market',
    benefit: 'Online trading platform connecting 1000+ mandis across India',
    eligibility: 'All farmers registered at APMC mandis',
    description: 'National Agriculture Market is an online trading platform for agricultural commodities, providing better price discovery and transparent transactions.',
    howToApply: 'Register at enam.gov.in → Link with nearest APMC → Upload produce details → Trade online',
    link: 'https://enam.gov.in', color: '#f3e5f5', border: '#7b1fa2'
  },
  {
    id: 5, title: 'Soil Health Card', titleHi: 'मृदा स्वास्थ्य कार्ड', icon: '🧪', category: 'Soil',
    benefit: 'Free soil testing and crop-wise fertilizer recommendations',
    eligibility: 'All farmers in India — Free of cost',
    description: 'Government provides free soil testing and issues Soil Health Cards with crop-wise fertilizer recommendations to improve productivity.',
    howToApply: 'Contact nearest Krishi Vigyan Kendra → Submit soil sample → Receive Soil Health Card with recommendations',
    link: 'https://soilhealth.dac.gov.in', color: '#e8f5e9', border: '#388e3c'
  },
  {
    id: 6, title: 'PM Krishi Sinchai Yojana', titleHi: 'पीएम कृषि सिंचाई', icon: '💧', category: 'Irrigation',
    benefit: 'Subsidy on drip & sprinkler irrigation (up to 55-90%)',
    eligibility: 'All farmers; priority to small & marginal farmers',
    description: 'Provides subsidies for micro-irrigation systems like drip and sprinkler to ensure "Har Khet Ko Pani" (water for every field) and "More Crop Per Drop".',
    howToApply: 'Apply through state agriculture department → Get subsidy approval → Install micro-irrigation → Claim reimbursement',
    link: 'https://pmksy.gov.in', color: '#e0f7fa', border: '#00838f'
  }
];

const categories = ['All', 'Financial', 'Insurance', 'Credit', 'Market', 'Soil', 'Irrigation'];

const Schemes = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [expandedId, setExpandedId] = useState(null);
  const [search, setSearch] = useState('');

  const filtered = schemes.filter(s => {
    const matchCategory = activeCategory === 'All' || s.category === activeCategory;
    const matchSearch = search === '' || s.title.toLowerCase().includes(search.toLowerCase()) || s.titleHi.includes(search) || s.description.toLowerCase().includes(search.toLowerCase());
    return matchCategory && matchSearch;
  });

  return (
    <div className="schemes-page page-enter">
      <section className="schemes-hero">
        <div className="container">
          <h1>🏛️ सरकारी योजनाएं / Government Schemes</h1>
          <p>किसानों के लिए प्रमुख केंद्र सरकार की योजनाएं — Major Central Government Schemes for Farmers</p>
        </div>
      </section>

      <div className="container schemes-content">
        <div className="schemes-controls">
          <div className="schemes-search">
            <span className="search-icon">🔍</span>
            <input type="text" placeholder="योजना खोजें / Search schemes..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <div className="category-chips">
            {categories.map(cat => (
              <button key={cat} className={`chip ${activeCategory === cat ? 'active' : ''}`} onClick={() => setActiveCategory(cat)}>{cat}</button>
            ))}
          </div>
        </div>

        <div className="schemes-grid">
          {filtered.map(scheme => (
            <div key={scheme.id} className="scheme-card" style={{ borderLeft: `4px solid ${scheme.border}`, background: scheme.color }}>
              <div className="scheme-header" onClick={() => setExpandedId(expandedId === scheme.id ? null : scheme.id)}>
                <div className="scheme-icon">{scheme.icon}</div>
                <div className="scheme-titles">
                  <h3>{scheme.title}</h3>
                  <span className="scheme-hi">{scheme.titleHi}</span>
                </div>
                <span className="scheme-badge">{scheme.category}</span>
                <span className="scheme-chevron">{expandedId === scheme.id ? '▲' : '▼'}</span>
              </div>

              <p className="scheme-benefit">✅ {scheme.benefit}</p>

              {expandedId === scheme.id && (
                <div className="scheme-details">
                  <div className="detail-row"><strong>📋 Description:</strong> {scheme.description}</div>
                  <div className="detail-row"><strong>👤 Eligibility:</strong> {scheme.eligibility}</div>
                  <div className="detail-row"><strong>📝 How to Apply:</strong> {scheme.howToApply}</div>
                  <a href={scheme.link} target="_blank" rel="noopener noreferrer" className="scheme-link-btn">🔗 Official Website →</a>
                </div>
              )}
            </div>
          ))}
          {filtered.length === 0 && <p className="no-results">कोई योजना नहीं मिली / No schemes found</p>}
        </div>
      </div>

      <style>{`
        .schemes-hero { background:linear-gradient(135deg,var(--gov-navy),var(--gov-blue)); color:white; padding:3rem 0; text-align:center; border-bottom-left-radius:40px; border-bottom-right-radius:40px; margin-bottom:2rem; }
        .schemes-hero h1 { font-size:2.2rem; color:white; margin-bottom:0.5rem; }
        .schemes-hero p { opacity:0.85; font-size:1rem; }

        .schemes-content { padding-bottom:4rem; }
        .schemes-controls { margin-bottom:2rem; }
        .schemes-search { position:relative; max-width:500px; margin:0 auto 1.5rem; }
        .search-icon { position:absolute; left:14px; top:50%; transform:translateY(-50%); font-size:1.1rem; }
        .schemes-search input { width:100%; padding:0.8rem 1rem 0.8rem 2.8rem; border:2px solid #e0e0e0; border-radius:12px; font-size:1rem; font-family:inherit; outline:none; transition:border-color 0.3s; background:white; }
        .schemes-search input:focus { border-color:var(--gov-blue); }

        .category-chips { display:flex; gap:0.5rem; justify-content:center; flex-wrap:wrap; }
        .chip { padding:0.4rem 1rem; border-radius:20px; font-size:0.85rem; font-weight:600; background:white; color:#555; border:1.5px solid #ddd; transition:all 0.25s; }
        .chip.active { background:var(--gov-navy); color:white; border-color:var(--gov-navy); }
        .chip:hover:not(.active) { border-color:var(--gov-blue); color:var(--gov-blue); }

        .schemes-grid { display:flex; flex-direction:column; gap:1.2rem; max-width:900px; margin:0 auto; }
        .scheme-card { border-radius:14px; padding:1.2rem 1.5rem; transition:all 0.3s; cursor:pointer; }
        .scheme-card:hover { transform:translateY(-2px); box-shadow:var(--shadow-md); }

        .scheme-header { display:flex; align-items:center; gap:0.8rem; }
        .scheme-icon { font-size:2rem; }
        .scheme-titles { flex:1; }
        .scheme-titles h3 { font-size:1.15rem; margin:0; color:var(--text-dark); }
        .scheme-hi { font-size:0.8rem; color:#666; }
        .scheme-badge { background:rgba(0,0,0,0.08); padding:0.2rem 0.7rem; border-radius:12px; font-size:0.72rem; font-weight:600; text-transform:uppercase; letter-spacing:0.5px; }
        .scheme-chevron { font-size:0.8rem; color:#999; }

        .scheme-benefit { margin-top:0.7rem; font-size:0.92rem; color:#333; font-weight:500; }

        .scheme-details { margin-top:1rem; padding-top:1rem; border-top:1px solid rgba(0,0,0,0.1); animation:slideDown 0.3s ease; }
        .detail-row { margin-bottom:0.6rem; font-size:0.9rem; color:#444; line-height:1.6; }
        .scheme-link-btn { display:inline-block; margin-top:0.8rem; padding:0.5rem 1.2rem; background:var(--gov-navy); color:white; border-radius:8px; font-size:0.85rem; font-weight:600; transition:all 0.3s; }
        .scheme-link-btn:hover { background:var(--gov-blue); transform:translateY(-1px); }

        .no-results { text-align:center; color:#999; font-size:1.1rem; padding:3rem 0; }

        @keyframes slideDown { from{opacity:0;transform:translateY(-10px)} to{opacity:1;transform:translateY(0)} }

        @media(max-width:768px) {
          .schemes-hero h1 { font-size:1.5rem; }
          .scheme-header { flex-wrap:wrap; }
          .scheme-badge { order:3; }
        }
      `}</style>
    </div>
  );
};

export default Schemes;

