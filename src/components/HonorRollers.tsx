import React, { useState, useEffect } from 'react';
import { Trophy, Book, Coins, Globe, Zap, Map, Compass, X } from 'lucide-react';
import './HonorRollers.css';

const HonorRollers: React.FC = () => {
  const [gameState, setGameState] = useState<'setup' | 'playing' | 'finished'>('setup');
  const [player, setPlayer] = useState({
    position: { x: 1, y: 1 },
    knowledge: 0,
    coins: 5, // Start with 5 coins
    moves: 0
  });
  const [currentQuestion, setCurrentQuestion] = useState<any>(null);
  const [showQuestion, setShowQuestion] = useState(false);
  const [gameMessage, setGameMessage] = useState('');
  const [language, setLanguage] = useState<'english' | 'spanish'>('english');
  const [lastCoinChange, setLastCoinChange] = useState(0);

  // FOREST ADVENTURE LABYRINTH (15x15 grid) - Complex paths with mountains
  const LABYRINTH = [
    // 0 = mountain, 1 = path, 2 = start, 3 = finish, 4 = question, 5 = bonus, 6 = obstacle
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 2, 1, 0, 4, 1, 1, 0, 4, 1, 0, 1, 1, 1, 0],
    [0, 1, 0, 1, 0, 0, 1, 0, 1, 0, 1, 0, 0, 1, 0],
    [0, 1, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 0, 1, 0],
    [0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 1, 0, 1, 0],
    [0, 4, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 0],
    [0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0],
    [0, 1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0],
    [0, 0, 0, 1, 0, 1, 0, 1, 0, 0, 0, 0, 0, 1, 0],
    [0, 5, 0, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1, 0],
    [0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 1, 0, 1, 0],
    [0, 1, 1, 1, 0, 1, 1, 1, 0, 1, 0, 1, 1, 1, 0],
    [0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0],
    [0, 4, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 3, 0]
  ];

  const questions = {
    math: [
      {
        question: { english: "Count the trees: 🌲🌲🌲 How many trees?", spanish: "Cuenta los árboles: 🌲🌲🌲 ¿Cuántos árboles?" },
        options: { english: ["2 trees", "3 trees", "4 trees", "5 trees"], spanish: ["2 árboles", "3 árboles", "4 árboles", "5 árboles"] },
        correct: 1,
        value: 5,
        visual: "🌲🌲🌲",
        hint: { english: "Count the green pine trees!", spanish: "¡Cuenta los pinos verdes!" }
      },
      {
        question: { english: "Forest addition: 2 squirrels + 3 squirrels = ?", spanish: "Suma del bosque: 2 ardillas + 3 ardillas = ?" },
        options: { english: ["4 squirrels", "5 squirrels", "6 squirrels", "7 squirrels"], spanish: ["4 ardillas", "5 ardillas", "6 ardillas", "7 ardillas"] },
        correct: 1,
        value: 5,
        visual: "🐿️🐿️ + 🐿️🐿️🐿️ = ?",
        hint: { english: "2 + 3 = 5!", spanish: "¡2 + 3 = 5!" }
      },
      {
        question: { english: "How many birds are flying? 🐦🐦", spanish: "¿Cuántos pájaros están volando? 🐦🐦" },
        options: { english: ["1 bird", "2 birds", "3 birds", "4 birds"], spanish: ["1 pájaro", "2 pájaros", "3 pájaros", "4 pájaros"] },
        correct: 1,
        value: 5,
        visual: "🐦🐦",
        hint: { english: "Count the yellow birds!", spanish: "¡Cuenta los pájaros amarillos!" }
      },
      {
        question: { english: "Forest shapes: How many sides does a triangle have?", spanish: "Formas del bosque: ¿Cuántos lados tiene un triángulo?" },
        options: { english: ["2 sides", "3 sides", "4 sides", "5 sides"], spanish: ["2 lados", "3 lados", "4 lados", "5 lados"] },
        correct: 1,
        value: 5,
        visual: "🔺",
        hint: { english: "Tri- means three!", spanish: "¡Tri- significa tres!" }
      }
    ],
    science: [
      {
        question: { english: "Which animal lives in the forest?", spanish: "¿Qué animal vive en el bosque?" },
        options: { english: ["🐻 Bear", "🐬 Dolphin", "🐪 Camel", "🦒 Giraffe"], spanish: ["🐻 Oso", "🐬 Delfín", "🐪 Camello", "🦒 Jirafa"] },
        correct: 0,
        value: 5,
        visual: "🌲 → ?",
        hint: { english: "It's big and furry with claws!", spanish: "¡Es grande y peludo con garras!" }
      },
      {
        question: { english: "What do rabbits eat?", spanish: "¿Qué comen los conejos?" },
        options: { english: ["🥕 Carrots", "🍕 Pizza", "🍦 Ice cream", "🍔 Burgers"], spanish: ["🥕 Zanahorias", "🍕 Pizza", "🍦 Helado", "🍔 Hamburguesas"] },
        correct: 0,
        value: 5,
        visual: "🐰 → ?",
        hint: { english: "They love orange vegetables!", spanish: "¡Les encantan las verduras naranjas!" }
      },
      {
        question: { english: "Which one helps plants grow?", spanish: "¿Cuál ayuda a las plantas a crecer?" },
        options: { english: ["☀️ Sun", "🌙 Moon", "⭐ Stars", "🌈 Rainbow"], spanish: ["☀️ Sol", "🌙 Luna", "⭐ Estrellas", "🌈 Arcoíris"] },
        correct: 0,
        value: 5,
        visual: "🌱 → ?",
        hint: { english: "It's bright and warm during the day!", spanish: "¡Es brillante y cálido durante el día!" }
      },
      {
        question: { english: "What season do trees lose leaves?", spanish: "¿En qué estación pierden hojas los árboles?" },
        options: { english: ["🍂 Fall", "🌷 Spring", "☀️ Summer", "⛄ Winter"], spanish: ["🍂 Otoño", "🌷 Primavera", "☀️ Verano", "⛄ Invierno"] },
        correct: 0,
        value: 5,
        visual: "🍁 → ?",
        hint: { english: "Leaves change color and fall down!", spanish: "¡Las hojas cambian de color y caen!" }
      }
    ],
    reading: [
      {
        question: { english: "Which letter comes after C?", spanish: "¿Qué letra viene después de C?" },
        options: { english: ["🔤 D", "🔤 E", "🔤 F", "🔤 G"], spanish: ["🔤 D", "🔤 E", "🔤 F", "🔤 G"] },
        correct: 0,
        value: 5,
        visual: "A B C → ?",
        hint: { english: "A, B, C, D...!", spanish: "¡A, B, C, D...!" }
      },
      {
        question: { english: "What rhymes with 'tree'?", spanish: "¿Qué rima con 'árbol'?" },
        options: { english: ["🐝 Bee", "🐦 Bird", "🌺 Flower", "🍄 Mushroom"], spanish: ["🐝 Abeja", "🐦 Pájaro", "🌺 Flor", "🍄 Hongo"] },
        correct: 0,
        value: 5,
        visual: "tree → ?",
        hint: { english: "Think of a buzzing insect!", spanish: "¡Piensa en un insecto que zumba!" }
      },
      {
        question: { english: "Which word starts with 'F'?", spanish: "¿Qué palabra empieza con 'F'?" },
        options: { english: ["🦊 Fox", "🐻 Bear", "🐰 Rabbit", "🦌 Deer"], spanish: ["🦊 Zorro", "🐻 Oso", "🐰 Conejo", "🦌 Ciervo"] },
        correct: 0,
        value: 5,
        visual: "F → ?",
        hint: { english: "It's a clever orange animal!", spanish: "¡Es un animal naranja inteligente!" }
      },
      {
        question: { english: "Complete the word: F _ X", spanish: "Completa la palabra: Z _ R RO" },
        options: { english: ["🅾️ O", "🅰️ A", "🅸️ I", "🆄 U"], spanish: ["🅾️ O", "🅰️ A", "🅸️ I", "🆄 U"] },
        correct: 0,
        value: 5,
        visual: "F _ X",
        hint: { english: "It makes the word FOX!", spanish: "¡Forma la palabra ZORRO!" }
      }
    ]
  };

  const getCellType = (x: number, y: number) => {
    return LABYRINTH[y][x];
  };

  const getCellEmoji = (cellType: number) => {
    switch (cellType) {
      case 0: return '🏔️'; // Mountain
      case 1: return '  '; // Path
      case 2: return '🚶'; // Start
      case 3: return '🏆'; // Finish
      case 4: return '❓'; // Question
      case 5: return '💎'; // Bonus
      case 6: return '🚧'; // Obstacle
      default: return '  ';
    }
  };

  const movePlayer = (direction: 'up' | 'down' | 'left' | 'right') => {
    const newPos = { ...player.position };
    
    switch (direction) {
      case 'up': newPos.y--; break;
      case 'down': newPos.y++; break;
      case 'left': newPos.x--; break;
      case 'right': newPos.x++; break;
    }

    // Check if move is valid (not a mountain)
    if (getCellType(newPos.x, newPos.y) !== 0) {
      const updatedPlayer = {
        ...player,
        position: newPos,
        moves: player.moves + 1
      };
      setPlayer(updatedPlayer);

      // Handle cell effects
      setTimeout(() => handleCellEffect(newPos.x, newPos.y, updatedPlayer), 300);
    } else {
      setGameMessage(getText("🏔️ Can't climb mountains!", "🏔️ ¡No se puede escalar montañas!"));
    }
  };

  const handleCellEffect = (x: number, y: number, currentPlayer: any) => {
    const cellType = getCellType(x, y);
    
    switch (cellType) {
      case 3: // Finish
        setGameState('finished');
        break;
        
      case 4: // Question
        askRandomQuestion();
        break;
        
      case 5: // Bonus
        const bonusAmount = 8;
        const bonusPlayer = {
          ...currentPlayer,
          coins: currentPlayer.coins + bonusAmount,
          knowledge: currentPlayer.knowledge + 10
        };
        setPlayer(bonusPlayer);
        setLastCoinChange(bonusAmount);
        setGameMessage(getText(
          `💎 Treasure found! +${bonusAmount} coins!`,
          `💎 ¡Tesoro encontrado! +${bonusAmount} monedas!`
        ));
        break;
        
      case 6: // Obstacle
        const penalty = 4;
        const obstaclePlayer = {
          ...currentPlayer,
          coins: Math.max(0, currentPlayer.coins - penalty)
        };
        setPlayer(obstaclePlayer);
        setLastCoinChange(-penalty);
        setGameMessage(getText(
          `🚧 Forest obstacle! -${penalty} coins.`,
          `🚧 ¡Obstáculo del bosque! -${penalty} monedas.`
        ));
        break;
        
      default:
        setGameMessage(getText(`Exploring the forest...`, `Explorando el bosque...`));
        break;
    }
  };

  const askRandomQuestion = () => {
    const subjects = ['math', 'science', 'reading'];
    const randomSubject = subjects[Math.floor(Math.random() * subjects.length)];
    const availableQuestions = questions[randomSubject as keyof typeof questions];
    
    if (availableQuestions && availableQuestions.length > 0) {
      const randomQuestion = availableQuestions[Math.floor(Math.random() * availableQuestions.length)];
      setCurrentQuestion(randomQuestion);
      setShowQuestion(true);
    }
  };

  const handleAnswer = (selectedIndex: number) => {
    if (!currentQuestion) return;

    const isCorrect = selectedIndex === currentQuestion.correct;
    const updatedPlayer = { ...player };

    if (isCorrect) {
      updatedPlayer.coins += currentQuestion.value;
      updatedPlayer.knowledge += currentQuestion.value;
      setLastCoinChange(currentQuestion.value);
      setGameMessage(getText(
        `✅ Correct! +${currentQuestion.value} coins and knowledge!`,
        `✅ ¡Correcto! +${currentQuestion.value} monedas y conocimiento!`
      ));
    } else {
      // PENALTY for wrong answers - deduct coins
      const penalty = 3;
      updatedPlayer.coins = Math.max(0, updatedPlayer.coins - penalty);
      updatedPlayer.knowledge += 1; // Small learning bonus even for wrong answers
      setLastCoinChange(-penalty);
      setGameMessage(getText(
        `❌ Incorrect! -${penalty} coins. Learn and try again!`,
        `❌ ¡Incorrecto! -${penalty} monedas. ¡Aprende e intenta de nuevo!`
      ));
    }

    setPlayer(updatedPlayer);
    setShowQuestion(false);
    setCurrentQuestion(null);
  };

  const skipQuestion = () => {
    // Small penalty for skipping
    const penalty = 2;
    const updatedPlayer = {
      ...player,
      coins: Math.max(0, player.coins - penalty)
    };
    setPlayer(updatedPlayer);
    setLastCoinChange(-penalty);
    setGameMessage(getText(
      "⏭️ Skipped question! -2 coins.",
      "⏭️ ¡Pregunta saltada! -2 monedas."
    ));
    setShowQuestion(false);
    setCurrentQuestion(null);
  };

  const startGame = () => {
    setPlayer({
      position: { x: 1, y: 1 },
      knowledge: 0,
      coins: 5, // Start with 5 coins
      moves: 0
    });
    setLastCoinChange(0);
    setGameState('playing');
    setGameMessage(getText(
      "🌲 Forest Adventure! Find the treasure trophy! Use arrow keys.",
      "🌲 ¡Aventura en el Bosque! Encuentra el trofeo del tesoro. Usa las flechas."
    ));
  };

  const resetGame = () => {
    setGameState('setup');
  };

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'english' ? 'spanish' : 'english');
  };

  const getText = (english: string, spanish: string) => {
    return language === 'english' ? english : spanish;
  };

  // Handle keyboard controls
  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      if (gameState !== 'playing' || showQuestion) return;
      
      switch (event.key) {
        case 'ArrowUp': movePlayer('up'); break;
        case 'ArrowDown': movePlayer('down'); break;
        case 'ArrowLeft': movePlayer('left'); break;
        case 'ArrowRight': movePlayer('right'); break;
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [gameState, showQuestion, player.position]);

  if (gameState === 'setup') {
    return (
      <div className="honor-rollers-game setup">
        <div className="game-header">
          <div className="title-section">
            <h1>🌲 {getText('FOREST ADVENTURE', 'AVENTURA DEL BOSQUE')}</h1>
            <p className="subtitle">{getText('Navigate the Mountain Maze!', '¡Navega el Laberinto de Montañas!')}</p>
          </div>
          <div className="game-controls-top">
            <button className="language-button" onClick={toggleLanguage}>
              <Globe size={20} />
              {language === 'english' ? 'ES' : 'EN'}
            </button>
          </div>
        </div>

        <div className="setup-content">
          <div className="labyrinth-preview">
            <div className="maze-grid-preview">
              {LABYRINTH.map((row, y) => (
                <div key={y} className="maze-row">
                  {row.map((cell, x) => (
                    <div key={`${x}-${y}`} className={`maze-cell cell-${cell}`}>
                      {getCellEmoji(cell)}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <div className="setup-info">
            <div className="feature-cards">
              <div className="feature-card">
                <Compass size={32} />
                <h4>{getText('Mountain Maze', 'Laberinto de Montañas')}</h4>
                <p>{getText('Navigate around mountains to find treasure', 'Navega alrededor de montañas para encontrar tesoro')}</p>
              </div>
              <div className="feature-card">
                <Book size={32} />
                <h4>{getText('Forest Questions', 'Preguntas del Bosque')}</h4>
                <p>{getText('Answer nature-themed questions', 'Responde preguntas sobre la naturaleza')}</p>
              </div>
              <div className="feature-card">
                <Coins size={32} />
                <h4>{getText('Coin Math', 'Matemáticas de Monedas')}</h4>
                <p>{getText('Watch your coins grow with each answer', 'Observa tus monedas crecer con cada respuesta')}</p>
              </div>
            </div>

            <div className="maze-legend">
              <h4>🗺️ {getText('Forest Legend:', 'Leyenda del Bosque:')}</h4>
              <div className="legend-grid">
                <div className="legend-item">
                  <span className="legend-emoji">🚶</span>
                  <span>{getText('Start', 'Inicio')}</span>
                </div>
                <div className="legend-item">
                  <span className="legend-emoji">🏆</span>
                  <span>{getText('Treasure', 'Tesoro')}</span>
                </div>
                <div className="legend-item">
                  <span className="legend-emoji">❓</span>
                  <span>{getText('Question', 'Pregunta')}</span>
                </div>
                <div className="legend-item">
                  <span className="legend-emoji">💎</span>
                  <span>{getText('Bonus', 'Bonus')}</span>
                </div>
                <div className="legend-item">
                  <span className="legend-emoji">🚧</span>
                  <span>{getText('Obstacle', 'Obstáculo')}</span>
                </div>
                <div className="legend-item">
                  <span className="legend-emoji">🏔️</span>
                  <span>{getText('Mountain', 'Montaña')}</span>
                </div>
              </div>
            </div>

            <div className="game-rules">
              <h4>📋 {getText('Forest Rules:', 'Reglas del Bosque:')}</h4>
              <ul>
                <li>🎯 {getText('Start with 5 coins', 'Comienza con 5 monedas')}</li>
                <li>✅ {getText('Correct answer: +5 coins', 'Respuesta correcta: +5 monedas')}</li>
                <li>❌ {getText('Wrong answer: -3 coins', 'Respuesta incorrecta: -3 monedas')}</li>
                <li>⏭️ {getText('Skip question: -2 coins', 'Saltar pregunta: -2 monedas')}</li>
                <li>💎 {getText('Treasure bonus: +8 coins', 'Tesoro bonus: +8 monedas')}</li>
                <li>🚧 {getText('Forest obstacle: -4 coins', 'Obstáculo del bosque: -4 monedas')}</li>
              </ul>
            </div>

            <button className="start-game-button" onClick={startGame}>
              <Map size={20} />
              {getText('Begin Forest Adventure', 'Comenzar Aventura del Bosque')}
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (gameState === 'finished') {
    return (
      <div className="honor-rollers-game finished">
        <div className="victory-screen">
          <div className="victory-header">
            <Trophy size={64} className="trophy-icon" />
            <h1>🏆 {getText('FOREST EXPLORER!', '¡EXPLORADOR DEL BOSQUE!')} 🏆</h1>
          </div>
          
          <div className="winner-card">
            <div className="winner-stats">
              <div className="stat-item">
                <Coins size={24} />
                <span>{player.coins} {getText('Coins', 'Monedas')}</span>
              </div>
              <div className="stat-item">
                <Book size={24} />
                <span>{player.knowledge} {getText('Knowledge', 'Conocimiento')}</span>
              </div>
              <div className="stat-item">
                <Zap size={24} />
                <span>{player.moves} {getText('Moves', 'Movimientos')}</span>
              </div>
            </div>
            
            <p className="victory-message">
              {getText(
                "You mastered the mountain maze and found the forest treasure!",
                "¡Dominaste el laberinto de montañas y encontraste el tesoro del bosque!"
              )}
            </p>
          </div>

          <button className="play-again-button" onClick={resetGame}>
            {getText('Explore Again', 'Explorar Otra Vez')}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="honor-rollers-game playing">
      <div className="game-header">
        <div className="title-section">
          <h1>🌲 {getText('FOREST ADVENTURE', 'AVENTURA DEL BOSQUE')}</h1>
          <p className="subtitle">{getText('Find the treasure trophy!', '¡Encuentra el trofeo del tesoro!')}</p>
          {gameMessage && <div className="game-message">{gameMessage}</div>}
        </div>
        
        <div className="game-controls-top">
          <button className="language-button" onClick={toggleLanguage}>
            <Globe size={20} />
            {language === 'english' ? 'ES' : 'EN'}
          </button>
        </div>

        <div className="player-stats">
          <div className="stat">
            <Coins size={16} />
            <span>
              {player.coins} {getText('coins', 'monedas')}
              {lastCoinChange !== 0 && (
                <span className={`coin-change ${lastCoinChange > 0 ? 'positive' : 'negative'}`}>
                  {lastCoinChange > 0 ? '+' : ''}{lastCoinChange}
                </span>
              )}
            </span>
          </div>
          <div className="stat">
            <Book size={16} />
            <span>{player.knowledge} {getText('knowledge', 'conocimiento')}</span>
          </div>
          <div className="stat">
            <Zap size={16} />
            <span>{player.moves} {getText('moves', 'movimientos')}</span>
          </div>
        </div>
      </div>

      <div className="labyrinth-game-board">
        <div className="maze-container">
          <div className="maze-grid">
            {LABYRINTH.map((row, y) => (
              <div key={y} className="maze-row">
                {row.map((cell, x) => (
                  <div 
                    key={`${x}-${y}`} 
                    className={`maze-cell cell-${cell} ${
                      player.position.x === x && player.position.y === y ? 'player-here' : ''
                    }`}
                  >
                    {player.position.x === x && player.position.y === y ? '🚶' : getCellEmoji(cell)}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="game-controls">
          <div className="control-buttons">
            <button className="control-button" onClick={() => movePlayer('up')}>⬆️</button>
            <div className="horizontal-controls">
              <button className="control-button" onClick={() => movePlayer('left')}>⬅️</button>
              <button className="control-button" onClick={() => movePlayer('down')}>⬇️</button>
              <button className="control-button" onClick={() => movePlayer('right')}>➡️</button>
            </div>
          </div>
          
          <div className="controls-hint">
            <p>🎮 {getText('Use arrow keys or buttons to move', 'Usa las flechas o botones para moverte')}</p>
          </div>
        </div>
      </div>

      {/* In-Game Question Card */}
      {showQuestion && currentQuestion && (
        <div className="question-card-overlay">
          <div className="question-card">
            <div className="question-card-header">
              <h3>🌿 {getText('FOREST CHALLENGE', 'DESAFÍO DEL BOSQUE')}</h3>
              <button className="close-button" onClick={skipQuestion}>
                <X size={20} />
              </button>
            </div>
            
            <div className="question-card-content">
              <div className="question-visual">
                {currentQuestion.visual}
              </div>
              
              <div className="question-text">
                <h4>{language === 'english' ? currentQuestion.question.english : currentQuestion.question.spanish}</h4>
              </div>

              <div className="coin-math">
                <p>
                  {getText('Coin Math:', 'Matemáticas de Monedas:')} 
                  <span className="math-equation">
                    {player.coins - lastCoinChange} {lastCoinChange > 0 ? '+' : ''}{lastCoinChange} = {player.coins}
                  </span>
                </p>
              </div>

              <div className="question-hint">
                <p>💡 {language === 'english' ? currentQuestion.hint.english : currentQuestion.hint.spanish}</p>
              </div>

              <div className="answer-options-grid">
                {currentQuestion.options[language].map((option: string, index: number) => (
                  <button
                    key={index}
                    className="answer-option-card"
                    onClick={() => handleAnswer(index)}
                  >
                    <span className="option-number">{index + 1}</span>
                    <span className="option-text">{option}</span>
                  </button>
                ))}
              </div>

              <div className="question-penalty-warning">
                <p>⚠️ {getText('Wrong answers cost 3 coins!', '¡Respuestas incorrectas cuestan 3 monedas!')}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="game-actions">
        <button className="reset-button" onClick={resetGame}>
          {getText('Leave Forest', 'Salir del Bosque')}
        </button>
      </div>
    </div>
  );
};

export default HonorRollers;
