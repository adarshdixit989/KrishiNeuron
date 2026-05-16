import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default marker icon in React-Leaflet
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

// Child component to update map view
const ChangeView = ({ center }) => {
    const map = useMap();
    map.setView(center, map.getZoom());
    return null;
};

const MapPage = () => {
    const [position, setPosition] = useState(null); // [lat, lng]
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!navigator.geolocation) {
            setError("Geolocation is not supported by your browser");
            setLoading(false);
            return;
        }

        navigator.geolocation.getCurrentPosition(
            (pos) => {
                setPosition([pos.coords.latitude, pos.coords.longitude]);
                setLoading(false);
            },
            (err) => {
                setError("Unable to retrieve your location. Please allow location access.");
                setLoading(false);
                // Default to Center of India if location denied
                setPosition([20.5937, 78.9629]);
            }
        );
    }, []);

    return (
        <div className="map-page container">
            <div className="header-flex">
                <h2 className="section-title" style={{ marginBottom: 0 }}>Verified Farm Location</h2>
                <span className="verified-badge">✓ Verified</span>
            </div>
            <p style={{ textAlign: 'center', marginBottom: '1rem', marginTop: '0.5rem' }}>
                Your live farm coordinates are successfully tracked.
            </p>

            {loading ? (
                <div className="loading">Getting your location...</div>
            ) : (
                <div className="map-wrapper card">
                    {error && <div className="error-msg" style={{ color: 'red', textAlign: 'center', marginBottom: '1rem' }}>{error}</div>}

                    {position && (
                        <MapContainer center={position} zoom={13} style={{ height: '500px', width: '100%', borderRadius: '12px' }}>
                            <ChangeView center={position} />
                            <TileLayer
                                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                            />
                            <Marker position={position}>
                                <Popup>
                                    <strong>Verified Farm Location</strong><br />
                                    Lat: {position[0].toFixed(4)}, Long: {position[1].toFixed(4)}
                                </Popup>
                            </Marker>
                        </MapContainer>
                    )}
                </div>
            )}

            <style>{`
        .map-page { padding: 4rem 1rem; }
        .map-wrapper { padding: 0.5rem; border: 2px solid var(--primary-color); }
        .leaflet-container { z-index: 1; }
        .header-flex { display: flex; align-items: center; justify-content: center; gap: 1rem; margin-bottom: 2rem; }
        .verified-badge { 
          background: #e8f5e9; 
          color: #2e7d32; 
          padding: 0.25rem 0.75rem; 
          border-radius: 20px; 
          font-weight: bold; 
          border: 1px solid #2e7d32;
          font-size: 0.9rem;
          display: inline-flex;
          align-items: center;
        }
      `}</style>
        </div>
    );
};

export default MapPage;

