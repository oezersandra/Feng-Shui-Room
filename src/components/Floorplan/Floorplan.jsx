import React, { useRef, useState, useEffect } from 'react';
import useAppStore from '../../store/useAppStore';
import { ArrowLeft, Eraser, Check, Info } from 'lucide-react';
import './Floorplan.css';

const BAGUA_ZONES = [
  { id: 'reichtum', name: 'Reichtum', color: 'rgba(139, 92, 246, 0.6)', info: 'Ecke des Wohlstands & Fülle. Element: Holz.', deko: 'Holzelement stärken! Pflanzen mit runden Blättern (z.B. Geldbaum), fließendes Wasser (Zimmerbrunnen), violette/grüne Kissen.' },
  { id: 'ruhm', name: 'Ruhm', color: 'rgba(239, 68, 68, 0.6)', info: 'Ruf & Anerkennung. Element: Feuer.', deko: 'Feuerelement! Rote Kerzen, dreieckige Formen, helle Beleuchtung oder Bilder von Sonnenaufgängen.' },
  { id: 'partnerschaft', name: 'Partnerschaft', color: 'rgba(236, 72, 153, 0.6)', info: 'Liebe & Ehe. Element: Erde.', deko: 'Immer Dinge paarweise aufstellen (z.B. zwei gleiche Kerzen), rosa Rosenquarz, erdige warme Farben.' },
  { id: 'familie', name: 'Familie', color: 'rgba(34, 197, 94, 0.6)', info: 'Ahnen & Gesundheit. Element: Holz.', deko: 'Familienfotos in schönen Holzrahmen, gesunde aufstrebende Pflanzen (z.B. Bambus), hellgrüne Deko.' },
  { id: 'zentrum', name: 'Zentrum', color: 'rgba(234, 179, 8, 0.6)', info: 'Tai Qi - Gesundheit & Balance. Element: Erde.', deko: 'Möglichst viel Freiraum lassen! Ein gelber/brauner Teppich oder ein quadratischer Tisch erden den Raum.' },
  { id: 'kreativitaet', name: 'Kreativität', color: 'rgba(255, 255, 255, 0.6)', info: 'Kinder & Projekte. Element: Metall.', textColor: '#000', deko: 'Runde Formen, metallische Gegenstände (Kupfer/Gold/Silber-Schalen), weiße oder graue Wandfarbe.' },
  { id: 'wissen', name: 'Wissen', color: 'rgba(59, 130, 246, 0.6)', info: 'Weisheit & Inneres Wachstum. Element: Erde.', deko: 'Bücherregale, ein gemütlicher Lesesessel, Steine/Bergkristalle, beige oder hellblaue Farbakzente.' },
  { id: 'karriere', name: 'Karriere', color: 'rgba(15, 23, 42, 0.8)', info: 'Lebensweg & Beruf. Element: Wasser.', deko: 'Glasvasen, Bilder von sanft fließendem Wasser, schwarze oder dunkelblaue Accessoires, asymmetrische Formen.' },
  { id: 'helfer', name: 'Hilfreiche Freunde', color: 'rgba(156, 163, 175, 0.6)', info: 'Reisen & Mentoren. Element: Metall.', textColor: '#000', deko: 'Weltkarten, Souvenirs von Reisen, silberne Bilderrahmen, runde Metallic-Lampen.' }
];

function Floorplan() {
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
    
    // Set internal resolution matching display size
    const rect = canvas.parentElement.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;
    
    const ctx = canvas.getContext('2d');
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#C9A84C'; // Gold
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
    e.preventDefault(); // Prevent scrolling on touch
    if (showBagua) return; // Cannot draw when bagua is active
    
    const { x, y } = getCoordinates(e);
    const ctx = canvasRef.current.getContext('2d');
    
    ctx.beginPath();
    ctx.moveTo(x, y);
    setIsDrawing(true);
    
    // Initialize/Update bounds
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
    
    // Update bounds
    setBounds(prev => ({
      minX: Math.min(prev.minX, x),
      maxX: Math.max(prev.maxX, x),
      minY: Math.min(prev.minY, y),
      maxY: Math.max(prev.maxY, y)
    }));
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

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
    <div className="floorplan-view">
      <header className="view-header">
        <button className="back-btn" onClick={() => setCurrentView('home')}>
          <ArrowLeft size={24} />
        </button>
        <h2>Grundriss Editor</h2>
        <div style={{width: 24}}></div>
      </header>

      <div className="instruction-text">
        {!showBagua ? 
          "Zeichne die grobe Form deines Raumes ein (Eingang unten)" : 
          "Tippe auf ein Bagua-Feld für Details"}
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
        
        {/* Bagua Overlay */}
        {showBagua && (
          <div 
            className="bagua-grid"
            style={{
              left: `${bounds.minX}px`,
              top: `${bounds.minY}px`,
              width: `${bounds.maxX - bounds.minX}px`,
              height: `${bounds.maxY - bounds.minY}px`
            }}
          >
            {BAGUA_ZONES.map((zone, i) => (
              <div 
                key={zone.id} 
                className={`bagua-cell ${selectedZone?.id === zone.id ? 'selected' : ''}`}
                style={{ 
                  backgroundColor: zone.color,
                  color: zone.textColor || '#fff'
                }}
                onClick={() => setSelectedZone(zone)}
              >
                <span>{zone.name}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Zone Details Modal */}
      {selectedZone && (
        <div className="zone-details-card glass-card">
          <div className="zone-header">
            <h3>{selectedZone.name}</h3>
            <button className="close-details" onClick={() => setSelectedZone(null)}>×</button>
          </div>
          <p className="zone-info-text">{selectedZone.info}</p>
          <div className="deko-tipp">
            <h4>✨ Aktivierungs-Tipp</h4>
            <p>{selectedZone.deko}</p>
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
          {showBagua ? 'Zeichnen' : 'Bagua anwenden'}
        </button>
      </div>
    </div>
  );
}

export default Floorplan;
