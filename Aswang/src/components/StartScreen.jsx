import React, { useState, useContext } from 'react';
import { GameContext } from '../contexts/GameContext';
import './StartScreen.css';

const StartScreen = () => {
  const { startGame } = useContext(GameContext);
  const [name, setName] = useState('');

  const handleStart = () => {
    if (name.trim()) {
      startGame(name);
    }
  };

  return (
    <div className="start-screen">
      <h1 className="title">Aswang Hunter</h1>
      <div className="start-form">
        <label htmlFor="player-name" className="visually-hidden">Hunter Name</label>
        <input
          id="Hunter-name"
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button onClick={handleStart}>Start the Hunt!</button>
      </div>
    </div>
  );
};

export default StartScreen;