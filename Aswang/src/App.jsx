import React, { useContext } from 'react';
import { GameContext } from './contexts/GameContext';
import StartScreen from './components/StartScreen';
import StoryScreen from './components/StoryScreen';
import GameOverScreen from './components/GameOverScreen';
import VictoryScreen from './components/VictoryScreen';

function App() {
  const { player, gameStatus, setPlayer, setGameStatus } = useContext(GameContext);

  const handleRestart = () => {
    localStorage.removeItem('gameState');
    setPlayer({
      name: '',
      hp: 100,
      inventory: [],
      currentNode: 'start',
    });
    setGameStatus('ongoing');
  };

  if (!player || !player.name) return <StartScreen />;
  if (gameStatus === 'gameover') return <GameOverScreen onRestart={handleRestart} />;
  if (gameStatus === 'victory') return <VictoryScreen onRestart={handleRestart} />;
  if (player.currentNode) return <StoryScreen />;

  return <div style={{ color: 'white' }}>Loading...</div>;
}

export default App;


