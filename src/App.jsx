import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Solutions from './pages/Solutions';
import Technology from './pages/Technology';
import Weather from './pages/Weather';
import Schemes from './pages/Schemes';
import Auth from './pages/Auth';
import Calculator from './pages/Calculator';
import MapPage from './pages/Map';
import './styles/index.css';
import Chatbot from './components/Chatbot';

function AppContent() {
  const [activePage, setActivePage] = useState('home');
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f0f4f8' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem', animation: 'pulse 2s infinite' }}>🌱</div>
          <p style={{ color: '#1a237e', fontWeight: 600 }}>Loading KrishiNeuron...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Auth onAuthSuccess={() => setActivePage('home')} />;
  }

  const renderPage = () => {
    switch (activePage) {
      case 'home': return <Home setPage={setActivePage} />;
      case 'solutions': return <Solutions />;
      case 'tech': return <Technology />;
      case 'weather': return <Weather />;
      case 'schemes': return <Schemes />;
      case 'map': return <MapPage />;
      case 'calculator': return <Calculator />;
      default: return <Home setPage={setActivePage} />;
    }
  };

  return (
    <div className="app-main">
      <Navbar activePage={activePage} setActivePage={setActivePage} />
      <main style={{ minHeight: '80vh' }}>
        {renderPage()}
      </main>
      <Footer />
      <Chatbot />
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;

