import React from 'react';
import './VictoryScreen.css';

const VictoryScreen = ({ onRestart }) => (
  <div className="victory-screen">
    <h1 className="victory-title">Hunt Success!</h1>
    <p className="victory-message">
      The sun rises over San Gubat. Peace has returned.
    </p>
    <button className="victory-button" onClick={onRestart}>
      Hunt Again?
    </button>
  </div>
);

export default VictoryScreen;


