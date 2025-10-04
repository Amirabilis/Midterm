import React, { useContext, useEffect, useState } from 'react';
import { GameContext } from '../contexts/GameContext';
import useGameLogic from '../hooks/useGameLogic';
import GameOver from './GameOverScreen';
import Victory from './VictoryScreen';
import './StoryScreen.css';

const StoryScreen = () => {
  const { player, setPlayer, story, gameStatus, setGameStatus } = useContext(GameContext);
  const currentNode = story[player.currentNode];
  const [showRestart, setShowRestart] = useState(false);

  useGameLogic();

  useEffect(() => {
    if (!currentNode) return;

    let updatedInventory = [...player.inventory];
    let updatedHP = player.hp;

    // Apply onArrive effects
    if (currentNode.onArrive) {
      if (currentNode.onArrive.addItem && !updatedInventory.includes(currentNode.onArrive.addItem)) {
        updatedInventory.push(currentNode.onArrive.addItem);
      }
      if (currentNode.onArrive.takeDamage) {
        updatedHP -= currentNode.onArrive.takeDamage;
      }
    }

    // Update player state
    setPlayer({ ...player, inventory: updatedInventory, hp: updatedHP });

    // Handle endings
    if (currentNode.isEnding) {
      if (player.currentNode === 'goodEnding') {
        setGameStatus('victory');
      } else {
        setGameStatus('gameover');
      }
      setShowRestart(true);
    }
  }, [player.currentNode]);

  const handleChoice = (choice) => {
    setPlayer({ ...player, currentNode: choice.to });
  };

  const handleRestart = () => {
    localStorage.removeItem('gameState');
    setPlayer({
      name: '',
      hp: 100,
      inventory: [],
      currentNode: 'start',
    });
    setGameStatus('ongoing');
    setShowRestart(false);
  };

  // Show Game Over screen
  if (gameStatus === 'gameover') {
    return <GameOver onRestart={handleRestart} />;
  }

  // Show Victory screen
  if (gameStatus === 'victory') {
    return <Victory onRestart={handleRestart} />;
  }

  // Loading fallback
  if (!currentNode) {
    return (
      <div className="story-screen">
        <h2>Loading...</h2>
      </div>
    );
  }

  return (
    <div className="story-screen">
      <div className="player-status">
      <div><strong>Name:</strong> {player.name || 'Unknown Hunter'}</div>
      <div><strong>HP:</strong> {player.hp}</div>
      <div><strong>Inventory:</strong> {player.inventory.length > 0 ? player.inventory.join(', ') : 'Empty'}</div>
    </div>


      <h2>{currentNode.text}</h2>

      <div className="choices">
        {Array.isArray(currentNode.choices) &&
          currentNode.choices.map((choice, index) => {
            const hasRequiredItem = !choice.requires || player.inventory.includes(choice.requires);
            const shouldHide = choice.hideIf && player.inventory.includes(choice.hideIf);

            if (!hasRequiredItem || shouldHide) return null;

            return (
              <button key={index} onClick={() => handleChoice(choice)}>
                {choice.text}
              </button>
            );
          })}
      </div>

      {showRestart && (
        <div style={{ marginTop: '2rem' }}>
          <button onClick={handleRestart}>Play Again</button>
        </div>
      )}
    </div>
  );
};

export default StoryScreen;