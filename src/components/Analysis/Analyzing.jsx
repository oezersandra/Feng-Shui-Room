import React from 'react';
import './Analyzing.css';

function Analyzing() {
  return (
    <div className="analyzing-view">
      <div className="bagua-spinner">
        <div className="yin-yang"></div>
        <div className="trigrams"></div>
      </div>
      <h2>Der Meister analysiert...</h2>
      <p className="analyzing-text">Qi-Fluss und Elemente werden berechnet</p>
      
      <div className="progress-bar">
        <div className="progress-fill"></div>
      </div>
      
      <div className="loading-hints">
        "Wusstest du? Ein aufgeräumter Eingangsbereich lädt frisches Qi in dein Zuhause ein."
      </div>
    </div>
  );
}

export default Analyzing;
