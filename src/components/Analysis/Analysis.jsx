import React, { useState } from 'react';
import useAppStore from '../../store/useAppStore';
import { ArrowLeft, CheckCircle2, AlertTriangle, AlertCircle, Share2, Wind, Flame, Mountain, Droplets, CircleDashed } from 'lucide-react';
import './Analysis.css';

const ElementIcon = ({ element }) => {
  switch (element.toLowerCase()) {
    case 'holz': return <Wind className="element-icon holz" />;
    case 'feuer': return <Flame className="element-icon feuer" />;
    case 'erde': return <Mountain className="element-icon erde" />;
    case 'wasser': return <Droplets className="element-icon wasser" />;
    case 'metall': return <CircleDashed className="element-icon metall" />;
    default: return <CircleDashed className="element-icon default" />;
  }
};

function Analysis() {
  const { currentScan, setCurrentView } = useAppStore();
  const [activeTab, setActiveTab] = useState('empfehlungen'); // 'empfehlungen', 'probleme', 'positives'

  if (!currentScan || !currentScan.result) {
    return (
      <div className="analysis-view error">
        <h2>Keine Daten gefunden</h2>
        <button className="btn btn-primary" onClick={() => setCurrentView('home')}>Zurück</button>
      </div>
    );
  }

  const { result, image } = currentScan;

  return (
    <div className="analysis-view">
      <header className="view-header">
        <button className="back-btn" onClick={() => setCurrentView('home')}>
          <ArrowLeft size={24} />
        </button>
        <h2>Scan Ergebnis</h2>
        <button className="back-btn"><Share2 size={20} /></button>
      </header>

      <div className="score-section">
        <div className="score-circle">
          <svg viewBox="0 0 100 100" className="circular-chart">
            <path className="circle-bg"
              d="M18 2.0845
                a 15.9155 15.9155 0 0 1 0 31.831
                a 15.9155 15.9155 0 0 1 0 -31.831"
            />
            <path className="circle"
              strokeDasharray={`${result.score}, 100`}
              d="M18 2.0845
                a 15.9155 15.9155 0 0 1 0 31.831
                a 15.9155 15.9155 0 0 1 0 -31.831"
            />
          </svg>
          <div className="score-content">
            <span className="score-number">{result.score}</span>
            <span className="score-label">Qi Score</span>
          </div>
        </div>
      </div>

      <div className="image-preview global-preview">
        <img src={image} alt="Raum" />
        
        {/* Render Problem Markers */}
        {(activeTab === 'probleme' || activeTab === 'empfehlungen') && result.probleme.map((prob, i) => (
          prob.x && prob.y && (
            <div 
              key={`prob-${i}`} 
              className={`marker problem-marker ${prob.schwere}`}
              style={{ left: `${prob.x}%`, top: `${prob.y}%` }}
              title={prob.bereich}
            >
              <span className="pulse"></span>
            </div>
          )
        ))}

        {/* Render Positive Markers */}
        {(activeTab === 'positives' || activeTab === 'empfehlungen') && result.positives.map((pos, i) => (
          pos.x && pos.y && (
            <div 
              key={`pos-${i}`} 
              className="marker positive-marker"
              style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
              title={pos.bereich}
            >
              <span className="pulse"></span>
            </div>
          )
        ))}
        
        <div className="image-overlay-text">
          {activeTab === 'probleme' ? 'Störquellen markiert' : 
           activeTab === 'positives' ? 'Gute Energien markiert' : 
           'Raumanalyse'}
        </div>
      </div>

      <div className="tabs">
        <button 
          className={`tab-btn ${activeTab === 'empfehlungen' ? 'active' : ''}`}
          onClick={() => setActiveTab('empfehlungen')}
        >
          Aktion
        </button>
        <button 
          className={`tab-btn ${activeTab === 'probleme' ? 'active' : ''}`}
          onClick={() => setActiveTab('probleme')}
        >
          Störquellen
        </button>
        <button 
          className={`tab-btn ${activeTab === 'positives' ? 'active' : ''}`}
          onClick={() => setActiveTab('positives')}
        >
          Positives
        </button>
      </div>

      <div className="tab-content">
        {activeTab === 'empfehlungen' && (
          <div className="recommendations-list">
            {result.empfehlungen.map((rec, i) => (
              <div key={i} className="glass-card recommendation-card">
                <div className="rec-header">
                  <ElementIcon element={rec.element} />
                  <h3>{rec.titel}</h3>
                  <div className="priority-badge">Prio {rec.prioritaet}</div>
                </div>
                <p>{rec.aktion}</p>
                <div className="element-tag">{rec.element} hinzufügen</div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'probleme' && (
          <div className="problems-list">
            {result.probleme.map((prob, i) => (
              <div key={i} className="problem-item">
                <div className="prob-icon">
                  {prob.schwere === 'hoch' ? <AlertTriangle className="high" /> : <AlertCircle className="med" />}
                </div>
                <div className="prob-details">
                  <h4>{prob.bereich}</h4>
                  <p>{prob.beschreibung}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'positives' && (
          <div className="positives-list">
            {result.positives.map((pos, i) => (
              <div key={i} className="positive-item">
                <CheckCircle2 className="pos-icon" />
                <div className="pos-details">
                  <h4>{pos.bereich}</h4>
                  <p>{pos.beschreibung}</p>
                </div>
              </div>
            ))}
            
            {result.baguaZonen && Object.keys(result.baguaZonen).length > 0 && (
              <div className="bagua-summary glass-card mt-3">
                <h3>Bagua Bereiche</h3>
                {Object.entries(result.baguaZonen).map(([zone, status]) => (
                  <div key={zone} className="bagua-row">
                    <span className="zone-name">{zone}</span>
                    <span className={`zone-status ${status}`}>{status}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
      
      <button className="btn btn-primary done-btn" onClick={() => setCurrentView('home')}>
        Fertig
      </button>
    </div>
  );
}

export default Analysis;
