import React, { useState, useEffect } from 'react';

const weatherIcons = {
  0: '☀️', 1: '🌤️', 2: '⛅', 3: '☁️', 45: '🌫️', 48: '🌫️',
  51: '🌦️', 53: '🌦️', 55: '🌧️', 61: '🌧️', 63: '🌧️', 65: '🌧️',
  71: '🌨️', 73: '🌨️', 75: '❄️', 80: '🌦️', 81: '🌧️', 82: '⛈️',
  95: '⛈️', 96: '⛈️', 99: '⛈️'
};

const getWeatherIcon = (code) => weatherIcons[code] || '🌤️';

const getFarmingAdvisory = (temp, wind, rain) => {
  const advisories = [];
  if (temp > 40) advisories.push({ icon: '🔥', text: 'Extreme heat — irrigate fields in early morning/evening only', type: 'danger' });
  else if (temp > 35) advisories.push({ icon: '☀️', text: 'Hot weather — maintain soil moisture, use mulching', type: 'warning' });
  else if (temp < 5) advisories.push({ icon: '❄️', text: 'Frost risk — protect nurseries, light irrigation in evening', type: 'danger' });
  else if (temp >= 20 && temp <= 30) advisories.push({ icon: '✅', text: 'Ideal temperature for most crops — good for sowing/transplanting', type: 'good' });

  if (rain > 10) advisories.push({ icon: '🌧️', text: 'Heavy rain expected — avoid spraying pesticides today', type: 'warning' });
  else if (rain > 0 && rain <= 5) advisories.push({ icon: '🌦️', text: 'Light rain — good for recently sown seeds', type: 'good' });
  else if (rain === 0) advisories.push({ icon: '💧', text: 'No rain expected — ensure irrigation for water-needy crops', type: 'info' });

  if (wind > 30) advisories.push({ icon: '💨', text: 'Strong winds — secure crop covers and avoid spraying', type: 'warning' });
  return advisories;
};

const cities = {
  "delhi": { lat: 28.61, long: 77.20, name: "New Delhi", state: "Delhi" },
  "mumbai": { lat: 19.07, long: 72.87, name: "Mumbai", state: "Maharashtra" },
  "bangalore": { lat: 12.97, long: 77.59, name: "Bengaluru", state: "Karnataka" },
  "chennai": { lat: 13.08, long: 80.27, name: "Chennai", state: "Tamil Nadu" },
  "bhopal": { lat: 23.25, long: 77.41, name: "Bhopal", state: "Madhya Pradesh" },
  "lucknow": { lat: 26.85, long: 80.95, name: "Lucknow", state: "Uttar Pradesh" },
  "jaipur": { lat: 26.92, long: 75.78, name: "Jaipur", state: "Rajasthan" },
  "kolkata": { lat: 22.57, long: 88.36, name: "Kolkata", state: "West Bengal" },
  "hyderabad": { lat: 17.38, long: 78.49, name: "Hyderabad", state: "Telangana" },
  "pune": { lat: 18.52, long: 73.85, name: "Pune", state: "Maharashtra" },
  "patna": { lat: 25.61, long: 85.14, name: "Patna", state: "Bihar" },
  "chandigarh": { lat: 30.73, long: 76.78, name: "Chandigarh", state: "Punjab" },
  "indore": { lat: 22.72, long: 75.86, name: "Indore", state: "Madhya Pradesh" },
  "nagpur": { lat: 21.15, long: 79.09, name: "Nagpur", state: "Maharashtra" },
  "varanasi": { lat: 25.32, long: 83.01, name: "Varanasi", state: "Uttar Pradesh" },
};

const Weather = () => {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [location, setLocation] = useState({ lat: 23.25, long: 77.41, name: 'Bhopal', state: 'Madhya Pradesh' });
  const [gpsLoading, setGpsLoading] = useState(false);

  useEffect(() => { fetchWeather(); }, [location]);

  const fetchWeather = async () => {
    setLoading(true);
    try {
      const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${location.lat}&longitude=${location.long}&current_weather=true&hourly=temperature_2m,relativehumidity_2m,rain,windspeed_10m&daily=temperature_2m_max,temperature_2m_min,rain_sum,weathercode&timezone=auto`);
      const data = await response.json();
      setWeather(data);
    } catch (error) { console.error("Error fetching weather:", error); }
    finally { setLoading(false); }
  };

  const handleCityChange = (e) => {
    const selected = cities[e.target.value];
    if (selected) setLocation(selected);
  };

  const useMyLocation = () => {
    if (!navigator.geolocation) return;
    setGpsLoading(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => { setLocation({ lat: pos.coords.latitude, long: pos.coords.longitude, name: 'Your Location', state: 'GPS' }); setGpsLoading(false); },
      () => { setGpsLoading(false); alert('Location access denied'); }
    );
  };

  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const getDayName = (dateStr) => { const d = new Date(dateStr); return dayNames[d.getDay()]; };

  return (
    <div className="weather-page-v2 page-enter">
      <section className="weather-hero">
        <div className="container">
          <h1>🌦️ Weather Forecast / मौसम पूर्वानुमान</h1>
          <p>Real-time weather data with farming advisories for Indian farmers</p>
        </div>
      </section>

      <div className="container weather-body">
        <div className="weather-controls-v2">
          <select onChange={handleCityChange} className="city-select-v2" defaultValue="bhopal">
            {Object.entries(cities).map(([key, city]) => (
              <option key={key} value={key}>{city.name}, {city.state}</option>
            ))}
          </select>
          <button className="gps-btn" onClick={useMyLocation} disabled={gpsLoading}>
            {gpsLoading ? '📡 Getting...' : '📍 Use My Location'}
          </button>
          <button className="refresh-btn" onClick={fetchWeather}>🔄 Refresh</button>
        </div>

        {loading ? (
          <div className="loading">Loading weather data...</div>
        ) : weather ? (
          <div className="weather-dashboard-v2">
            {/* Current Weather */}
            <div className="current-card">
              <div className="current-top">
                <div className="current-icon">{getWeatherIcon(weather.current_weather.weathercode)}</div>
                <div className="current-temp">{weather.current_weather.temperature}°C</div>
              </div>
              <h3 className="current-city">{location.name}, {location.state}</h3>
              <div className="current-details">
                <div className="detail-chip">💨 {weather.current_weather.windspeed} km/h</div>
                <div className="detail-chip">🧭 {weather.current_weather.winddirection}°</div>
                {weather.hourly && <div className="detail-chip">💧 {weather.hourly.relativehumidity_2m[0]}% Humidity</div>}
              </div>
            </div>

            {/* Farming Advisory */}
            <div className="advisory-section">
              <h3>🌾 Farming Advisory / कृषि सलाह</h3>
              <div className="advisory-list">
                {getFarmingAdvisory(weather.current_weather.temperature, weather.current_weather.windspeed, weather.daily?.rain_sum?.[0] || 0).map((a, i) => (
                  <div key={i} className={`advisory-item advisory-${a.type}`}>
                    <span className="advisory-icon">{a.icon}</span>
                    <span>{a.text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 7-Day Forecast */}
            <h3 className="forecast-title">📅 7-Day Forecast</h3>
            <div className="forecast-grid-v2">
              {weather.daily.time.map((day, index) => (
                <div key={day} className="forecast-card-v2">
                  <p className="fc-day">{getDayName(day)}</p>
                  <p className="fc-date">{day.slice(5)}</p>
                  <div className="fc-icon">{getWeatherIcon(weather.daily.weathercode?.[index] || 0)}</div>
                  <p className="fc-max">{weather.daily.temperature_2m_max[index]}°</p>
                  <p className="fc-min">{weather.daily.temperature_2m_min[index]}°</p>
                  <p className="fc-rain">💧 {weather.daily.rain_sum[index]}mm</p>
                </div>
              ))}
            </div>
          </div>
        ) : <p style={{textAlign:'center'}}>Failed to load weather data.</p>}
      </div>

      <style>{`
        .weather-hero { background:linear-gradient(135deg,#0d47a1,#1976d2,#42a5f5); color:white; padding:3rem 0; text-align:center; border-bottom-left-radius:40px; border-bottom-right-radius:40px; margin-bottom:2rem; }
        .weather-hero h1 { font-size:2.2rem; color:white; margin-bottom:0.5rem; }
        .weather-hero p { opacity:0.85; }

        .weather-body { padding-bottom:4rem; }
        .weather-controls-v2 { display:flex; gap:0.8rem; justify-content:center; flex-wrap:wrap; margin-bottom:2rem; }
        .city-select-v2 { padding:0.6rem 1.2rem; border-radius:10px; border:2px solid #e0e0e0; font-size:0.95rem; font-family:inherit; outline:none; background:white; cursor:pointer; transition:border-color 0.3s; min-width:220px; }
        .city-select-v2:focus { border-color:var(--gov-blue); }
        .gps-btn,.refresh-btn { padding:0.6rem 1.2rem; border-radius:10px; font-size:0.9rem; font-weight:600; border:none; cursor:pointer; transition:all 0.3s; }
        .gps-btn { background:var(--gov-blue); color:white; }
        .gps-btn:hover { background:#0d47a1; transform:translateY(-1px); }
        .refresh-btn { background:#f5f5f5; color:#333; border:1px solid #ddd; }
        .refresh-btn:hover { background:#e0e0e0; }

        .weather-dashboard-v2 { animation:pageIn 0.5s ease; }

        .current-card { background:linear-gradient(135deg,#1565c0,#42a5f5); color:white; border-radius:20px; padding:2rem; text-align:center; margin-bottom:2rem; box-shadow:0 8px 30px rgba(21,101,192,0.3); }
        .current-top { display:flex; align-items:center; justify-content:center; gap:1rem; margin-bottom:0.5rem; }
        .current-icon { font-size:4rem; }
        .current-temp { font-size:3.5rem; font-weight:900; }
        .current-city { font-size:1.2rem; font-weight:600; margin-bottom:1rem; color:white; }
        .current-details { display:flex; gap:0.8rem; justify-content:center; flex-wrap:wrap; }
        .detail-chip { background:rgba(255,255,255,0.2); padding:0.4rem 1rem; border-radius:20px; font-size:0.85rem; backdrop-filter:blur(5px); }

        .advisory-section { background:white; border-radius:16px; padding:1.5rem; margin-bottom:2rem; box-shadow:var(--shadow-sm); }
        .advisory-section h3 { font-size:1.1rem; margin-bottom:1rem; }
        .advisory-list { display:flex; flex-direction:column; gap:0.6rem; }
        .advisory-item { display:flex; align-items:center; gap:0.6rem; padding:0.7rem 1rem; border-radius:10px; font-size:0.9rem; }
        .advisory-good { background:#e8f5e9; color:#1b5e20; border-left:3px solid #2e7d32; }
        .advisory-warning { background:#fff3e0; color:#e65100; border-left:3px solid #ff9800; }
        .advisory-danger { background:#ffebee; color:#c62828; border-left:3px solid #d32f2f; }
        .advisory-info { background:#e3f2fd; color:#0d47a1; border-left:3px solid #1976d2; }
        .advisory-icon { font-size:1.2rem; }

        .forecast-title { text-align:center; margin-bottom:1.2rem; font-size:1.2rem; }
        .forecast-grid-v2 { display:grid; grid-template-columns:repeat(auto-fill,minmax(130px,1fr)); gap:1rem; }
        .forecast-card-v2 { background:white; border-radius:14px; padding:1.2rem 0.8rem; text-align:center; box-shadow:var(--shadow-sm); transition:all 0.3s; border:1px solid rgba(0,0,0,0.05); }
        .forecast-card-v2:hover { transform:translateY(-3px); box-shadow:var(--shadow-md); }
        .fc-day { font-weight:700; color:var(--gov-blue); font-size:0.9rem; margin-bottom:0.1rem; }
        .fc-date { font-size:0.75rem; color:#999; margin-bottom:0.5rem; }
        .fc-icon { font-size:2rem; margin-bottom:0.3rem; }
        .fc-max { font-weight:700; color:#d32f2f; font-size:1.1rem; }
        .fc-min { color:#1976d2; font-size:0.9rem; margin-bottom:0.3rem; }
        .fc-rain { font-size:0.78rem; color:#666; }

        @media(max-width:768px) {
          .weather-hero h1 { font-size:1.5rem; }
          .current-temp { font-size:2.5rem; }
          .current-icon { font-size:3rem; }
        }
      `}</style>
    </div>
  );
};

export default Weather;

