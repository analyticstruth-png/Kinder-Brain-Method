//KindergartenAdventureWorld.tsx
import React, { useCallback, useEffect, useMemo, useState } from "react";
import "./KindergartenAdventureWorld.css";

type Language = "en" | "es";

interface GameProps {
  academicLevel?: string;
  onHomeClick?: () => void;
  onGameComplete?: (score: number, gems: number) => void;
}

type QuestionType = "counting" | "colors" | "shapes" | "patterns" | "sounds" | "size" | "matching" | "weather" | "animals" | "food" | "phonics" | "sight-words" | "fill-blank";

interface GameTile {
  id: number;
  type: "path" | "start" | "gem" | "challenge" | "finish" | "special";
  theme?: QuestionType;
  position: { x: number; y: number };
  special?: "bridge" | "river" | "forest" | "mountain" | "rainbow";
}

interface VisualQuestion {
  id: string;
  type: QuestionType;
  prompt: { en: string; es: string };
  images: string[];
  correctAnswer: number;
  hint?: { en: string; es: string };
}

const KindergartenAdventureWorld: React.FC<GameProps> = ({
  academicLevel = "K",
  onHomeClick,
  onGameComplete,
}) => {
  const [lang, setLang] = useState<Language>("en");
  const [currentTile, setCurrentTile] = useState<number>(0);
  const [score, setScore] = useState<number>(0);
  const [gems, setGems] = useState<number>(0);
  const [lives, setLives] = useState<number>(3);
  const [showQuestion, setShowQuestion] = useState<boolean>(false);
  const [currentQuestion, setCurrentQuestion] = useState<VisualQuestion | null>(null);
  const [dialogue, setDialogue] = useState<string>("");
  const [celebrations, setCelebrations] = useState<string[]>([]);
  const [playerAnimation, setPlayerAnimation] = useState<string>("");
  const [specialEffect, setSpecialEffect] = useState<string>("");

  // Interactive game board with themed sections and special tiles
  const gameTiles = useMemo<GameTile[]>(() => [
    // 🏰 CASTLE ENTRANCE - Start of Adventure
    { id: 0, type: "start", position: { x: 0, y: 0 } },
    
    // 🌈 RAINBOW BRIDGE - Counting Section
    { id: 1, type: "special", special: "rainbow", position: { x: 1, y: 0 } },
    { id: 2, type: "path", theme: "counting", position: { x: 2, y: 0 } },
    { id: 3, type: "gem", position: { x: 3, y: 0 } },
    { id: 4, type: "challenge", theme: "counting", position: { x: 4, y: 0 } },
    { id: 5, type: "path", position: { x: 5, y: 0 } },
    
    // 🌊 RIVER CROSSING - Colors Section
    { id: 6, type: "special", special: "river", position: { x: 5, y: 1 } },
    { id: 7, type: "challenge", theme: "colors", position: { x: 5, y: 2 } },
    { id: 8, type: "gem", position: { x: 4, y: 2 } },
    { id: 9, type: "path", theme: "colors", position: { x: 3, y: 2 } },
    { id: 10, type: "challenge", theme: "colors", position: { x: 2, y: 2 } },
    
    // 🏞️ FOREST PATH - Shapes & Patterns
    { id: 11, type: "special", special: "forest", position: { x: 1, y: 2 } },
    { id: 12, type: "path", theme: "shapes", position: { x: 1, y: 3 } },
    { id: 13, type: "challenge", theme: "shapes", position: { x: 1, y: 4 } },
    { id: 14, type: "gem", position: { x: 2, y: 4 } },
    { id: 15, type: "path", theme: "patterns", position: { x: 3, y: 4 } },
    { id: 16, type: "challenge", theme: "patterns", position: { x: 4, y: 4 } },
    
    // 🏔️ MOUNTAIN CLIMB - Sounds & Animals
    { id: 17, type: "special", special: "mountain", position: { x: 5, y: 4 } },
    { id: 18, type: "path", theme: "sounds", position: { x: 5, y: 5 } },
    { id: 19, type: "challenge", theme: "sounds", position: { x: 4, y: 5 } },
    { id: 20, type: "gem", position: { x: 3, y: 5 } },
    { id: 21, type: "path", theme: "animals", position: { x: 2, y: 5 } },
    { id: 22, type: "challenge", theme: "animals", position: { x: 1, y: 5 } },
    
    // 🎓 SCHOOL VILLAGE - Language & Phonics
    { id: 23, type: "special", special: "bridge", position: { x: 0, y: 5 } },
    { id: 24, type: "path", theme: "phonics", position: { x: 0, y: 4 } },
    { id: 25, type: "challenge", theme: "phonics", position: { x: 0, y: 3 } },
    { id: 26, type: "gem", position: { x: 0, y: 2 } },
    { id: 27, type: "path", theme: "sight-words", position: { x: 0, y: 1 } },
    { id: 28, type: "challenge", theme: "sight-words", position: { x: 1, y: 1 } },
    
    // 🍎 PICNIC GROVE - Food & Size
    { id: 29, type: "path", theme: "food", position: { x: 2, y: 1 } },
    { id: 30, type: "challenge", theme: "food", position: { x: 3, y: 1 } },
    { id: 31, type: "gem", position: { x: 4, y: 1 } },
    { id: 32, type: "path", theme: "size", position: { x: 5, y: 1 } },
    { id: 33, type: "challenge", theme: "size", position: { x: 5, y: 0 } },
    
    // 🌟 FINAL CHALLENGES - Mixed Review
    { id: 34, type: "challenge", theme: "fill-blank", position: { x: 4, y: 0 } },
    { id: 35, type: "gem", position: { x: 3, y: 0 } },
    { id: 36, type: "challenge", theme: "matching", position: { x: 2, y: 0 } },
    { id: 37, type: "path", position: { x: 1, y: 0 } },
    
    // 🏆 GRADUATION STAGE - Finish!
    { id: 38, type: "finish", position: { x: 0, y: 0 } },
  ], []);

  // Comprehensive questions including language/phonics
  const questions = useMemo<Record<QuestionType, VisualQuestion[]>>(() => ({
    counting: [
      {
        id: "count_1",
        type: "counting",
        prompt: { en: "How many butterflies?", es: "¿Cuántas mariposas?" },
        images: ["🦋", "🦋🦋", "🦋🦋🦋"],
        correctAnswer: 1,
        hint: { en: "Count: 1, 2!", es: "¡Cuenta: 1, 2!" }
      },
      {
        id: "count_2", 
        type: "counting",
        prompt: { en: "Which has 3 apples?", es: "¿Cuál tiene 3 manzanas?" },
        images: ["🍎🍎", "🍎🍎🍎", "🍎🍎🍎🍎"],
        correctAnswer: 1,
        hint: { en: "Three red apples!", es: "¡Tres manzanas rojas!" }
      }
    ],
    colors: [
      {
        id: "color_1",
        type: "colors", 
        prompt: { en: "Find the red ball", es: "Encuentra la pelota roja" },
        images: ["🔵", "🟢", "🔴"],
        correctAnswer: 2,
        hint: { en: "Red like a strawberry! 🍓", es: "¡Rojo como una fresa! 🍓" }
      }
    ],
    shapes: [
      {
        id: "shape_1",
        type: "shapes",
        prompt: { en: "Which is a circle?", es: "¿Cuál es un círculo?" },
        images: ["🔺", "🟦", "⭕"],
        correctAnswer: 2,
        hint: { en: "Round like a ball! ⚽", es: "¡Redondo como una pelota! ⚽" }
      }
    ],
    patterns: [
      {
        id: "pattern_1",
        type: "patterns",
        prompt: { en: "What comes next? 🔵🟡🔵", es: "¿Qué sigue? 🔵🟡🔵" },
        images: ["🟡", "🔵", "🟢"],
        correctAnswer: 0,
        hint: { en: "Blue, yellow, blue...", es: "Azul, amarillo, azul..." }
      }
    ],
    sounds: [
      {
        id: "sound_1",
        type: "sounds",
        prompt: { en: "Which animal says 'moo'?", es: "¿Qué animal dice 'mu'?" },
        images: ["🐶", "🐱", "🐮"],
        correctAnswer: 2,
        hint: { en: "Gives us milk! 🥛", es: "¡Nos da leche! 🥛" }
      }
    ],
    size: [
      {
        id: "size_1",
        type: "size",
        prompt: { en: "Which one is bigger?", es: "¿Cuál es más grande?" },
        images: ["🐭", "🐘", "🐦"],
        correctAnswer: 1,
        hint: { en: "The giant animal! 🐘", es: "¡El animal gigante! 🐘" }
      }
    ],
    matching: [
      {
        id: "match_1",
        type: "matching",
        prompt: { en: "Find the baby animal", es: "Encuentra el bebé animal" },
        images: ["🐶🐕", "🐱🐈", "🐣🐔"],
        correctAnswer: 2,
        hint: { en: "Which becomes a chicken? 🐣", es: "¿Cuál se convierte en gallina? 🐣" }
      }
    ],
    weather: [
      {
        id: "weather_1",
        type: "weather",
        prompt: { en: "What do we use when it rains?", es: "¿Qué usamos cuando llueve?" },
        images: ["☀️", "🌂", "🎈"],
        correctAnswer: 1,
        hint: { en: "Keeps you dry! ☔", es: "¡Te mantiene seco! ☔" }
      }
    ],
    animals: [
      {
        id: "animal_1",
        type: "animals",
        prompt: { en: "Which lives in the ocean?", es: "¿Cuál vive en el océano?" },
        images: ["🐘", "🦁", "🐠"],
        correctAnswer: 2,
        hint: { en: "Swims in water! 🌊", es: "¡Nada en el agua! 🌊" }
      }
    ],
    food: [
      {
        id: "food_1",
        type: "food",
        prompt: { en: "Which is a fruit?", es: "¿Cuál es una fruta?" },
        images: ["🥦", "🍎", "🍞"],
        correctAnswer: 1,
        hint: { en: "Sweet and grows on trees! 🌳", es: "¡Dulce y crece en árboles! 🌳" }
      }
    ],
    phonics: [
      {
        id: "phonics_1",
        type: "phonics",
        prompt: { en: "Which starts with 'B'?", es: "¿Cuál empieza con 'B'?" },
        images: ["🐱", "🐻", "🐸"],
        correctAnswer: 1,
        hint: { en: "B-b-bear! 🐻", es: "¡O-o-oso! 🐻" }
      },
      {
        id: "phonics_2",
        type: "phonics",
        prompt: { en: "Find the 'C' sound", es: "Encuentra el sonido 'C'" },
        images: ["🐶", "🐱", "🐄"],
        correctAnswer: 2,
        hint: { en: "C-c-cow! 🐄", es: "¡V-v-vaca! 🐄" }
      },
      {
        id: "phonics_3",
        type: "phonics",
        prompt: { en: "Which rhymes with 'cat'?", es: "¿Cuál rima con 'gato'?" },
        images: ["🦇", "🐶", "🎩"],
        correctAnswer: 1,
        hint: { en: "Bat, cat, hat! 🦇", es: "¡Pato, gato, pato! 🦆" }
      }
    ],
    "sight-words": [
      {
        id: "sight_1",
        type: "sight-words",
        prompt: { en: "Find the word 'the'", es: "Encuentra la palabra 'el'" },
        images: ["📘", "📗", "📙"],
        correctAnswer: 0,
        hint: { en: "Blue book has 'the'", es: "El libro azul tiene 'el'" }
      },
      {
        id: "sight_2",
        type: "sight-words",
        prompt: { en: "Which says 'and'?", es: "¿Cuál dice 'y'?" },
        images: ["🔴", "🟢", "🔵"],
        correctAnswer: 1,
        hint: { en: "Green means 'and'", es: "Verde significa 'y'" }
      }
    ],
    "fill-blank": [
      {
        id: "fill_1",
        type: "fill-blank",
        prompt: { en: "Complete: C _ T", es: "Completa: G _ TO" },
        images: ["🐶", "🐱", "🐭"],
        correctAnswer: 1,
        hint: { en: "Meow! 🐱", es: "¡Miau! 🐱" }
      },
      {
        id: "fill_2",
        type: "fill-blank",
        prompt: { en: "Complete: D _ G", es: "Completa: P _ RRO" },
        images: ["🐱", "🐶", "🐦"],
        correctAnswer: 1,
        hint: { en: "Woof woof! 🐶", es: "¡Guau guau! 🐶" }
      },
      {
        id: "fill_3",
        type: "fill-blank",
        prompt: { en: "Complete: S _ N", es: "Completa: S _ L" },
        images: ["🌙", "⭐", "☀️"],
        correctAnswer: 2,
        hint: { en: "Bright and warm! ☀️", es: "¡Brillante y caliente! ☀️" }
      }
    ]
  }), []);

  const showMessage = useCallback((message: string) => {
    setDialogue(message);
    setTimeout(() => setDialogue(""), 3000);
  }, []);

  const addCelebration = useCallback((emoji: string) => {
    setCelebrations(prev => [...prev, emoji]);
    setTimeout(() => setCelebrations(prev => prev.filter(e => e !== emoji)), 2000);
  }, []);

  const triggerSpecialEffect = useCallback((effect: string) => {
    setSpecialEffect(effect);
    setTimeout(() => setSpecialEffect(""), 2000);
  }, []);

  const triggerPlayerAnimation = useCallback((animation: string) => {
    setPlayerAnimation(animation);
    setTimeout(() => setPlayerAnimation(""), 1000);
  }, []);

  const moveForward = useCallback(() => {
    if (currentTile >= gameTiles.length - 1) {
      showMessage(lang === "en" ? "🎓 Congratulations! You graduated! 🎓" : "🎓 ¡Felicidades! ¡Te graduaste! 🎓");
      onGameComplete?.(score, gems);
      return;
    }

    const nextTile = currentTile + 1;
    setCurrentTile(nextTile);
    
    const tile = gameTiles[nextTile];
    
    // Handle special effects for different tile types
    if (tile.special) {
      switch (tile.special) {
        case "rainbow":
          triggerSpecialEffect("rainbow");
          showMessage(lang === "en" ? "🌈 Crossing the rainbow bridge!" : "🌈 ¡Cruzando el puente arcoíris!");
          break;
        case "river":
          triggerSpecialEffect("splash");
          showMessage(lang === "en" ? "🌊 Splash! Crossing the river!" : "🌊 ¡Splash! ¡Cruzando el río!");
          break;
        case "forest":
          triggerSpecialEffect("forest");
          showMessage(lang === "en" ? "🌳 Walking through the magic forest!" : "🌳 ¡Caminando por el bosque mágico!");
          break;
        case "mountain":
          triggerSpecialEffect("mountain");
          showMessage(lang === "en" ? "🏔️ Climbing the learning mountain!" : "🏔️ ¡Escalando la montaña del aprendizaje!");
          break;
        case "bridge":
          triggerSpecialEffect("bridge");
          showMessage(lang === "en" ? "🌉 Crossing to Reading Village!" : "🌉 ¡Cruzando al Pueblo de la Lectura!");
          break;
      }
    }

    // Handle different tile types
    switch (tile.type) {
      case "gem":
        setGems(g => g + 1);
        setScore(s => s + 10);
        addCelebration("💎");
        triggerPlayerAnimation("jump");
        showMessage(lang === "en" ? "✨ You found a gem! +10 points" : "✨ ¡Encontraste una gema! +10 puntos");
        break;
        
      case "challenge":
        if (tile.theme) {
          const themeQuestions = questions[tile.theme];
          const randomQuestion = themeQuestions[Math.floor(Math.random() * themeQuestions.length)];
          setCurrentQuestion(randomQuestion);
          setShowQuestion(true);
          triggerPlayerAnimation("think");
        }
        break;
        
      case "finish":
        setScore(s => s + 100);
        addCelebration("🎓");
        triggerSpecialEffect("graduation");
        showMessage(lang === "en" ? "🌟 Amazing! Kindergarten completed!" : "🌟 ¡Increíble! ¡Kindergarten completado!");
        break;
        
      default:
        setScore(s => s + 5);
        triggerPlayerAnimation("walk");
    }
  }, [currentTile, gameTiles, lang, score, gems, questions, showMessage, addCelebration, triggerSpecialEffect, triggerPlayerAnimation, onGameComplete]);

  const handleAnswer = useCallback((answerIndex: number) => {
    if (!currentQuestion) return;
    
    setShowQuestion(false);
    
    if (answerIndex === currentQuestion.correctAnswer) {
      setScore(s => s + 25);
      addCelebration("✅");
      triggerPlayerAnimation("celebrate");
      showMessage(lang === "en" ? "🎉 Correct! You're learning fast!" : "🎉 ¡Correcto! ¡Aprendes rápido!");
    } else {
      setLives(l => l - 1);
      addCelebration("💔");
      triggerPlayerAnimation("sad");
      showMessage(currentQuestion.hint ? currentQuestion.hint[lang] : 
                 lang === "en" ? "Good try! Let's learn together!" : "¡Buen intento! ¡Aprendamos juntos!");
      
      if (lives <= 1) {
        setTimeout(() => {
          showMessage(lang === "en" ? "Let's try again! You can do it!" : "¡Intentemos otra vez! ¡Tú puedes!");
          setCurrentTile(0);
          setLives(3);
          setScore(0);
          setGems(0);
        }, 2000);
      }
    }
    
    setCurrentQuestion(null);
  }, [currentQuestion, lang, lives, showMessage, addCelebration, triggerPlayerAnimation]);

  // Keyboard controls
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (showQuestion) return;
      if (e.key === " " || e.key === "Enter" || e.key === "ArrowRight") {
        moveForward();
      }
    };
    
    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, [moveForward, showQuestion]);

  const getTileContent = (tile: GameTile) => {
    if (tile.id === currentTile) {
      return <div className={`player ${playerAnimation}`}>🧒</div>;
    }
    
    switch (tile.type) {
      case "start":
        return <div className="tile-start">🏰</div>;
      case "gem":
        return <div className="tile-gem">💎</div>;
      case "challenge":
        return <div className="tile-challenge">❓</div>;
      case "finish":
        return <div className="tile-finish">🎓</div>;
      case "special":
        switch (tile.special) {
          case "rainbow":
            return <div className="tile-rainbow">🌈</div>;
          case "river":
            return <div className="tile-river">🌊</div>;
          case "forest":
            return <div className="tile-forest">🌳</div>;
          case "mountain":
            return <div className="tile-mountain">🏔️</div>;
          case "bridge":
            return <div className="tile-bridge">🌉</div>;
          default:
            return <div className="tile-path">⭐</div>;
        }
      default:
        if (tile.id < currentTile) {
          return <div className="tile-visited">✓</div>;
        }
        return <div className="tile-path">•</div>;
    }
  };

  const getTileClass = (tile: GameTile) => {
    const classes = ["game-tile", `tile-${tile.type}`];
    
    if (tile.id === currentTile) classes.push("tile-current");
    if (tile.id < currentTile) classes.push("tile-completed");
    if (tile.theme) classes.push(`theme-${tile.theme}`);
    if (tile.special) classes.push(`special-${tile.special}`);
    
    return classes.join(" ");
  };

  return (
    <div className="kindergarten-board-game">
      {/* Special Effects */}
      {specialEffect && (
        <div className={`special-effect ${specialEffect}`}>
          {specialEffect === "rainbow" && "🌈"}
          {specialEffect === "splash" && "💦"}
          {specialEffect === "forest" && "🍃"}
          {specialEffect === "mountain" && "⛰️"}
          {specialEffect === "bridge" && "🌟"}
          {specialEffect === "graduation" && "🎉"}
        </div>
      )}

      {/* Header */}
      <header className="game-header">
        <button className="home-btn" onClick={onHomeClick}>
          🏠 {lang === "en" ? "Home" : "Inicio"}
        </button>
        
        <div className="game-title">
          <h1>🎮 {lang === "en" ? "Kindergarten Quest" : "Aventura de Kindergarten"}</h1>
          <p>{lang === "en" ? "An Interactive Learning Adventure!" : "¡Una Aventura Interactiva de Aprendizaje!"}</p>
        </div>
        
        <div className="game-stats">
          <div className="stat">❤️ {lives}</div>
          <div className="stat">💎 {gems}</div>
          <div className="stat">⭐ {score}</div>
          <button 
            className="lang-btn" 
            onClick={() => setLang(l => l === "en" ? "es" : "en")}
          >
            {lang === "en" ? "EN" : "ES"}
          </button>
        </div>
      </header>

      {/* Game Board */}
      <div className="game-board-container">
        <div 
          className="game-board"
          style={{
            gridTemplateColumns: `repeat(6, 1fr)`,
            gridTemplateRows: `repeat(6, 1fr)`
          }}
        >
          {gameTiles.map(tile => (
            <div
              key={tile.id}
              className={getTileClass(tile)}
              style={{
                gridColumn: tile.position.x + 1,
                gridRow: tile.position.y + 1
              }}
            >
              {getTileContent(tile)}
            </div>
          ))}
        </div>
      </div>

      {/* Celebrations */}
      {celebrations.map((emoji, index) => (
        <div key={index} className="celebration" style={{ animationDelay: `${index * 200}ms` }}>
          {emoji}
        </div>
      ))}

      {/* Dialogue */}
      {dialogue && (
        <div className="dialogue-bubble">
          {dialogue}
        </div>
      )}

      {/* Controls */}
      <div className="game-controls">
        <button 
          className="move-btn"
          onClick={moveForward}
          disabled={showQuestion}
        >
          {currentTile === 0 
            ? (lang === "en" ? "🎮 Start Adventure!" : "🎮 ¡Comenzar Aventura!")
            : currentTile >= gameTiles.length - 1
            ? (lang === "en" ? "🎓 Graduate!" : "🎓 ¡Graduarse!")
            : (lang === "en" ? "➡️ Explore Forward" : "➡️ Explorar Adelante")
          }
        </button>
        
        <div className="progress">
          {lang === "en" ? "Adventure Progress:" : "Progreso de Aventura:"} {Math.round((currentTile + 1) / gameTiles.length * 100)}%
        </div>
      </div>

      {/* Question Popup */}
      {showQuestion && currentQuestion && (
        <div className="question-popup">
          <div className="popup-content">
            <div className="question-header">
              <span className="question-theme">{currentQuestion.type}</span>
              <h3>{currentQuestion.prompt[lang]}</h3>
            </div>
            
            <div className="answer-options">
              {currentQuestion.images.map((image, index) => (
                <button
                  key={index}
                  className="answer-option"
                  onClick={() => handleAnswer(index)}
                >
                  <span className="option-emoji">{image}</span>
                </button>
              ))}
            </div>
            
            {currentQuestion.hint && (
              <div className="question-hint">
                💡 {currentQuestion.hint[lang]}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Adventure Map Legend */}
      <div className="adventure-legend">
        <h4>{lang === "en" ? "Adventure Map:" : "Mapa de Aventura:"}</h4>
        <div className="legend-items">
          <div className="legend-item">
            <span className="legend-icon">🏰</span>
            <span>{lang === "en" ? "Castle Start" : "Castillo Inicio"}</span>
          </div>
          <div className="legend-item">
            <span className="legend-icon">🌈</span>
            <span>{lang === "en" ? "Rainbow Bridge" : "Puente Arcoíris"}</span>
          </div>
          <div className="legend-item">
            <span className="legend-icon">🌳</span>
            <span>{lang === "en" ? "Magic Forest" : "Bosque Mágico"}</span>
          </div>
          <div className="legend-item">
            <span className="legend-icon">🎓</span>
            <span>{lang === "en" ? "Graduation" : "Graduación"}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default KindergartenAdventureWorld;