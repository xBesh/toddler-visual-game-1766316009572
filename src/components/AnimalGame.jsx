import React, { useState } from 'react';
import { soundManager } from '../utils/sounds';
import { createHeartAnimation } from '../utils/animations';

const AnimalGame = ({ onBack }) => {
  const [selectedAnimal, setSelectedAnimal] = useState(null);

  const animals = [
    { id: 'cow', emoji: '🐮', name: 'Cow', sound: 'Moo!' },
    { id: 'dog', emoji: '🐕', name: 'Dog', sound: 'Woof!' },
    { id: 'cat', emoji: '🐱', name: 'Cat', sound: 'Meow!' },
    { id: 'duck', emoji: '🦆', name: 'Duck', sound: 'Quack!' },
    { id: 'sheep', emoji: '🐑', name: 'Sheep', sound: 'Baa!' },
    { id: 'pig', emoji: '🐷', name: 'Pig', sound: 'Oink!' }
  ];

  const handleAnimalClick = (animal, event) => {
    soundManager.playAnimalSound(animal.id);
    setSelectedAnimal(animal.id);

    const rect = event.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    createHeartAnimation(x, y, document.body);

    setTimeout(() => {
      setSelectedAnimal(null);
    }, 500);
  };

  return (
    <div className="w-full h-full bg-gradient-to-br from-green-300 via-blue-300 to-purple-300 p-4 overflow-hidden">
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

      {/* Title */}
      <div className="text-center mt-16 mb-8">
        <h2 className="text-4xl md:text-5xl font-bold text-white drop-shadow-lg">
          Animal Sounds! 🎵
        </h2>
      </div>

      {/* Animals grid */}
      <div className="flex items-center justify-center h-[calc(100%-200px)]">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-8 max-w-4xl">
          {animals.map(animal => (
            <button
              key={animal.id}
              onClick={(e) => handleAnimalClick(animal, e)}
              className={`bg-white rounded-3xl p-6 md:p-8 shadow-2xl transform transition-all duration-200 hover:scale-105 active:scale-95 touch-manipulation no-tap-highlight ${
                selectedAnimal === animal.id ? 'celebrate' : ''
              }`}
            >
              <div className="text-6xl md:text-8xl mb-2 animate-wiggle">
                {animal.emoji}
              </div>
              <div className="text-xl md:text-2xl font-bold text-gray-700">
                {animal.name}
              </div>
              <div className="text-lg md:text-xl text-kid-purple font-semibold mt-1">
                {animal.sound}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Instructions */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-2xl md:text-3xl text-white font-bold animate-pulse text-center">
        Tap animals to hear sounds! 👆
      </div>
    </div>
  );
};

export default AnimalGame;