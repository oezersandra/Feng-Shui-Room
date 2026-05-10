import React, { useState, useEffect } from 'react';
import { Sparkles, Flame, TreePine, Droplet, Mountain, Gem } from 'lucide-react';
import './DailyEnergy.css';

const ELEMENTS = [
  { 
    name: 'Holz', 
    icon: <TreePine size={24} color="#4ade80" />, 
    color: 'rgba(74, 222, 128, 0.1)',
    borderColor: '#4ade80',
    tipp: 'Tag des Wachstums! Gieße deine Pflanzen oder stelle frische Blumen auf, um neues Qi ins Haus zu bringen.' 
  },
  { 
    name: 'Feuer', 
    icon: <Flame size={24} color="#ef4444" />, 
    color: 'rgba(239, 68, 68, 0.1)',
    borderColor: '#ef4444',
    tipp: 'Viel Energie in der Luft. Lüfte gut durch und sorge für helle Beleuchtung oder zünde eine Kerze an.' 
  },
  { 
    name: 'Erde', 
    icon: <Mountain size={24} color="#eab308" />, 
    color: 'rgba(234, 179, 8, 0.1)',
    borderColor: '#eab308',
    tipp: 'Tag der Balance. Ideal, um Unordnung zu beseitigen und das Zentrum deiner Wohnung (Tai Qi) freizuräumen.' 
  },
  { 
    name: 'Metall', 
    icon: <Gem size={24} color="#9ca3af" />, 
    color: 'rgba(156, 163, 175, 0.1)',
    borderColor: '#9ca3af',
    tipp: 'Klarheit und Struktur. Ein guter Tag, um Spiegel zu putzen oder metallische Deko-Objekte glänzen zu lassen.' 
  },
  { 
    name: 'Wasser', 
    icon: <Droplet size={24} color="#3b82f6" />, 
    color: 'rgba(59, 130, 246, 0.1)',
    borderColor: '#3b82f6',
    tipp: 'Tag des Flusses. Achte darauf, dass alle Abflüsse sauber sind und trinke heute besonders viel stilles Wasser.' 
  }
];

export default function DailyEnergyWidget() {
  const [todayElement, setTodayElement] = useState(null);

  useEffect(() => {
    // Generate pseudo-random element based on current day of the year
    const now = new Date();
    const start = new Date(now.getFullYear(), 0, 0);
    const diff = (now - start) + ((start.getTimezoneOffset() - now.getTimezoneOffset()) * 60 * 1000);
    const oneDay = 1000 * 60 * 60 * 24;
    const dayOfYear = Math.floor(diff / oneDay);
    
    const elementIndex = dayOfYear % 5;
    setTodayElement(ELEMENTS[elementIndex]);
  }, []);

  if (!todayElement) return null;

  return (
    <div 
      className="daily-energy-widget glass-card"
      style={{ borderLeft: `4px solid ${todayElement.borderColor}`, background: `linear-gradient(135deg, rgba(255,255,255,0.03) 0%, ${todayElement.color} 100%)` }}
    >
      <div className="widget-header">
        <div className="widget-title">
          <Sparkles size={18} color="#C9A84C" />
          <h3>Tagesenergie: {todayElement.name}</h3>
        </div>
        {todayElement.icon}
      </div>
      <p className="widget-tipp">{todayElement.tipp}</p>
    </div>
  );
}
