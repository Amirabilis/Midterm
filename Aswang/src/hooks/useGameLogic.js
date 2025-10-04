import { useEffect, useContext } from 'react';
import { GameContext } from '../contexts/GameContext';

const useGameLogic = () => {
  const { player, gameStatus, setGameStatus } = useContext(GameContext);

  useEffect(() => {
    if (player.hp <= 0 && gameStatus !== 'gameover') {
      setGameStatus('gameover');
    }
  }, [player.hp, gameStatus]);
};

export default useGameLogic;