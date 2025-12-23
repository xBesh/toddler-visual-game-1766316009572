import React, { useState, useEffect } from 'react';
import { soundManager } from '../utils/sounds';
import { createSparkle } from '../utils/animations';

const ShapeGame = ({ onBack }) => {
  const shapes = [
    { id: 'circle', emoji: '🔴', name: 'Circle' },
    { id: 'square', emoji: '🟦', name: 'Square' },
    { id: 'star', emoji: '⭐', name: 'Star' },
    { id: 'heart', emoji: '❤️', name: 'Heart' }
  ];

  const [draggingShape, setDraggingShape] = useState(null);
  const [matchedShapes, setMatchedShapes] = useState([]);
  const [score, setScore] = useState(0);
  const [currentShapes, setCurrentShapes] = useState([]);

  useEffect(() => {
    resetGame();
  }, []);

  const resetGame = () => {
    const shuffled = [...shapes].sort(() => Math.random() - 0.5);
    setCurrentShapes(shuffled);
    setMatchedShapes([]);
    setScore(0);
  };

  const handleDragStart = (shape, e) => {
    setDraggingShape(shape);
    if (e.dataTransfer) {
      e.dataTransfer.effectAllowed = 'move';
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    if (e.dataTransfer) {
      e.dataTransfer.dropEffect = 'move';
    }
  };

  const handleDrop = (targetShape, e) => {
    e.preventDefault();
    
    if (draggingShape && draggingShape.id === targetShape.id && !matchedShapes.includes(targetShape.id)) {
      soundManager.playSuccess();
      setMatchedShapes(prev => [...prev, targetShape.id]);
      setScore(prev => prev + 1);

      const rect = e.currentTarget.getBoundingClientRect();
      createSparkle(rect.left + rect.width / 2, rect.top + rect.height / 2, document.body);

      if (matchedShapes.length + 1 === shapes.length) {
        setTimeout(() => {
          soundManager.playSuccess();
          setTimeout(resetGame, 1500);
        }, 500);
      }
    } else if (draggingShape) {
      soundManager.playClick();
    }
    
    setDraggingShape(null);
  };

  const handleTouchStart = (shape, e) => {
    e.preventDefault();
    setDraggingShape(shape);
  };

  const handleTouchMove = (e) => {
    e.preventDefault();
  };

  const handleTouchEnd = (targetShape, e) => {
    e.preventDefault();
    
    if (draggingShape && draggingShape.id === targetShape.id && !matchedShapes.includes(targetShape.id)) {
      soundManager.playSuccess();
      setMatchedShapes(prev => [...prev, targetShape.id]);
      setScore(prev => prev + 1);

      const rect = e.currentTarget.getBoundingClientRect();
      createSparkle(rect.left + rect.width / 2, rect.top + rect.height / 2, document.body);

      if (matchedShapes.length + 1 === shapes.length) {
        setTimeout(() => {
          soundManager.playSuccess();
          setTimeout(resetGame, 1500);
        }, 500);
      }
    } else if (draggingShape) {
      soundManager.playClick();
    }
    
    setDraggingShape(null);
  };

  return (
    <div className="w-full h-full bg-gradient-to-br from-purple-300 via-pink-300 to-yellow-200 p-4 overflow-hidden">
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
        <span className="text-3xl font-bold text-kid-green">⭐ {score}</span>
      </div>

      {/* Title */}
      <div className="text-center mt-16 mb-8">
        <h2 className="text-4xl md:text-5xl font-bold text-white drop-shadow-lg">
          Match the Shapes!
        </h2>
      </div>

      <div className="flex flex-col items-center justify-center h-[calc(100%-200px)] gap-12">
        {/* Target shapes (drop zones) */}
        <div className="flex gap-6 md:gap-8">
          {currentShapes.map(shape => (
            <div
              key={`target-${shape.id}`}
              className={`shape-target w-24 h-24 md:w-32 md:h-32 border-8 border-dashed border-white rounded-3xl flex items-center justify-center bg-white/30 transition-all ${
                matchedShapes.includes(shape.id) ? 'matched' : ''
              }`}
              onDragOver={handleDragOver}
              onDrop={(e) => handleDrop(shape, e)}
              onTouchEnd={(e) => handleTouchEnd(shape, e)}
            >
              {matchedShapes.includes(shape.id) && (
                <span className="text-6xl md:text-7xl animate-bounce">{shape.emoji}</span>
              )}
            </div>
          ))}
        </div>

        {/* Draggable shapes */}
        {matchedShapes.length < shapes.length && (
          <div className="flex gap-6 md:gap-8">
            {currentShapes
              .filter(shape => !matchedShapes.includes(shape.id))
              .map(shape => (
                <div
                  key={`draggable-${shape.id}`}
                  draggable
                  onDragStart={(e) => handleDragStart(shape, e)}
                  onTouchStart={(e) => handleTouchStart(shape, e)}
                  onTouchMove={handleTouchMove}
                  className={`cursor-grab active:cursor-grabbing bg-white rounded-3xl p-4 shadow-xl hover:scale-110 active:scale-95 transition-transform touch-manipulation no-tap-highlight ${
                    draggingShape?.id === shape.id ? 'shape-dragging' : ''
                  }`}
                >
                  <span className="text-6xl md:text-7xl block">{shape.emoji}</span>
                </div>
              ))}
          </div>
        )}

        {/* Success message */}
        {matchedShapes.length === shapes.length && (
          <div className="text-5xl font-bold text-white animate-bounce">
            Great Job! 🎉
          </div>
        )}
      </div>

      {/* Instructions */}
      {score === 0 && (
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-2xl md:text-3xl text-white font-bold text-center">
          Drag shapes to match! 👆
        </div>
      )}
    </div>
  );
};

export default ShapeGame;