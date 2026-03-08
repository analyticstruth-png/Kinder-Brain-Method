import React, { useState, useEffect, useCallback } from 'react';
import { getString } from '../../utils/language';
import { enhancedQuestions, jailQuestions, getQuestionsByGradeLevel } from '../../data/enhancedQuestions';
import { academicStandards } from '../../data/academicStandards';
import { 
  PlayerPosition, 
  Guardian, 
  GameState,
  AcademicLevel 
} from '../../types/game';
import EnhancedTriviaPopup from '../UI/EnhancedTriviaPopup';
import JailPenalty from '../UI/JailPenalty';
import Celebration from '../UI/Celebration';
import './EnhancedMazeGame.css';

interface EnhancedMazeGameProps {
  academicLevel: AcademicLevel['grade'];
  world: number;
  onHomeClick: () => void;
  onGameComplete?: (score: number, gems: number) => void;
  subject?: 'math' | 'science';
}

const EnhancedMazeGame: React.FC<EnhancedMazeGameProps> = ({ 
  academicLevel, 
  world = 1, 
  onHomeClick,
  onGameComplete,
  subject = 'math'
}) => {
  const [currentLanguage, setCurrentLanguage] = useState<'en' | 'es'>('en');
  const [gameState, setGameState] = useState<GameState>({
    playerPos: { x: 1, y: 1 },
    guardians: [],
    score: 0,
    lives: 3,
    showTrivia: false,
    currentQuestion: null,
    maze: [],
    language: 'en',
    lastPosition: { x: 1, y: 1 },
    inJail: false,
    jailQuestion: null,
    currentLevel: 1
  });

  const [showCelebration, setShowCelebration] = useState(false);
  const [currentGrade, setCurrentGrade] = useState<AcademicLevel['grade']>(academicLevel);
  const [completedGuardians, setCompletedGuardians] = useState<number[]>([]);
  const [collectedGems, setCollectedGems] = useState<number>(0);
  const [hintAvailable, setHintAvailable] = useState<boolean>(true);
  const [currentDialogue, setCurrentDialogue] = useState<string>('');

  // Enhanced thematic mazes with progressive difficulty
  const generateThematicMaze = useCallback((world: number, grade: string): number[][] => {
    const mazes = {
      1: [ // Foundational World - Simple paths
        [1,1,1,1,1,1,1,1,1,1,1,1,1],
        [1,0,0,0,0,0,0,3,0,0,0,0,1],
        [1,0,1,1,1,0,1,1,1,0,1,0,1],
        [1,0,1,2,1,0,0,2,0,0,1,0,1],
        [1,0,1,1,1,1,1,1,1,0,1,0,1],
        [1,0,0,0,0,0,0,0,0,0,0,0,1],
        [1,1,1,1,1,1,1,1,1,1,1,1,1]
      ],
      2: [ // Exploration World - More complex
        [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
        [1,0,0,0,1,0,0,0,0,0,1,0,0,0,1],
        [1,0,1,0,1,0,1,1,1,0,1,0,1,0,1],
        [1,0,1,0,0,0,0,2,0,0,0,0,1,0,1],
        [1,0,1,1,1,1,1,1,1,1,1,1,1,0,1],
        [1,0,0,0,0,0,0,3,0,0,0,0,0,0,1],
        [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]
      ],
      3: [ // Critical Thinking World - Multiple paths
        [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
        [1,0,0,0,0,0,1,3,0,0,0,3,1,0,0,0,1],
        [1,0,1,1,1,0,1,0,1,1,1,0,1,0,1,0,1],
        [1,0,1,2,1,0,0,0,1,2,1,0,0,0,1,0,1],
        [1,0,1,0,1,1,1,1,1,0,1,1,1,1,1,0,1],
        [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
        [1,1,1,1,1,0,1,1,1,1,1,1,1,0,1,1,1],
        [1,4,0,0,0,0,0,0,0,0,0,0,0,0,0,4,1],
        [1,1,1,1,1,0,1,1,1,1,1,1,1,0,1,1,1],
        [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
        [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]
      ]
    };
    
    return mazes[world as keyof typeof mazes] || mazes[1];
  }, []);

  // Enhanced guardians with thematic characters
  const initializeGuardians = useCallback((world: number, grade: string): Guardian[] => {
    const gradeQuestions = getQuestionsByGradeLevel(grade, world);
    const guardians = {
      1: [ // Friendly animal guides
        { id: 1, x: 7, y: 1, type: 1, questionId: gradeQuestions[0]?.id || '1_1', required: true, difficulty: 'easy' },
        { id: 2, x: 6, y: 3, type: 1, questionId: gradeQuestions[1]?.id || '1_2', required: false, difficulty: 'easy' },
        { id: 3, x: 8, y: 3, type: 1, questionId: gradeQuestions[2]?.id || '1_3', required: true, difficulty: 'easy' }
      ],
      2: [ // Explorer characters
        { id: 1, x: 7, y: 5, type: 2, questionId: gradeQuestions[0]?.id || '2_1', required: true, difficulty: 'medium' },
        { id: 2, x: 3, y: 3, type: 2, questionId: gradeQuestions[1]?.id || '2_2', required: false, difficulty: 'easy' },
        { id: 3, x: 11, y: 3, type: 2, questionId: gradeQuestions[2]?.id || '2_3', required: true, difficulty: 'medium' }
      ],
      3: [ // Wise wizards/scientists
        { id: 1, x: 7, y: 1, type: 3, questionId: gradeQuestions[0]?.id || '3_1', required: true, difficulty: 'medium' },
        { id: 2, x: 3, y: 3, type: 3, questionId: gradeQuestions[1]?.id || '3_2', required: false, difficulty: 'hard' },
        { id: 3, x: 11, y: 3, type: 3, questionId: gradeQuestions[2]?.id || '3_3', required: true, difficulty: 'medium' },
        { id: 4, x: 1, y: 7, type: 3, questionId: gradeQuestions[3]?.id || '3_4', required: true, difficulty: 'hard' },
        { id: 5, x: 15, y: 7, type: 3, questionId: gradeQuestions[4]?.id || '3_5', required: true, difficulty: 'hard' }
      ]
    };
    
    return guardians[world as keyof typeof guardians] || guardians[1];
  }, []);

  // Enhanced initialization
  useEffect(() => {
    const maze = generateThematicMaze(world, academicLevel);
    const guardians = initializeGuardians(world, academicLevel);
    
    setGameState(prev => ({
      ...prev,
      maze,
      guardians,
      language: currentLanguage
    }));

    // Show welcome dialogue
    showDialogue(
      currentLanguage === 'en' 
        ? getWorldIntroduction(world, academicLevel)
        : getWorldIntroductionSpanish(world, academicLevel)
    );
  }, [world, academicLevel, generateThematicMaze, initializeGuardians, currentLanguage]);

  // Enhanced dialogue system
  const showDialogue = (message: string) => {
    setCurrentDialogue(message);
    setTimeout(() => setCurrentDialogue(''), 4000);
  };

  const getWorldIntroduction = (world: number, grade: string): string => {
    const introductions = {
      1: `Welcome to Number Forest! I'm Sammy Squirrel. Help me count acorns and learn about numbers!`,
      2: `Ahoy! I'm Captain Count. Let's explore Shape Island and discover amazing shapes and patterns!`,
      3: `Greetings! I'm Professor Puzzle. Join me in Math Mountain to solve challenging number mysteries!`
    };
    return introductions[world as keyof typeof introductions] || 'Welcome to your learning adventure!';
  };

  const getWorldIntroductionSpanish = (world: number, grade: string): string => {
    const introductions = {
      1: `¡Bienvenido al Bosque de Números! Soy Sammy la Ardilla. ¡Ayúdame a contar bellotas y aprender sobre números!`,
      2: `¡Ahoy! Soy el Capitán Contar. ¡Exploremos la Isla de las Formas y descubramos formas y patrones increíbles!`,
      3: `¡Saludos! Soy el Profesor Rompecabezas. ¡Únete a mí en la Montaña Matemática para resolver misterios numéricos desafiantes!`
    };
    return introductions[world as keyof typeof introductions] || '¡Bienvenido a tu aventura de aprendizaje!';
  };

  // Enhanced movement with visual feedback
  const handleKeyPress = useCallback((e: KeyboardEvent) => {
    if (gameState.showTrivia || showCelebration || gameState.inJail || currentDialogue) return;
    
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
      
      if (gameState.maze[newY] && gameState.maze[newY][newX] !== undefined && gameState.maze[newY][newX] !== 1) {
        const newPlayerPos = { x: newX, y: newY };
        setGameState(prev => ({ 
          ...prev, 
          playerPos: newPlayerPos,
          lastPosition: prev.playerPos
        }));
        
        checkCellInteraction(newX, newY);
      }
    }
  }, [gameState, showCelebration, currentDialogue]);

  // Enhanced cell interactions
  const checkCellInteraction = (x: number, y: number) => {
    checkGemCollection(x, y);
    checkCheckpoint(x, y);
    checkJailArea(x, y);
    checkGuardianCollision(x, y);
    checkLearningClue(x, y);
  };

  const checkLearningClue = (x: number, y: number) => {
    // Random chance to show learning clues
    if (Math.random() < 0.1 && hintAvailable) {
      const clues = {
        math: [
          "Tip: Counting helps us understand numbers!",
          "Did you know? Addition is like putting groups together!",
          "Remember: Shapes are all around us!",
          "Patterns help us predict what comes next!"
        ],
        science: [
          "Fun fact: Plants need sunlight to grow!",
          "Did you know? Animals have different habitats!",
          "Weather changes with the seasons!",
          "Our five senses help us explore the world!"
        ]
      };
      
      const subjectClues = clues[subject] || clues.math;
      const randomClue = subjectClues[Math.floor(Math.random() * subjectClues.length)];
      showDialogue(randomClue);
      setHintAvailable(false);
      setTimeout(() => setHintAvailable(true), 10000);
    }
  };

  const checkGemCollection = (x: number, y: number) => {
    if (gameState.maze[y] && gameState.maze[y][x] === 2) {
      setGameState(prev => ({
        ...prev,
        score: prev.score + 10,
        maze: prev.maze.map((row, rowY) => 
          rowY === y ? row.map((cell, cellX) => cellX === x ? 0 : cell) : row
        )
      }));
      setCollectedGems(prev => prev + 1);
      showDialogue(currentLanguage === 'en' ? '💎 Knowledge gem collected! +10 points' : '💎 ¡Gema de conocimiento recolectada! +10 puntos');
    }
  };

  const checkCheckpoint = (x: number, y: number) => {
    if (gameState.maze[y] && gameState.maze[y][x] === 3) {
      setGameState(prev => ({
        ...prev,
        score: prev.score + 25,
        currentLevel: prev.currentLevel + 1
      }));
      setShowCelebration(true);
      showDialogue(currentLanguage === 'en' ? '🎉 Checkpoint reached! Level up!' : '🎉 ¡Punto de control alcanzado! ¡Sube de nivel!');
      setTimeout(() => setShowCelebration(false), 2000);
    }
  };

  const checkJailArea = (x: number, y: number) => {
    if (gameState.maze[y] && gameState.maze[y][x] === 4 && !completedGuardians.includes(1)) {
      const randomJailQuestion = jailQuestions[Math.floor(Math.random() * jailQuestions.length)];
      setGameState(prev => ({
        ...prev,
        inJail: true,
        jailQuestion: randomJailQuestion,
        playerPos: { x: 1, y: prev.maze.length - 2 }
      }));
      showDialogue(currentLanguage === 'en' ? '🔒 Oh no! You need to answer a question to continue!' : '🔒 ¡Oh no! ¡Necesitas responder una pregunta para continuar!');
    }
  };

  const checkGuardianCollision = (x: number, y: number) => {
    const collidedGuardian = gameState.guardians.find(g => g.x === x && g.y === y);
    if (collidedGuardian && !completedGuardians.includes(collidedGuardian.id)) {
      const question = enhancedQuestions[world]?.find(q => q.id === collidedGuardian.questionId);
      if (question) {
        setGameState(prev => ({
          ...prev,
          currentQuestion: question,
          showTrivia: true
        }));
        
        // Show guardian-specific dialogue
        const guardianDialogues = {
          1: currentLanguage === 'en' ? "Hello! I'm Sammy! Can you help me with this question?" : "¡Hola! ¡Soy Sammy! ¿Puedes ayudarme con esta pregunta?",
          2: currentLanguage === 'en' ? "Ahoy matey! Answer this to continue your adventure!" : "¡Ahoy amigo! ¡Responde esto para continuar tu aventura!",
          3: currentLanguage === 'en' ? "Greetings, young scholar! Let's test your knowledge!" : "¡Saludos, joven erudito! ¡Pongamos a prueba tus conocimientos!"
        };
        
        showDialogue(guardianDialogues[collidedGuardian.type as keyof typeof guardianDialogues] || 
          (currentLanguage === 'en' ? "Can you answer this question?" : "¿Puedes responder esta pregunta?"));
      }
    }
  };

  // Enhanced answer handling
  const handleAnswer = (isCorrect: boolean) => {
    if (isCorrect && gameState.currentQuestion) {
      const points = gameState.currentQuestion.difficulty === 'hard' ? 30 : 
                    gameState.currentQuestion.difficulty === 'medium' ? 20 : 15;
      
      setGameState(prev => {
        const currentGuardian = prev.guardians.find(g => 
          g.questionId === prev.currentQuestion?.id
        );
        
        const newCompletedGuardians = currentGuardian ? [...completedGuardians, currentGuardian.id] : completedGuardians;
        
        return {
          ...prev,
          score: prev.score + points,
          showTrivia: false,
          currentQuestion: null,
          guardians: currentGuardian ? 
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
      showDialogue(currentLanguage === 'en' ? '🎉 Correct! Great job learning!' : '🎉 ¡Correcto! ¡Gran trabajo aprendiendo!');
      setTimeout(() => setShowCelebration(false), 2000);
      
      // Check for game completion
      if (completedGuardians.length + 1 >= gameState.guardians.filter(g => g.required).length) {
        setTimeout(() => {
          showDialogue(currentLanguage === 'en' ? '🏆 Amazing! You completed the world!' : '🏆 ¡Increíble! ¡Completaste el mundo!');
          onGameComplete?.(gameState.score + points, collectedGems + 1);
        }, 2000);
      }
    } else {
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
      
      showDialogue(currentLanguage === 'en' ? '💡 That was tricky! Let me help you learn this.' : '💡 ¡Eso fue complicado! Déjame ayudarte a aprender esto.');
      
      if (gameState.lives <= 1) {
        setTimeout(() => onGameComplete?.(gameState.score, collectedGems), 1000);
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
        playerPos: { x: 1, y: 1 }
      }));
      showDialogue(currentLanguage === 'en' ? '🎉 You learned it! Back to adventure!' : '🎉 ¡Lo aprendiste! ¡De vuelta a la aventura!');
    } else {
      setGameState(prev => ({
        ...prev,
        inJail: false,
        jailQuestion: null,
        lives: prev.lives - 1,
        playerPos: { x: 1, y: 1 }
      }));
      
      if (gameState.lives <= 1) {
        setTimeout(() => onGameComplete?.(gameState.score, collectedGems), 1000);
      }
    }
  };

  const toggleLanguage = () => {
    setCurrentLanguage(prev => prev === 'en' ? 'es' : 'en');
  };

  useEffect(() => {
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [handleKeyPress]);

  const requiredGuardians = gameState.guardians.filter(g => g.required);
  const progressPercentage = requiredGuardians.length > 0 
    ? (completedGuardians.length / requiredGuardians.length) * 100 
    : 0;

  const getGuardianCharacter = (type: number) => {
    const characters = ['🐿️', '🏴‍☠️', '🧙‍♂️'];
    return characters[type - 1] || '🤖';
  };

  return (
    <div className="enhanced-maze-game-container">
      {showCelebration && <Celebration language={currentLanguage} />}
      
      <div className="game-controls">
        <button className="home-button" onClick={onHomeClick}>
          🏠 {currentLanguage === 'en' ? 'Home' : 'Inicio'}
        </button>
        
        <div className="game-stats">
          <div className="stat-item">
            <span className="stat-label">{currentLanguage === 'en' ? 'Score' : 'Puntuación'}:</span>
            <span className="stat-value">{gameState.score}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">{currentLanguage === 'en' ? 'Lives' : 'Vidas'}:</span>
            <span className="stat-value">
              {Array.from({ length: Math.max(0, gameState.lives) }).map((_, i) => (
                <span key={i} className="heart">❤️</span>
              ))}
            </span>
          </div>
          <div className="stat-item">
            <span className="stat-label">{currentLanguage === 'en' ? 'Gems' : 'Gemas'}:</span>
            <span className="stat-value">💎 {collectedGems}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">{currentLanguage === 'en' ? 'Grade' : 'Grado'}:</span>
            <span className="stat-value grade-badge">{currentGrade}</span>
          </div>
          <button className="language-toggle-btn" onClick={toggleLanguage}>
            {currentLanguage === 'en' ? 'ES' : 'EN'}
          </button>
        </div>
      </div>

      {currentDialogue && (
        <div className="dialogue-bubble">
          <div className="dialogue-content">
            {currentDialogue}
          </div>
        </div>
      )}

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
                    <div className="checkpoint">⭐</div>
                  )}
                  {cell === 4 && (
                    <div className="jail-cell">🔒</div>
                  )}
                  {gameState.guardians.map(g => 
                    g.x === x && g.y === y && (
                      <div 
                        key={g.id} 
                        className={`guardian ${completedGuardians.includes(g.id) ? 'completed' : ''} ${
                          g.required ? 'required' : 'optional'
                        }`}
                      >
                        {getGuardianCharacter(g.type)}
                        {g.required && !completedGuardians.includes(g.id) && (
                          <span className="required-badge">!</span>
                        )}
                      </div>
                    )
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="game-info">
        <div className="progress-section">
          <div className="progress-label">
            {currentLanguage === 'en' ? 'Learning Progress' : 'Progreso de Aprendizaje'}
          </div>
          <div className="progress-bar">
            <div 
              className="progress-fill"
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>
          <div className="progress-text">
            {completedGuardians.length} of {requiredGuardians.length} {currentLanguage === 'en' ? 'challenges completed' : 'desafíos completados'}
          </div>
        </div>

        <div className="learning-tips">
          <div className="tip-item">
            <span className="tip-icon">💡</span>
            <span className="tip-text">
              {currentLanguage === 'en' 
                ? 'Collect gems for bonus knowledge points!'
                : '¡Recoge gemas para puntos de conocimiento extra!'}
            </span>
          </div>
          <div className="tip-item">
            <span className="tip-icon">🎯</span>
            <span className="tip-text">
              {currentLanguage === 'en' 
                ? 'Answer questions to help the characters!'
                : '¡Responde preguntas para ayudar a los personajes!'}
            </span>
          </div>
        </div>
      </div>

      {gameState.showTrivia && gameState.currentQuestion && (
        <EnhancedTriviaPopup 
          question={gameState.currentQuestion}
          language={currentLanguage}
          onAnswer={handleAnswer}
        />
      )}

      {gameState.inJail && gameState.jailQuestion && (
        <JailPenalty 
          question={gameState.jailQuestion}
          language={currentLanguage}
          onAnswer={handleJailAnswer}
        />
      )}
    </div>
  );
};

export default EnhancedMazeGame;
