import React, { useRef, useState, useEffect, useCallback } from 'react';
import useAppStore from '../../store/useAppStore';
import { Camera as CameraIcon, X, RefreshCw, Check } from 'lucide-react';
import './Scanner.css';
import { analyzeImage } from '../../services/gemini';

function Scanner() {
  const { setCurrentView, selectedRoomType, apiKey, setCurrentScan } = useAppStore();
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  
  const [stream, setStream] = useState(null);
  const [photoCaptured, setPhotoCaptured] = useState(null);
  const [error, setError] = useState(null);

  // Initialize camera
  const startCamera = useCallback(async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'environment' } 
      });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch (err) {
      console.error("Camera error:", err);
      setError("Kamera konnte nicht gestartet werden. Bitte erlaube den Kamerazugriff.");
    }
  }, []);

  useEffect(() => {
    startCamera();
    return () => {
      // Cleanup stream on unmount
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [startCamera]);

  const handleCapture = () => {
    if (!videoRef.current || !canvasRef.current || error) {
      // Fallback for environments without camera (like tests/browser subagent)
      const canvas = document.createElement('canvas');
      canvas.width = 640; canvas.height = 480;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#222'; ctx.fillRect(0,0,640,480);
      ctx.fillStyle = '#C9A84C'; ctx.font = '30px Arial';
      ctx.fillText('Raum Foto (Demo)', 200, 240);
      setPhotoCaptured(canvas.toDataURL('image/jpeg'));
      return;
    }
    
    const video = videoRef.current;
    const canvas = canvasRef.current;
    
    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 480;
    
    const ctx = canvas.getContext('2d');
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    
    const photoDataUrl = canvas.toDataURL('image/jpeg', 0.8);
    setPhotoCaptured(photoDataUrl);
  };

  const handleRetake = () => {
    setPhotoCaptured(null);
  };

  const handleConfirm = async () => {
    // Stop camera
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
    }
    
    // Switch to analyzing view immediately
    setCurrentView('analyzing');
    
    try {
      // Call Gemini or Mock Service
      const result = await analyzeImage(photoCaptured, selectedRoomType, apiKey);
      setCurrentScan({
        image: photoCaptured,
        result: result,
        date: new Date().toISOString()
      });
      
      // We add a small delay so the animation can play before showing results
      setTimeout(() => {
        setCurrentView('results');
      }, 3000);
      
    } catch (err) {
      console.error("Analysis failed:", err);
      // In a real app we'd show an error state here
      setCurrentView('home'); 
      alert("Analyse fehlgeschlagen: " + err.message);
    }
  };

  const handleClose = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
    }
    setCurrentView('home');
  };

  return (
    <div className="scanner-view">
      <div className="scanner-header">
        <button className="close-btn" onClick={handleClose}><X size={24} /></button>
        <div className="room-badge">{selectedRoomType.toUpperCase()}</div>
        <div style={{width: 34}}></div>
      </div>

      <div className="camera-container">
        {error ? (
          <div className="camera-error">{error}</div>
        ) : (
          <>
            {!photoCaptured && (
              <>
                <video 
                  ref={videoRef} 
                  autoPlay 
                  playsInline 
                  muted 
                  className="camera-video"
                />
                <div className="ar-overlay">
                  {/* AR overlay particles will be CSS animated here */}
                  <div className="particle p1"></div>
                  <div className="particle p2"></div>
                  <div className="particle p3"></div>
                  <div className="particle p4"></div>
                  <div className="particle p5"></div>
                  <div className="scan-frame"></div>
                </div>
              </>
            )}
            
            <canvas ref={canvasRef} style={{ display: 'none' }} />
            
            {photoCaptured && (
              <img src={photoCaptured} alt="Captured room" className="captured-image" />
            )}
          </>
        )}
      </div>

      <div className="scanner-controls">
        {!photoCaptured ? (
          <button className="capture-btn" onClick={handleCapture}>
            <div className="capture-btn-inner"></div>
          </button>
        ) : (
          <div className="confirm-controls">
            <button className="btn btn-secondary" onClick={handleRetake}>
              <RefreshCw size={20} /> Neu aufnehmen
            </button>
            <button className="btn btn-primary" onClick={handleConfirm}>
              <Check size={20} /> Analysieren
            </button>
          </div>
        )}
      </div>
      
      <div className="scanner-instruction">
        {!photoCaptured ? 'Erfasse den Raum so vollständig wie möglich.' : 'Ist das Foto scharf und zeigt es den relevanten Bereich?'}
      </div>
    </div>
  );
}

export default Scanner;
