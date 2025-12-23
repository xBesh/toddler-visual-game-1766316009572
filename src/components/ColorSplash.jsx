import React, { useState, useRef } from 'react';
import { soundManager } from '../utils/sounds';

const ColorSplash = ({ onBack }) => {
  const [splashes, setSplashes] = useState([]);
  const canvasRef = useRef(null);
  const splashIdRef = useRef(0);

  const colors = ['#FF6B9D', '#FFD93D', '#6BCF7F', '#4A90E2', '#B565D8', '#FF8C42'];

  const createSplash = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left || e.touches?.[0]?.clientX - rect.left;
    const y = e.clientY - rect.top || e.touches?.[0]?.clientY - rect.top;

    if (x === undefined || y === undefined) return;

    const color = colors[Math.floor(Math.random() * colors.length)];
    const size = Math.random() * 100 + 80;
    
    const newSplash = {
      id: splashIdRef.current++,
      x,
      y,
      color,
      size,
      opacity: 1
    };

    setSplashes(prev => [...prev, newSplash]);
    soundManager.playColorSound(splashes.length % colors.length);

    // Fade out and remove splash
    setTimeout(() => {
      setSplashes(prev => prev.filter(s => s.id !== newSplash.id));
    }, 2000);
  };

  const clearCanvas = () => {
    soundManager.playClick();
    setSplashes([]);
  };

  return (
    <div className="w-full h-full bg-white relative overflow-hidden">
      {/* Back button */}
      <button
        onClick={() => {
          soundManager.playClick();
          onBack();
        }}
        className="absolute top-4 left-4 bg-gray-800 text-white rounded-full p-4 shadow-lg text-3xl z-20 hover:scale-110 active:scale-95 transition-transform touch-manipulation no-tap-highlight"
      >
        ⬅️
      </button>

      {/* Clear button */}
      <button
        onClick={clearCanvas}
        className="absolute top-4 right-4 bg-red-500 text-white rounded-full px-6 py-3 shadow-lg text-2xl font-bold z-20 hover:scale-110 active:scale-95 transition-transform touch-manipulation no-tap-highlight"
      >
        🗑️ Clear
      </button>

      {/* Title */}
      <div className="absolute top-20 left-1/2 transform -translate-x-1/2 text-4xl md:text-5xl font-bold text-gray-700 z-10 pointer-events-none">
        Color Splash! 🎨
      </div>

      {/* Canvas */}
      <div
        ref={canvasRef}
        onClick={createSplash}
        onTouchStart={createSplash}
        className="w-full h-full cursor-pointer touch-manipulation no-tap-highlight"
        style={{ touchAction: 'none' }}
      >
        {splashes.map(splash => (
          <div
            key={splash.id}
            className="absolute rounded-full pointer-events-none transition-opacity duration-2000"
            style={{
              left: `${splash.x}px`,
              top: `${splash.y}px`,
              width: `${splash.size}px`,
              height: `${splash.size}px`,
              backgroundColor: splash.color,
              transform: 'translate(-50%, -50%)',
              opacity: splash.opacity,
              animation: 'splash-grow 0.3s ease-out, splash-fade 2s ease-out'
            }}
          />
        ))}
      </div>

      {/* Instructions */}
      {splashes.length === 0 && (
        <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 text-3xl text-gray-600 font-bold animate-bounce pointer-events-none">
          Tap anywhere! 👆
        </div>
      )}

      <style>{`
        @keyframes splash-grow {
          from {
            transform: translate(-50%, -50%) scale(0);
          }
          to {
            transform: translate(-50%, -50%) scale(1);
          }
        }
        @keyframes splash-fade {
          from {
            opacity: 0.8;
          }
          to {
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
};

export default ColorSplash;