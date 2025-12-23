import React, { useState, useEffect, useRef } from 'react';
import { soundManager } from '../utils/sounds';
import { createConfetti } from '../utils/animations';

const BalloonGame = ({ onBack }) => {
  const [balloons, setBalloons] = useState([]);
  const [score, setScore] = useState(0);
  const containerRef = useRef(null);
  const balloonIdRef = useRef(0);

  const colors = ['#FF6B9D', '#FFD93D', '#6BCF7F', '#4A90E2', '#B565D8', '#FF8C42'];
  const emojis = ['🎈', '🎈', '🎈', '🎈', '🎈', '🎈'];

  useEffect(() => {
    const interval = setInterval(() => {
      if (balloons.length < 8) {
        createBalloon();
      }
    }, 1500);

    return () => clearInterval(interval);
  }, [balloons.length]);

  const createBalloon = () => {
    const newBalloon = {
      id: balloonIdRef.current++,
      x: Math.random() * 80 + 10,
      color: colors[Math.floor(Math.random() * colors.length)],
      emoji: emojis[Math.floor(Math.random() * emojis.length)],
      speed: Math.random() * 2 + 1
    };
    setBalloons(prev => [...prev, newBalloon]);

    setTimeout(() => {
      setBalloons(prev => prev.filter(b => b.id !== newBalloon.id));
    }, 8000);
  };

  const popBalloon = (balloon, event) => {
    event.stopPropagation();
    soundManager.playPop();
    
    const rect = event.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    
    if (containerRef.current) {
      createConfetti(x, y, containerRef.current);
    }

    setBalloons(prev => prev.filter(b => b.id !== balloon.id));
    setScore(prev => prev + 1);

    if ((score + 1) % 5 === 0) {
      soundManager.playSuccess();
    }
  };

  return (
    <div ref={containerRef} className="w-full h-full bg-gradient-to-b from-sky-300 to-blue-200 relative overflow-hidden">
      {/* Back button */}
      <button
        onClick={() => {
          soundManager.playClick();
          onBack();
        }}
        className="absolute top-4 left-4 bg-white rounded-full p-4 shadow-lg text-3xl z-10 hover:scale-110 active:scale-95 transition-transform touch-manipulation no-tap-highlight"
      >
        ⬅️
      </button>

      {/* Score */}
      <div className="absolute top-4 right-4 bg-white rounded-full px-6 py-3 shadow-lg z-10">
        <span className="text-3xl font-bold text-kid-purple">🎈 {score}</span>
      </div>

      {/* Title */}
      <div className="absolute top-20 left-1/2 transform -translate-x-1/2 text-4xl md:text-5xl font-bold text-white drop-shadow-lg z-10">
        Pop the Balloons!
      </div>

      {/* Balloons */}
      {balloons.map(balloon => (
        <div
          key={balloon.id}
          className="balloon absolute cursor-pointer no-tap-highlight"
          style={{
            left: `${balloon.x}%`,
            bottom: '-10%',
            animation: `float ${8 / balloon.speed}s linear forwards`,
            fontSize: '80px',
            filter: `drop-shadow(0 4px 6px rgba(0,0,0,0.3))`
          }}
          onClick={(e) => popBalloon(balloon, e)}
        >
          <div style={{ color: balloon.color }}>
            {balloon.emoji}
          </div>
        </div>
      ))}

      {/* Instructions */}
      {balloons.length === 0 && (
        <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 text-3xl text-white font-bold animate-bounce">
          Tap the balloons! 👆
        </div>
      )}

      <style>{`
        @keyframes float {
          from {
            transform: translateY(0);
          }
          to {
            transform: translateY(-110vh);
          }
        }
      `}</style>
    </div>
  );
};

export default BalloonGame;