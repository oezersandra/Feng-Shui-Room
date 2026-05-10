import React from 'react';
import useAppStore from './store/useAppStore';
import { Camera, Settings as SettingsIcon, History, PenTool, Home as HomeIcon } from 'lucide-react';
import Scanner from './components/Scanner/Scanner';
import Analysis from './components/Analysis/Analysis';
import Settings from './components/Settings/Settings';
import Analyzing from './components/Analysis/Analyzing';
import Floorplan from './components/Floorplan/Floorplan';
import HousePlan from './components/HousePlan/HousePlan';
import DailyEnergyWidget from './components/DailyEnergy/DailyEnergyWidget';

function Home() {
  const { setCurrentView, selectedRoomType, setSelectedRoomType } = useAppStore();

  return (
    <div className="home-view">
      <div className="header">
        <h1>🏮 FengScan</h1>
        <p className="subtitle">Harmonisiere deine Lebensräume</p>
      </div>

      <DailyEnergyWidget />

      <div className="glass-card start-scan-card">
        <h2>Neuer Scan</h2>
        <div className="room-selector">
          <label>Raumtyp wählen:</label>
          <select 
            value={selectedRoomType} 
            onChange={(e) => setSelectedRoomType(e.target.value)}
            className="room-select"
          >
            <option value="wohnzimmer">Wohnzimmer</option>
            <option value="schlafzimmer">Schlafzimmer</option>
            <option value="kueche">Küche</option>
            <option value="badezimmer">Badezimmer</option>
          </select>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
          <button 
            className="btn btn-primary start-btn"
            onClick={() => setCurrentView('scanner')}
          >
            <Camera size={20} /> KI Foto-Analyse
          </button>
          
          <button 
            className="btn btn-secondary start-btn"
            onClick={() => setCurrentView('floorplan')}
          >
            <PenTool size={20} /> Einzelnen Raum zeichnen
          </button>

          <button 
            className="btn btn-secondary start-btn"
            style={{ borderColor: '#4ade80', color: '#4ade80' }}
            onClick={() => setCurrentView('houseplan')}
          >
            <HomeIcon size={20} /> Ganze Wohnung/Haus planen
          </button>
        </div>
      </div>

      <nav className="bottom-nav">
        <button className="nav-item active" onClick={() => setCurrentView('home')}>
          <div className="nav-icon">🏮</div>
          <span>Home</span>
        </button>
        <button className="nav-item" onClick={() => setCurrentView('settings')}>
          <SettingsIcon size={24} />
          <span>Einstellungen</span>
        </button>
      </nav>
    </div>
  );
}

function App() {
  const { currentView } = useAppStore();

  return (
    <div className="app-container">
      {currentView === 'home' && <Home />}
      {currentView === 'scanner' && <Scanner />}
      {currentView === 'analyzing' && <Analyzing />}
      {currentView === 'results' && <Analysis />}
      {currentView === 'settings' && <Settings />}
      {currentView === 'floorplan' && <Floorplan />}
      {currentView === 'houseplan' && <HousePlan />}
    </div>
  );
}

export default App;
