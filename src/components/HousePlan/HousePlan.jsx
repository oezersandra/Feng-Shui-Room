import React, { useRef, useState, useEffect } from 'react';
import useAppStore from '../../store/useAppStore';
import { ArrowLeft, Eraser, Home as HomeIcon } from 'lucide-react';
import './HousePlan.css';

const MACRO_BAGUA_ZONES = [
  { 
    id: 'reichtum', name: 'Reichtum', color: 'rgba(139, 92, 246, 0.6)', 
    info: 'Ecke des Wohlstands & Fülle. Element: Holz.', 
    idealRooms: ['Büro', 'Wohnzimmer', 'Esszimmer'],
    badRooms: ['Badezimmer (Wohlstand fließt ab)', 'Küche (Feuer brennt Holz ab)'],
    tipp: 'Ist hier das Bad? Halte den Klodeckel geschlossen und lege eine dicke Bodenmatte aus.'
  },
  { 
    id: 'ruhm', name: 'Ruhm', color: 'rgba(239, 68, 68, 0.6)', 
    info: 'Ruf & Anerkennung. Element: Feuer.', 
    idealRooms: ['Wohnzimmer', 'Küche', 'Heimbüro'],
    badRooms: ['Badezimmer (Wasser löscht Feuer)'],
    tipp: 'Viel Licht und aktive Energie sind hier sehr wichtig.'
  },
  { 
    id: 'partnerschaft', name: 'Partnerschaft', color: 'rgba(236, 72, 153, 0.6)', 
    info: 'Liebe & Ehe. Element: Erde.', 
    idealRooms: ['Elternschlafzimmer', 'Wohnzimmer'],
    badRooms: ['Abstellraum', 'Garage', 'Gästebad'],
    tipp: 'Ist hier ein Abstellraum? Räume ihn unbedingt auf, damit die Partnerschaft nicht stagniert.'
  },
  { 
    id: 'familie', name: 'Familie', color: 'rgba(34, 197, 94, 0.6)', 
    info: 'Ahnen & Gesundheit. Element: Holz.', 
    idealRooms: ['Esszimmer', 'Wohnzimmer', 'Küche'],
    badRooms: ['Badezimmer', 'Treppenhaus'],
    tipp: 'Dies ist der perfekte Ort, an dem die Familie zusammenkommt.'
  },
  { 
    id: 'zentrum', name: 'Zentrum', color: 'rgba(234, 179, 8, 0.6)', 
    info: 'Tai Qi - Gesundheit & Balance. Element: Erde.', 
    idealRooms: ['Offener Flur', 'Wohnzimmer', 'Freifläche'],
    badRooms: ['Küche', 'Badezimmer', 'Massive Treppe'],
    tipp: 'Das Zentrum sollte so frei wie möglich sein, damit sich das Qi im ganzen Haus verteilen kann.'
  },
  { 
    id: 'kreativitaet', name: 'Kreativität', color: 'rgba(255, 255, 255, 0.6)', textColor: '#000',
    info: 'Kinder & Projekte. Element: Metall.', 
    idealRooms: ['Kinderzimmer', 'Hobbyraum', 'Wohnzimmer'],
    badRooms: ['Küche (Feuer schmilzt Metall)'],
    tipp: 'Verspielte Energie und runde Formen gehören hierher.'
  },
  { 
    id: 'wissen', name: 'Wissen', color: 'rgba(59, 130, 246, 0.6)', 
    info: 'Weisheit & Inneres Wachstum. Element: Erde.', 
    idealRooms: ['Bibliothek', 'Arbeitszimmer', 'Meditationsraum', 'Schlafzimmer'],
    badRooms: ['Rumpelkammer', 'Badezimmer'],
    tipp: 'Ein ruhiger Rückzugsort für geistige Arbeit ist hier perfekt.'
  },
  { 
    id: 'karriere', name: 'Karriere', color: 'rgba(15, 23, 42, 0.8)', 
    info: 'Lebensweg & Beruf. Element: Wasser.', 
    idealRooms: ['Büro', 'Haupteingang', 'Wohnzimmer'],
    badRooms: ['Badezimmer', 'Küche'],
    tipp: 'Ein Eingangsbereich hier ist ideal für neue berufliche Chancen.'
  },
  { 
    id: 'helfer', name: 'Hilfreiche Freunde', color: 'rgba(156, 163, 175, 0.6)', textColor: '#000',
    info: 'Reisen & Mentoren. Element: Metall.', 
    idealRooms: ['Gästezimmer', 'Garage', 'Wohnzimmer'],
    badRooms: ['Abstellraum', 'Badezimmer'],
    tipp: 'Ein toller Platz für ein einladendes Gästezimmer.'
  }
];

function HousePlan() {
  const { setCurrentView } = useAppStore();
  const canvasRef = useRef(null);
  
  const [isDrawing, setIsDrawing] = useState(false);
  const [showBagua, setShowBagua] = useState(false);
  const [selectedZone, setSelectedZone] = useState(null);
  const [bounds, setBounds] = useState({ minX: 0, maxX: 0, minY: 0, maxY: 0 });

  // Canvas setup
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const rect = canvas.parentElement.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;
    
    const ctx = canvas.getContext('2d');
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#4ade80'; // Green for house outline
  }, []);

  const getCoordinates = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    if (e.touches && e.touches.length > 0) {
      return {
        x: e.touches[0].clientX - rect.left,
        y: e.touches[0].clientY - rect.top
      };
    }
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    };
  };

  const startDrawing = (e) => {
    e.preventDefault();
    if (showBagua) return;
    
    const { x, y } = getCoordinates(e);
    const ctx = canvasRef.current.getContext('2d');
    
    ctx.beginPath();
    ctx.moveTo(x, y);
    setIsDrawing(true);
    
    setBounds(prev => ({
      minX: prev.minX === 0 ? x : Math.min(prev.minX, x),
      maxX: prev.maxX === 0 ? x : Math.max(prev.maxX, x),
      minY: prev.minY === 0 ? y : Math.min(prev.minY, y),
      maxY: prev.maxY === 0 ? y : Math.max(prev.maxY, y)
    }));
  };

  const draw = (e) => {
    e.preventDefault();
    if (!isDrawing || showBagua) return;
    
    const { x, y } = getCoordinates(e);
    const ctx = canvasRef.current.getContext('2d');
    
    ctx.lineTo(x, y);
    ctx.stroke();
    
    setBounds(prev => ({
      minX: Math.min(prev.minX, x),
      maxX: Math.max(prev.maxX, x),
      minY: Math.min(prev.minY, y),
      maxY: Math.max(prev.maxY, y)
    }));
  };

  const stopDrawing = () => setIsDrawing(false);

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setBounds({ minX: 0, maxX: 0, minY: 0, maxY: 0 });
    setShowBagua(false);
    setSelectedZone(null);
  };

  const toggleBagua = () => {
    if (bounds.maxX - bounds.minX < 20 || bounds.maxY - bounds.minY < 20) {
      alert("Bitte zeichne zuerst einen etwas größeren Grundriss.");
      return;
    }
    setShowBagua(!showBagua);
    setSelectedZone(null);
  };

  return (
    <div className="floorplan-view houseplan-view">
      <header className="view-header">
        <button className="back-btn" onClick={() => setCurrentView('home')}>
          <ArrowLeft size={24} />
        </button>
        <h2>Wohnungs-Planer</h2>
        <HomeIcon size={24} color="#4ade80" />
      </header>

      <div className="instruction-text">
        {!showBagua ? 
          "Zeichne die äußeren Umrisse deiner kompletten Wohnung / deines Hauses ein" : 
          "Tippe auf eine Zone, um zu sehen, welche Räume dorthin gehören"}
      </div>

      <div className="canvas-container">
        <canvas 
          ref={canvasRef}
          onMouseDown={startDrawing}
          onMouseMove={draw}
          onMouseUp={stopDrawing}
          onMouseLeave={stopDrawing}
          onTouchStart={startDrawing}
          onTouchMove={draw}
          onTouchEnd={stopDrawing}
          className="drawing-canvas"
        />
        
        {showBagua && (
          <div 
            className="bagua-grid macro-bagua"
            style={{
              left: `${bounds.minX}px`,
              top: `${bounds.minY}px`,
              width: `${bounds.maxX - bounds.minX}px`,
              height: `${bounds.maxY - bounds.minY}px`
            }}
          >
            {MACRO_BAGUA_ZONES.map((zone, i) => (
              <div 
                key={zone.id} 
                className={`bagua-cell ${selectedZone?.id === zone.id ? 'selected' : ''}`}
                style={{ backgroundColor: zone.color, color: zone.textColor || '#fff' }}
                onClick={() => setSelectedZone(zone)}
              >
                <span>{zone.name}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {selectedZone && (
        <div className="zone-details-card glass-card house-details">
          <div className="zone-header">
            <h3>{selectedZone.name}</h3>
            <button className="close-details" onClick={() => setSelectedZone(null)}>×</button>
          </div>
          <p className="zone-info-text">{selectedZone.info}</p>
          
          <div className="room-recommendations">
            <div className="ideal-rooms">
              <span className="room-badge-title ideal-title">🟢 Ideal für:</span>
              <div className="room-badge-container">
                {selectedZone.idealRooms.map(r => <span key={r} className="room-badge ideal">{r}</span>)}
              </div>
            </div>
            
            <div className="bad-rooms">
              <span className="room-badge-title bad-title">🔴 Ungünstig für:</span>
              <div className="room-badge-container">
                {selectedZone.badRooms.map(r => <span key={r} className="room-badge bad">{r}</span>)}
              </div>
            </div>
          </div>
          
          <div className="deko-tipp">
            <h4>💡 Korrektur-Tipp</h4>
            <p>{selectedZone.tipp}</p>
          </div>
        </div>
      )}

      <div className="toolbar">
        <button className="btn btn-secondary tool-btn" onClick={clearCanvas}>
          <Eraser size={20} /> Löschen
        </button>
        <button 
          className={`btn tool-btn ${showBagua ? 'btn-secondary' : 'btn-primary'}`} 
          onClick={toggleBagua}
        >
          {showBagua ? 'Zeichnen' : 'Räume analysieren'}
        </button>
      </div>
    </div>
  );
}

export default HousePlan;
