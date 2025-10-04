import React, { createContext, useState, useEffect } from 'react';
import storyData from '../story.json';

export const GameContext = createContext();

export const GameProvider = ({ children }) => {
  const [player, setPlayer] = useState({
    name: '',
    hp: 100,
    inventory: [],
    currentNode: 'start', // assuming your story starts here
  });

  const [gameStatus, setGameStatus] = useState('ongoing'); // 'victory', 'gameover'
  const [story] = useState(storyData);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem('gameState', JSON.stringify({ player, gameStatus }));
  }, [player, gameStatus]);

  // Load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('gameState');
    if (saved) {
      const { player, gameStatus } = JSON.parse(saved);
      setPlayer(player);
      setGameStatus(gameStatus);
    }
  }, []);

const startGame = (name) => {
  const newPlayer = {
    name,
    hp: 100,
    inventory: [],
    currentNode: 'start',
  };
  setPlayer(newPlayer);
  setGameStatus('ongoing');
};

  return (
    <GameContext.Provider value={{ player, setPlayer, story, gameStatus, setGameStatus, startGame }}>
      {children}
    </GameContext.Provider>
  );
};
