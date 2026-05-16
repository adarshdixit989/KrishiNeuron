import React, { useState } from 'react';

const cropData = {
  'Wheat':     { msp: 2275, season: 'Rabi',   avgYield: 20, avgCost: 15000 },
  'Rice':      { msp: 2203, season: 'Kharif', avgYield: 25, avgCost: 18000 },
  'Corn':      { msp: 2090, season: 'Kharif', avgYield: 30, avgCost: 12000 },
  'Cotton':    { msp: 7020, season: 'Kharif', avgYield: 8,  avgCost: 25000 },
  'Sugarcane': { msp: 315,  season: 'Both',   avgYield: 350, avgCost: 35000 },
  'Soybean':   { msp: 4600, season: 'Kharif', avgYield: 10, avgCost: 14000 },
  'Mustard':   { msp: 5650, season: 'Rabi',   avgYield: 8,  avgCost: 12000 },
  'Gram':      { msp: 5440, season: 'Rabi',   avgYield: 10, avgCost: 13000 },
  'Potato':    { msp: 1500, season: 'Rabi',   avgYield: 100, avgCost: 40000 },
  'Onion':     { msp: 1200, season: 'Rabi',   avgYield: 80, avgCost: 30000 },
};

const seasonEmoji = { Kharif: '🌧️', Rabi: '❄️', Both: '🌞' };

const Calculator = () => {
  const [formData, setFormData] = useState({ area: '', crop: 'Wheat', costPerAcre: '', yieldPerAcre: '', marketPrice: '' });
  const [result, setResult] = useState(null);
  const [season, setSeason] = useState('All');

  const handleChange = (e) => {
    const newData = { ...formData, [e.target.name]: e.target.value };
    if (e.target.name === 'crop') {
      const cd = cropData[e.target.value];
      if (cd) {
        newData.marketPrice = cd.msp.toString();
        newData.costPerAcre = cd.avgCost.toString();
        newData.yieldPerAcre = cd.avgYield.toString();
      }
    }
    setFormData(newData);
  };

  const calculateProfit = (e) => {
    e.preventDefault();
    const area = parseFloat(formData.area);
    const cost = parseFloat(formData.costPerAcre);
    const yieldAmt = parseFloat(formData.yieldPerAcre);
    const price = parseFloat(formData.marketPrice);
    if (isNaN(area) || isNaN(cost) || isNaN(yieldAmt) || isNaN(price)) { alert("Please enter valid numbers"); return; }

    const totalCost = area * cost;
    const totalProduction = area * yieldAmt;
    const totalRevenue = totalProduction * price;
    const netProfit = totalRevenue - totalCost;
    const profitPercent = totalCost > 0 ? ((netProfit / totalCost) * 100).toFixed(1) : 0;

    setResult({ totalCost, totalProduction, totalRevenue, netProfit, profitPercent });
  };

  const filteredCrops = Object.entries(cropData).filter(([_, d]) => season === 'All' || d.season === season || d.season === 'Both');

  const maxBar = result ? Math.max(result.totalCost, result.totalRevenue) : 1;

  return (
    <div className="calc-v2 page-enter">
      <section className="calc-hero">
        <div className="container">
          <h1>💰 Profit Calculator / लाभ कैलकुलेटर</h1>
          <p>Estimate your farming costs and profits with MSP data</p>
        </div>
      </section>

      <div className="container calc-body">
        {/* Season Filter */}
        <div className="season-filter">
          {['All', 'Kharif', 'Rabi'].map(s => (
            <button key={s} className={`season-btn ${season === s ? 'active' : ''}`} onClick={() => setSeason(s)}>
              {seasonEmoji[s] || '📋'} {s}
            </button>
          ))}
        </div>

        <div className="calc-layout-v2">
          <form className="calc-form-v2" onSubmit={calculateProfit}>
            <div className="fg"><label>Crop / फसल</label>
              <select name="crop" value={formData.crop} onChange={handleChange} className="cinput">
                {filteredCrops.map(([name, d]) => (
                  <option key={name} value={name}>{name} ({d.season}) — MSP ₹{d.msp}</option>
                ))}
              </select>
            </div>

            {cropData[formData.crop] && (
              <div className="msp-badge">
                📋 MSP: ₹{cropData[formData.crop].msp}/quintal | Season: {seasonEmoji[cropData[formData.crop].season]} {cropData[formData.crop].season}
              </div>
            )}

            <div className="fg"><label>Land Area (Acres) / भूमि क्षेत्र</label>
              <input type="number" name="area" value={formData.area} onChange={handleChange} placeholder="e.g. 5" className="cinput" required /></div>

            <div className="fg"><label>Cost of Cultivation (₹/Acre) / लागत</label>
              <input type="number" name="costPerAcre" value={formData.costPerAcre} onChange={handleChange} placeholder="e.g. 15000" className="cinput" required /></div>

            <div className="fg"><label>Expected Yield (Quintals/Acre) / उपज</label>
              <input type="number" name="yieldPerAcre" value={formData.yieldPerAcre} onChange={handleChange} placeholder="e.g. 20" className="cinput" required /></div>

            <div className="fg"><label>Market Price (₹/Quintal) / बाज़ार भाव</label>
              <input type="number" name="marketPrice" value={formData.marketPrice} onChange={handleChange} placeholder="e.g. 2200" className="cinput" required /></div>

            <button type="submit" className="calc-submit">📊 Calculate Profit / लाभ गणना करें</button>
          </form>

          {result && (
            <div className="result-v2">
              <h3>📊 Results / परिणाम</h3>

              {/* Visual Bar */}
              <div className="result-bars">
                <div className="rbar"><span className="rbar-label">Cost</span><div className="rbar-track"><div className="rbar-fill cost-bar" style={{ width: `${(result.totalCost/maxBar)*100}%` }}></div></div><span className="rbar-val">₹{result.totalCost.toLocaleString()}</span></div>
                <div className="rbar"><span className="rbar-label">Revenue</span><div className="rbar-track"><div className="rbar-fill rev-bar" style={{ width: `${(result.totalRevenue/maxBar)*100}%` }}></div></div><span className="rbar-val">₹{result.totalRevenue.toLocaleString()}</span></div>
              </div>

              <div className="result-divider"></div>

              <div className={`result-profit ${result.netProfit >= 0 ? 'profit-pos' : 'profit-neg'}`}>
                <div className="profit-label">Net Profit / शुद्ध लाभ</div>
                <div className="profit-value">₹{result.netProfit.toLocaleString()}</div>
                <div className="profit-percent">{result.netProfit >= 0 ? '📈' : '📉'} {result.profitPercent}% {result.netProfit >= 0 ? 'return' : 'loss'}</div>
              </div>

              <div className="result-extra">
                <span>🌾 Total Production: {result.totalProduction.toLocaleString()} quintals</span>
              </div>
            </div>
          )}
        </div>
      </div>

      <style>{`
        .calc-hero { background:linear-gradient(135deg,#4a148c,#7b1fa2,#ab47bc); color:white; padding:3rem 0; text-align:center; border-bottom-left-radius:40px; border-bottom-right-radius:40px; margin-bottom:2rem; }
        .calc-hero h1 { font-size:2.2rem; color:white; margin-bottom:0.5rem; }
        .calc-hero p { opacity:0.85; }

        .calc-body { padding-bottom:4rem; }

        .season-filter { display:flex; gap:0.5rem; justify-content:center; margin-bottom:2rem; }
        .season-btn { padding:0.5rem 1.2rem; border-radius:10px; font-size:0.9rem; font-weight:600; background:white; color:#555; border:1.5px solid #ddd; transition:all 0.25s; }
        .season-btn.active { background:var(--gov-navy); color:white; border-color:var(--gov-navy); }

        .calc-layout-v2 { display:flex; flex-wrap:wrap; gap:2rem; justify-content:center; }
        .calc-form-v2 { flex:1; min-width:320px; max-width:500px; background:white; padding:2rem; border-radius:16px; box-shadow:var(--shadow-md); }

        .fg { margin-bottom:1rem; }
        .fg label { display:block; margin-bottom:0.4rem; font-weight:600; font-size:0.88rem; color:#37474f; }
        .cinput { width:100%; padding:0.7rem 1rem; border:1.5px solid #e0e0e0; border-radius:10px; font-size:0.95rem; font-family:inherit; outline:none; transition:border-color 0.3s; background:#fafafa; }
        .cinput:focus { border-color:var(--gov-blue); background:white; }

        .msp-badge { background:#e8f5e9; padding:0.6rem 1rem; border-radius:10px; font-size:0.85rem; color:#1b5e20; margin-bottom:1rem; font-weight:500; border-left:3px solid #2e7d32; }

        .calc-submit { width:100%; padding:0.85rem; background:linear-gradient(135deg,#4a148c,#7b1fa2); color:white; border:none; border-radius:10px; font-size:1rem; font-weight:700; cursor:pointer; transition:all 0.3s; margin-top:0.5rem; }
        .calc-submit:hover { transform:translateY(-2px); box-shadow:0 6px 20px rgba(123,31,162,0.35); }

        .result-v2 { flex:1; min-width:320px; max-width:450px; background:white; padding:2rem; border-radius:16px; box-shadow:var(--shadow-md); height:fit-content; animation:pageIn 0.4s ease; }
        .result-v2 h3 { text-align:center; margin-bottom:1.5rem; font-size:1.1rem; }

        .result-bars { display:flex; flex-direction:column; gap:1rem; margin-bottom:1.5rem; }
        .rbar { display:flex; align-items:center; gap:0.6rem; }
        .rbar-label { font-size:0.8rem; font-weight:600; width:60px; color:#666; }
        .rbar-track { flex:1; height:24px; background:#f5f5f5; border-radius:12px; overflow:hidden; }
        .rbar-fill { height:100%; border-radius:12px; transition:width 0.8s ease; }
        .cost-bar { background:linear-gradient(90deg,#ef5350,#d32f2f); }
        .rev-bar { background:linear-gradient(90deg,#66bb6a,#2e7d32); }
        .rbar-val { font-size:0.85rem; font-weight:700; min-width:100px; text-align:right; }

        .result-divider { height:1px; background:#e0e0e0; margin:1rem 0; }

        .result-profit { text-align:center; padding:1.2rem; border-radius:14px; }
        .profit-pos { background:#e8f5e9; }
        .profit-neg { background:#ffebee; }
        .profit-label { font-size:0.85rem; color:#666; margin-bottom:0.3rem; }
        .profit-value { font-size:2rem; font-weight:900; }
        .profit-pos .profit-value { color:#2e7d32; }
        .profit-neg .profit-value { color:#d32f2f; }
        .profit-percent { font-size:0.9rem; margin-top:0.3rem; }

        .result-extra { margin-top:1rem; text-align:center; font-size:0.85rem; color:#666; }

        @media(max-width:768px) {
          .calc-hero h1 { font-size:1.5rem; }
        }
      `}</style>
    </div>
  );
};

export default Calculator;

