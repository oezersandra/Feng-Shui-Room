import React, { useState } from 'react';
import useAppStore from '../../store/useAppStore';
import { ArrowLeft, Save, Key } from 'lucide-react';
import './Settings.css';

function Settings() {
  const { apiKey, setApiKey, setCurrentView } = useAppStore();
  const [localKey, setLocalKey] = useState(apiKey);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setApiKey(localKey);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="settings-view">
      <header className="view-header">
        <button className="back-btn" onClick={() => setCurrentView('home')}>
          <ArrowLeft size={24} />
        </button>
        <h2>Einstellungen</h2>
        <div style={{ width: 24 }}></div>
      </header>

      <div className="glass-card settings-card">
        <h3><Key size={18} /> Gemini API Key</h3>
        <p className="settings-desc">
          Um die KI-Analyse zu nutzen, benötigst du einen kostenlosen Gemini API Key von Google AI Studio. 
          Ohne Key wird ein Demo-Modus verwendet.
        </p>
        
        <div className="input-group">
          <input 
            type="password" 
            placeholder="AIzaSy..." 
            value={localKey}
            onChange={(e) => setLocalKey(e.target.value)}
            className="api-input"
          />
        </div>
        
        <button className="btn btn-primary save-btn" onClick={handleSave}>
          <Save size={18} /> {saved ? 'Gespeichert!' : 'Speichern'}
        </button>

        <div className="help-link">
          <a href="https://aistudio.google.com/" target="_blank" rel="noreferrer">
            Hier API Key erstellen (Kostenlos)
          </a>
        </div>
      </div>
    </div>
  );
}

export default Settings;
