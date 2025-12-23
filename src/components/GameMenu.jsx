import React from 'react';
import { soundManager } from '../utils/sounds';

const GameMenu = ({ onSelectGame }) => {
  const games = [
    { id: 'balloons', name: 'Pop Balloons', emoji: '🎈', color: 'bg-kid-pink' },
    { id: 'shapes', name: 'Match Shapes', emoji: '⭐', color: 'bg-kid-yellow' },
    { id: 'animals', name: 'Animal Sounds', emoji: '🐮', color: 'bg-kid-green' },
    { id: 'colors', name: 'Color Splash', emoji: '🎨', color: 'bg-kid-purple' }
  ];

  const handleGameSelect = (gameId) => {
    soundManager.playClick();
    onSelectGame(gameId);
  };

  return (
    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-blue-400 via-purple-400 to-pink-400 p-4">
      <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 animate-bounce-slow drop-shadow-lg">
        Fun Games! 🎮
      </h1>
      
      <div className="grid grid-cols-2 gap-6 md:gap-8 max-w-4xl w-full">
        {games.map((game) => (
          <button
            key={game.id}
            onClick={() => handleGameSelect(game.id)}
            className={`${game.color} rounded-3xl p-8 md:p-12 shadow-2xl transform transition-all duration-200 hover:scale-105 active:scale-95 touch-manipulation no-tap-highlight`}
          >
            <div className="text-6xl md:text-8xl mb-4 animate-wiggle">
              {game.emoji}
            </div>
            <div className="text-2xl md:text-3xl font-bold text-white drop-shadow">
              {game.name}
            </div>
          </button>
        ))}
      </div>

      <div className="mt-12 text-white text-xl md:text-2xl opacity-75 animate-pulse">
        Tap to play! 👆
      </div>
    </div>
  );
};

export default GameMenu;