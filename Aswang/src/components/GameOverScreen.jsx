import React from 'react';
import './GameOverScreen.css';

const GameOver = ({ onRestart }) => (
  <div className="game-over-screen">
    <h1 className="game-over-title">YOU HAVE DIED</h1>
    <button className="game-over-button" onClick={onRestart}>
      Hunt Again!
    </button>
  </div>
);

export default GameOver;

