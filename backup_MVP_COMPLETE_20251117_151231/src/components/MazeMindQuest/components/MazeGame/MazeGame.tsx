import React, { useState, useEffect, useCallback } from 'react';
import { getString } from '../../utils/language';
import { getQuestionById } from '../../data/questions';
import { 
  MazeMindQuestProps, 
  PlayerPosition, 
  Guardian, 
  GameState 
} from '../../types/game';
import TriviaPopup from '../UI/TriviaPopup';
import './MazeGame.css';

const MazeGame: React.FC<MazeMindQuestProps> = ({ 
  world, 
  language, 
  onGameEnd,
  config 
}) => {
  const [gameState, setGameState] = useState<GameState>({
    playerPos: { x: 1, y: 1 },
    guardians: [],
    score: 0,
    lives: config?.initialLives || 3,
    showTrivia: false,
    currentQuestion: null,
    maze: [],
    language
  });

  // Sample maze layout (15x15) - 0 = path, 1 = wall
  const generateMaze = useCallback((): number[][] => {
    return [
      [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
      [1,0,0,0,0,0,1,0,0,0,0,0,0,0,1],
      [1,0,1,1,1,0,1,0,1,1,1,1,1,0,1],
      [1,0,1,0,0,0,0,0,0,0,0,0,1,0,1],
      [1,0,1,0,1,1,1,1,1,1,1,0,1,0,1],
      [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
      [1,1,1,1,1,0,1,1,1,1,1,1,1,0,1],
      [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
      [1,0,1,1,1,1,1,1,1,1,1,1,1,1,1],
      [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
      [1,1,1,1,1,1,1,0,1,1,1,1,1,0,1],
      [1,0,0,0,0,0,0,0,1,0,0,0,0,0,1],
      [1,0,1,1,1,1,1,1,1,0,1,1,1,1,1],
      [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
      [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]
    ];
  }, []);

  const initializeGuardians = useCallback((): Guardian[] => {
    return [
      { id: 1, x: 7, y: 7, type: world, questionId: `${world}_1` },
      { id: 2, x: 3, y: 12, type: world, questionId: `${world}_2` }
    ];
  }, [world]);

  useEffect(() => {
    setGameState(prev => ({
      ...prev,
      maze: generateMaze(),
      guardians: initializeGuardians(),
      language
    }));
  }, [generateMaze, initializeGuardians, language]);

  const handleKeyPress = useCallback((e: KeyboardEvent) => {
    if (gameState.showTrivia) return;
    
    const moves: { [key: string]: PlayerPosition } = {
      'ArrowUp': { x: 0, y: -1 },
      'ArrowDown': { x: 0, y: 1 },
      'ArrowLeft': { x: -1, y: 0 },
      'ArrowRight': { x: 1, y: 0 }
    };
    
    const move = moves[e.key];
    if (move) {
      const newX = gameState.playerPos.x + move.x;
      const newY = gameState.playerPos.y + move.y;
      
      // Check wall collision
      if (gameState.maze[newY] && gameState.maze[newY][newX] === 0) {
        const newPlayerPos = { x: newX, y: newY };
        setGameState(prev => ({ ...prev, playerPos: newPlayerPos }));
        checkGuardianCollision(newX, newY);
      }
    }
  }, [gameState]);

  const checkGuardianCollision = (x: number, y: number) => {
    const collidedGuardian = gameState.guardians.find(g => g.x === x && g.y === y);
    if (collidedGuardian) {
      const question = getQuestionById(collidedGuardian.questionId);
      if (question) {
        setGameState(prev => ({
          ...prev,
          currentQuestion: question,
          showTrivia: true
        }));
      }
    }
  };

  const handleAnswer = (isCorrect: boolean) => {
    if (isCorrect) {
      setGameState(prev => ({
        ...prev,
        score: prev.score + (config?.pointsPerCorrect || 10),
        guardians: prev.guardians.filter(g => g.id !== prev.currentQuestion?.id.split('_')[1]),
        showTrivia: false,
        currentQuestion: null
      }));
    } else {
      const newLives = gameState.lives - 1;
      setGameState(prev => ({
        ...prev,
        lives: newLives,
        showTrivia: false,
        currentQuestion: null
      }));
      
      if (newLives <= 0) {
        onGameEnd(gameState.score);
      }
    }
  };

  useEffect(() => {
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [handleKeyPress]);

  return (
    <div className="maze-game-container">
      <div className="game-header">
        <div className="score-display">
          {getString('score', language)}: {gameState.score}
        </div>
        <div className="lives-display">
          {getString('lives', language)}: ❤️ {gameState.lives}
        </div>
      </div>

      <div className="maze-grid">
        {gameState.maze.map((row, y) => (
          <div key={y} className="maze-row">
            {row.map((cell, x) => (
              <div
                key={x}
                className={`maze-cell ${
                  cell === 1 ? 'maze-wall' : 'maze-path'
                } ${
                  gameState.playerPos.x === x && gameState.playerPos.y === y ? 'player-cell' : ''
                }`}
              >
                {gameState.playerPos.x === x && gameState.playerPos.y === y && (
                  <div className="player">🧭</div>
                )}
                {gameState.guardians.map(g => g.x === x && g.y === y && (
                  <div key={g.id} className="guardian">
                    {g.type === 'math' ? '🤖' : '🐠'}
                  </div>
                ))}
              </div>
            ))}
          </div>
        ))}
      </div>

      {gameState.showTrivia && gameState.currentQuestion && (
        <TriviaPopup 
          question={gameState.currentQuestion}
          language={language}
          onAnswer={handleAnswer}
        />
      )}
    </div>
  );
};

export default MazeGame;