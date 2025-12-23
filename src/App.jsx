import React, { useState } from 'react';
import GameMenu from './components/GameMenu';
import BalloonGame from './components/BalloonGame';
import ShapeGame from './components/ShapeGame';
import AnimalGame from './components/AnimalGame';
import ColorSplash from './components/ColorSplash';

function App() {
  const [currentGame, setCurrentGame] = useState(null);

  const renderGame = () => {
    switch (currentGame) {
      case 'balloons':
        return <BalloonGame onBack={() => setCurrentGame(null)} />;
      case 'shapes':
        return <ShapeGame onBack={() => setCurrentGame(null)} />;
      case 'animals':
        return <AnimalGame onBack={() => setCurrentGame(null)} />;
      case 'colors':
        return <ColorSplash onBack={() => setCurrentGame(null)} />;
      default:
        return <GameMenu onSelectGame={setCurrentGame} />;
    }
  };

  return (
    <div className="w-screen h-screen overflow-hidden">
      {renderGame()}
    </div>
  );
}

export default App;