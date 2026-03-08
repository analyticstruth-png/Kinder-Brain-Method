import React, { useState, useEffect, useCallback } from 'react';
import { getString } from '../../utils/language';
import { enhancedQuestions, jailQuestions, getQuestionsByGradeLevel } from '../../data/enhancedQuestions';
import { academicStandards } from '../../data/academicStandards';
import { 
  MazeMindQuestProps, 
  PlayerPosition, 
  Guardian, 
  GameState,
  AcademicLevel 
} from '../../types/game';
import EnhancedTriviaPopup from '../UI/EnhancedTriviaPopup';
import JailPenalty from '../UI/JailPenalty';
import Celebration from '../UI/Celebration';
import './ProfessionalMazeGame.css';

const ProfessionalMazeGame: React.FC<MazeMindQuestProps> = ({ 
  world, 
  language, 
  onGameEnd,
  onReturnHome,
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
    language,
    lastPosition: { x: 1, y: 1 },
    inJail: false,
    jailQuestion: null,
    currentLevel: 1
  });

  const [showCelebration, setShowCelebration] = useState(false);
  const [currentGrade, setCurrentGrade] = useState<AcademicLevel['grade']>(config?.currentGrade || '1');
  const [completedGuardians, setCompletedGuardians] = useState<number[]>([]);

  // Professional maze with multiple checkpoints and jail area
  const generateProfessionalMaze = useCallback((): number[][] => {
    return [
      [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
      [1,0,0,0,0,0,1,3,0,0,0,3,1,0,0,0,0,0,1], // 3 = checkpoint
      [1,0,1,1,1,0,1,0,1,1,1,0,1,0,1,1,1,0,1],
      [1,0,1,2,1,0,0,0,1,2,1,0,0,0,1,2,1,0,1], // 2 = collectible gems
      [1,0,1,0,1,1,1,1,1,0,1,1,1,1,1,0,1,0,1],
      [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
      [1,1,1,1,1,0,1,1,1,1,1,1,1,0,1,1,1,1,1],
      [1,4,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,4,1], // 4 = jail cells
      [1,1,1,1,1,0,1,1,1,1,1,1,1,0,1,1,1,1,1],
      [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
      [1,0,1,1,1,1,1,0,1,1,1,1,1,0,1,1,1,0,1],
      [1,0,1,2,1,0,0,0,1,2,1,0,0,0,1,2,1,0,1],
      [1,0,1,0,1,0,1,1,1,0,1,1,1,0,1,0,1,0,1],
      [1,0,0,0,0,0,1,4,0,0,0,4,1,0,0,0,0,0,1],
      [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]
    ];
  }, []);

  const initializeGuardians = useCallback((): Guardian[] => {
    const gradeQuestions = getQuestionsByGradeLevel(currentGrade, world);
    return [
      // Checkpoint 1 Guardians
      { id: 1, x: 7, y: 1, type: world, questionId: gradeQuestions[0]?.id || `${world}_1`, required: true, difficulty: 'easy' },
      { id: 2, x: 11, y: 1, type: world, questionId: gradeQuestions[1]?.id || `${world}_2`, required: true, difficulty: 'easy' },
      // Main Path Guardians
      { id: 3, x: 3, y: 3, type: world, questionId: gradeQuestions[2]?.id || `${world}_3`, required: false, difficulty: 'medium' },
      { id: 4, x: 9, y: 3, type: world, questionId: gradeQuestions[3]?.id || `${world}_4`, required: false, difficulty: 'medium' },
      { id: 5, x: 15, y: 3, type: world, questionId: gradeQuestions[4]?.id || `${world}_5`, required: false, difficulty: 'medium' },
      // Final Checkpoint Guardians
      { id: 6, x: 1, y: 7, type: world, questionId: gradeQuestions[5]?.id || `${world}_6`, required: true, difficulty: 'hard' },
      { id: 7, x: 17, y: 7, type: world, questionId: gradeQuestions[6]?.id || `${world}_7`, required: true, difficulty: 'hard' }
    ];
  }, [world, currentGrade]);

  useEffect(() => {
    setGameState(prev => ({
      ...prev,
      maze: generateProfessionalMaze(),
      guardians: initializeGuardians(),
      language
    }));
  }, [generateProfessionalMaze, initializeGuardians, language]);

  const handleKeyPress = useCallback((e: KeyboardEvent) => {
    if (gameState.showTrivia || showCelebration || gameState.inJail) return;
    
    const moves: { [key: string]: PlayerPosition } = {
      'ArrowUp': { x: 0, y: -1 },
      'ArrowDown': { x: 0, y: 1 },
      'ArrowLeft': { x: -1, y: 0 },
      'ArrowRight': { x: 1, y: 0 },
      'w': { x: 0, y: -1 },
      's': { x: 0, y: 1 },
      'a': { x: -1, y: 0 },
      'd': { x: 1, y: 0 }
    };
    
    const move = moves[e.key];
    if (move) {
      const newX = gameState.playerPos.x + move.x;
      const newY = gameState.playerPos.y + move.y;
      
      if (gameState.maze[newY] && gameState.maze[newY][newX] !== 1) {
        const newPlayerPos = { x: newX, y: newY };
        setGameState(prev => ({ 
          ...prev, 
          playerPos: newPlayerPos,
          lastPosition: prev.playerPos
        }));
        
        checkGuardianCollision(newX, newY);
        checkGemCollection(newX, newY);
        checkCheckpoint(newX, newY);
        checkJailArea(newX, newY);
      }
    }
  }, [gameState, showCelebration]);

  const checkGemCollection = (x: number, y: number) => {
    if (gameState.maze[y][x] === 2) {
      setGameState(prev => ({
        ...prev,
        score: prev.score + 10,
        maze: prev.maze.map((row, rowY) => 
          rowY === y ? row.map((cell, cellX) => cellX === x ? 0 : cell) : row
        )
      }));
    }
  };

  const checkCheckpoint = (x: number, y: number) => {
    if (gameState.maze[y][x] === 3) {
      setGameState(prev => ({
        ...prev,
        score: prev.score + 25,
        currentLevel: prev.currentLevel + 1
      }));
    }
  };

  const checkJailArea = (x: number, y: number) => {
    if (gameState.maze[y][x] === 4 && !completedGuardians.includes(1)) {
      // Send to jail if first guardian not completed
      const randomJailQuestion = jailQuestions[Math.floor(Math.random() * jailQuestions.length)];
      setGameState(prev => ({
        ...prev,
        inJail: true,
        jailQuestion: randomJailQuestion,
        playerPos: { x: 1, y: 13 } // Jail position
      }));
    }
  };

  const checkGuardianCollision = (x: number, y: number) => {
    const collidedGuardian = gameState.guardians.find(g => g.x === x && g.y === y);
    if (collidedGuardian && !completedGuardians.includes(collidedGuardian.id)) {
      const question = enhancedQuestions[world].find(q => q.id === collidedGuardian.questionId);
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
      const points = gameState.currentQuestion?.difficulty === 'hard' ? 30 : 
                    gameState.currentQuestion?.difficulty === 'medium' ? 20 : 15;
      
      setGameState(prev => {
        const currentGuardian = prev.guardians.find(g => 
          g.questionId === prev.currentQuestion?.id
        );
        
        return {
          ...prev,
          score: prev.score + points,
          showTrivia: false,
          currentQuestion: null,
          guardians: currentGuardian?.required ? 
            prev.guardians.filter(g => g.id !== currentGuardian.id) : prev.guardians
        };
      });
      
      if (gameState.currentQuestion) {
        const currentGuardian = gameState.guardians.find(g => 
          g.questionId === gameState.currentQuestion?.id
        );
        if (currentGuardian) {
          setCompletedGuardians(prev => [...prev, currentGuardian.id]);
        }
      }
      
      setShowCelebration(true);
      setTimeout(() => setShowCelebration(false), 2000);
      
      // Check if all required guardians are completed
      const requiredGuardians = gameState.guardians.filter(g => g.required);
      const completedRequired = requiredGuardians.every(g => 
        completedGuardians.includes(g.id) || g.questionId === gameState.currentQuestion?.id
      );
      
      if (completedRequired && requiredGuardians.length > 0) {
        setTimeout(() => {
          setGameState(prev => ({ ...prev, currentLevel: prev.currentLevel + 1 }));
        }, 2000);
      }
    } else {
      // Wrong answer - go to jail
      const randomJailQuestion = jailQuestions[Math.floor(Math.random() * jailQuestions.length)];
      setGameState(prev => ({
        ...prev,
        playerPos: prev.lastPosition,
        lives: prev.lives - 1,
        showTrivia: false,
        currentQuestion: null,
        inJail: true,
        jailQuestion: randomJailQuestion
      }));
      
      if (gameState.lives <= 1) {
        setTimeout(() => onGameEnd(gameState.score), 1000);
      }
    }
  };

  const handleJailAnswer = (isCorrect: boolean) => {
    if (isCorrect) {
      setGameState(prev => ({
        ...prev,
        inJail: false,
        jailQuestion: null,
        score: prev.score + 5,
        playerPos: { x: 1, y: 1 } // Return to start
      }));
    } else {
      setGameState(prev => ({
        ...prev,
        inJail: false,
        jailQuestion: null,
        lives: prev.lives - 1,
        playerPos: { x: 1, y: 1 }
      }));
      
      if (gameState.lives <= 1) {
        setTimeout(() => onGameEnd(gameState.score), 1000);
      }
    }
  };

  useEffect(() => {
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [handleKeyPress]);

  const handleGradeChange = (grade: AcademicLevel['grade']) => {
    setCurrentGrade(grade);
    setGameState(prev => ({
      ...prev,
      guardians: initializeGuardians(),
      completedGuardians: []
    }));
  };

  return (
    <div className="professional-maze-game-container">
      {showCelebration && <Celebration language={language} />}
      
      <div className="game-controls">
        <button className="home-button" onClick={onReturnHome}>
          🏠 {getString('home', language)}
        </button>
        
        <div className="game-stats">
          <div className="stat-item">
            <span className="stat-label">{getString('score', language)}:</span>
            <span className="stat-value">{gameState.score}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">{getString('lives', language)}:</span>
            <span className="stat-value">
              {Array.from({ length: gameState.lives }).map((_, i) => (
                <span key={i} className="heart">❤️</span>
              ))}
            </span>
          </div>
          <div className="stat-item">
            <span className="stat-label">{getString('grade', language)}:</span>
            <span className="stat-value grade-badge">{currentGrade}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Level:</span>
            <span className="stat-value level-badge">{gameState.currentLevel}</span>
          </div>
        </div>
      </div>

      <div className="maze-container">
        <div className="maze-grid">
          {gameState.maze.map((row, y) => (
            <div key={y} className="maze-row">
              {row.map((cell, x) => (
                <div
                  key={x}
                  className={`maze-cell ${
                    cell === 1 ? 'maze-wall' : 
                    cell === 2 ? 'maze-gem' :
                    cell === 3 ? 'maze-checkpoint' :
                    cell === 4 ? 'maze-jail' : 'maze-path'
                  } ${
                    gameState.playerPos.x === x && gameState.playerPos.y === y ? 'player-cell' : ''
                  }`}
                >
                  {gameState.playerPos.x === x && gameState.playerPos.y === y && (
                    <div className="player">🧭</div>
                  )}
                  {cell === 2 && (
                    <div className="gem">💎</div>
                  )}
                  {cell === 3 && (
                    <div className="checkpoint">✅</div>
                  )}
                  {cell === 4 && (
                    <div className="jail-cell">🔒</div>
                  )}
                  {gameState.guardians.map(g => g.x === x && g.y === y && (
                    <div 
                      key={g.id} 
                      className={`guardian ${completedGuardians.includes(g.id) ? 'completed' : ''} ${
                        g.required ? 'required' : 'optional'
                      }`}
                    >
                      {g.type === 'math' ? '🤖' : '🐠'}
                      {g.required && <span className="required-badge">!</span>}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="game-info">
        <div className="progress-section">
          <div className="progress-label">Lesson Progress</div>
          <div className="progress-bar">
            <div 
              className="progress-fill"
              style={{ width: `${(completedGuardians.length / gameState.guardians.filter(g => g.required).length) * 100}%` }}
            ></div>
          </div>
          <div className="progress-text">
            {completedGuardians.length} of {gameState.guardians.filter(g => g.required).length} key concepts mastered
          </div>
        </div>
      </div>

      {gameState.showTrivia && gameState.currentQuestion && (
        <EnhancedTriviaPopup 
          question={gameState.currentQuestion}
          language={language}
          onAnswer={handleAnswer}
        />
      )}

      {gameState.inJail && gameState.jailQuestion && (
        <JailPenalty 
          question={gameState.jailQuestion}
          language={language}
          onAnswer={handleJailAnswer}
        />
      )}
    </div>
  );
};

export default ProfessionalMazeGame;