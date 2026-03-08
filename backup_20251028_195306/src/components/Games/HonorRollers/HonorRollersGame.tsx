import React, { useCallback, useEffect, useMemo, useState } from "react";
import "./HonorRollersGame.css";

type Language = "en" | "es";

interface GameProps {
  academicLevel?: string;
  onHomeClick?: () => void;
  onGameComplete?: (score: number, money: number) => void;
}

type QuestionType = "counting" | "colors" | "shapes" | "patterns" | "sounds" | "size" | "matching" | "weather" | "animals" | "food" | "phonics" | "sight-words" | "fill-blank" | "sequencing" | "grouping" | "before-after" | "math" | "science" | "time" | "calendar";

interface GameTile {
  id: number;
  type: "path" | "start" | "money" | "challenge" | "finish" | "learning" | "review" | "store" | "bonus" | "bank";
  theme?: QuestionType;
  position: { x: number; y: number };
  special?: "bridge" | "river" | "forest" | "mountain" | "rainbow" | "clock" | "calendar" | "science-lab" | "toy-store" | "candy-shop" | "ice-cream-parlor";
  cost?: number;
  reward?: number;
}

interface VisualQuestion {
  id: string;
  type: QuestionType;
  prompt: { en: string; es: string };
  images: string[];
  correctAnswer: number;
  options?: string[];
  hint?: { en: string; es: string };
  reward: number;
}

interface StoreItem {
  id: string;
  name: { en: string; es: string };
  emoji: string;
  cost: number;
  type: "food" | "toy" | "special";
  description: { en: string; es: string };
}

const HonorRollersGame: React.FC<GameProps> = ({
  academicLevel = "K",
  onHomeClick,
  onGameComplete,
}) => {
  const [lang, setLang] = useState<Language>("en");
  const [currentTile, setCurrentTile] = useState<number>(0);
  const [score, setScore] = useState<number>(0);
  const [money, setMoney] = useState<number>(50);
  const [lives, setLives] = useState<number>(3);
  const [showQuestion, setShowQuestion] = useState<boolean>(false);
  const [showLesson, setShowLesson] = useState<boolean>(false);
  const [showStore, setShowStore] = useState<boolean>(false);
  const [showBank, setShowBank] = useState<boolean>(false);
  const [currentQuestion, setCurrentQuestion] = useState<VisualQuestion | null>(null);
  const [currentLesson, setCurrentLesson] = useState<any>(null);
  const [dialogue, setDialogue] = useState<string>("");
  const [celebrations, setCelebrations] = useState<string[]>([]);
  const [playerAnimation, setPlayerAnimation] = useState<string>("");
  const [specialEffect, setSpecialEffect] = useState<string>("");
  const [learnedConcepts, setLearnedConcepts] = useState<string[]>([]);
  const [inventory, setInventory] = useState<StoreItem[]>([]);
  const [savings, setSavings] = useState<number>(0);

  // Game board with Honor Rollers theme
  const gameTiles = useMemo<GameTile[]>(() => [
    // 🎓 START - School Entrance
    { id: 0, type: "start", position: { x: 0, y: 0 }, reward: 20 },
    
    // 📚 LEARNING ZONE 1: Counting
    { id: 1, type: "learning", theme: "counting", position: { x: 1, y: 0 }, reward: 10 },
    { id: 2, type: "challenge", theme: "counting", position: { x: 2, y: 0 }, reward: 25 },
    
    // 🍭 CANDY SHOP
    { id: 3, type: "store", special: "candy-shop", position: { x: 3, y: 0 }, cost: 15 },
    
    // 📚 LEARNING ZONE 2: Sequencing
    { id: 4, type: "learning", theme: "sequencing", position: { x: 4, y: 0 }, reward: 10 },
    { id: 5, type: "challenge", theme: "sequencing", position: { x: 5, y: 0 }, reward: 25 },
    
    // 💰 HONOR ROLL BONUS
    { id: 6, type: "bonus", position: { x: 5, y: 1 }, reward: 30 },
    
    // 📚 LEARNING ZONE 3: Colors & Grouping
    { id: 7, type: "learning", theme: "colors", position: { x: 5, y: 2 }, reward: 10 },
    { id: 8, type: "learning", theme: "grouping", position: { x: 4, y: 2 }, reward: 10 },
    { id: 9, type: "challenge", theme: "grouping", position: { x: 3, y: 2 }, reward: 25 },
    
    // 🍪 SNACK SHACK
    { id: 10, type: "store", special: "candy-shop", position: { x: 2, y: 2 }, cost: 20 },
    
    // 📚 LEARNING ZONE 4: Before & After
    { id: 11, type: "learning", theme: "before-after", position: { x: 1, y: 2 }, reward: 10 },
    { id: 12, type: "challenge", theme: "before-after", position: { x: 0, y: 2 }, reward: 25 },
    
    // 🏦 SCHOOL BANK
    { id: 13, type: "bank", position: { x: 0, y: 3 }, reward: 5 },
    
    // 📚 LEARNING ZONE 5: Phonics
    { id: 14, type: "learning", theme: "phonics", position: { x: 1, y: 3 }, reward: 10 },
    { id: 15, type: "learning", theme: "phonics", position: { x: 2, y: 3 }, reward: 10 },
    { id: 16, type: "challenge", theme: "phonics", position: { x: 3, y: 3 }, reward: 25 },
    
    // 💰 SMART STUDENT BONUS
    { id: 17, type: "bonus", position: { x: 4, y: 3 }, reward: 40 },
    
    // 🍦 ICE CREAM CART
    { id: 18, type: "store", special: "ice-cream-parlor", position: { x: 5, y: 3 }, cost: 25 },
    
    // 📚 LEARNING ZONE 6: Time & Calendar
    { id: 19, type: "learning", theme: "time", position: { x: 5, y: 4 }, reward: 10 },
    { id: 20, type: "learning", theme: "calendar", position: { x: 4, y: 4 }, reward: 10 },
    { id: 21, type: "challenge", theme: "time", position: { x: 3, y: 4 }, reward: 25 },
    
    // 📚 LEARNING ZONE 7: Science
    { id: 22, type: "learning", theme: "science", position: { x: 2, y: 4 }, reward: 10 },
    { id: 23, type: "challenge", theme: "science", position: { x: 1, y: 4 }, reward: 25 },
    
    // 🧸 TOY CHEST
    { id: 24, type: "store", special: "toy-store", position: { x: 0, y: 4 }, cost: 50 },
    
    // 📚 LEARNING ZONE 8: Math
    { id: 25, type: "learning", theme: "math", position: { x: 0, y: 5 }, reward: 10 },
    { id: 26, type: "challenge", theme: "math", position: { x: 1, y: 5 }, reward: 25 },
    
    // 💰 MATH WHIZ BONUS
    { id: 27, type: "bonus", position: { x: 2, y: 5 }, reward: 50 },
    
    // 📚 LEARNING ZONE 9: Reading
    { id: 28, type: "learning", theme: "sight-words", position: { x: 3, y: 5 }, reward: 10 },
    { id: 29, type: "learning", theme: "fill-blank", position: { x: 4, y: 5 }, reward: 10 },
    { id: 30, type: "challenge", theme: "fill-blank", position: { x: 5, y: 5 }, reward: 25 },
    
    // 🏦 SCHOOL BANK
    { id: 31, type: "bank", position: { x: 5, y: 6 }, reward: 10 },
    
    // 📚 FINAL REVIEW
    { id: 32, type: "review", position: { x: 4, y: 6 }, reward: 15 },
    
    // 🏆 FINAL CHALLENGES
    { id: 33, type: "challenge", theme: "sequencing", position: { x: 3, y: 6 }, reward: 50 },
    { id: 34, type: "challenge", theme: "math", position: { x: 2, y: 6 }, reward: 50 },
    { id: 35, type: "challenge", theme: "phonics", position: { x: 1, y: 6 }, reward: 50 },
    
    // 💎 VALEDICTORIAN BONUS
    { id: 36, type: "bonus", position: { x: 0, y: 6 }, reward: 100 },
    
    // 🎓 GRADUATION STAGE
    { id: 37, type: "finish", position: { x: 0, y: 7 }, reward: 200 },
  ], []);

  // Store items with school theme
  const storeItems = useMemo<StoreItem[]>(() => [
    // Food items
    { id: "lollipop", name: { en: "Lollipop", es: "Pirulí" }, emoji: "🍭", cost: 10, type: "food", description: { en: "Sweet fruit flavor!", es: "¡Sabor frutal dulce!" } },
    { id: "candy", name: { en: "Candy", es: "Caramelo" }, emoji: "🍬", cost: 5, type: "food", description: { en: "Yummy treat!", es: "¡Golosina deliciosa!" } },
    { id: "chocolate", name: { en: "Chocolate", es: "Chocolate" }, emoji: "🍫", cost: 15, type: "food", description: { en: "Rich and sweet!", es: "¡Rico y dulce!" } },
    { id: "cookie", name: { en: "Cookie", es: "Galleta" }, emoji: "🍪", cost: 20, type: "food", description: { en: "Chocolate chip delicious!", es: "¡Deliciosas chispas de chocolate!" } },
    { id: "icecream", name: { en: "Ice Cream", es: "Helado" }, emoji: "🍦", cost: 25, type: "food", description: { en: "Cold and creamy!", es: "¡Frío y cremoso!" } },
    { id: "cupcake", name: { en: "Cupcake", es: "Magdalena" }, emoji: "🧁", cost: 30, type: "food", description: { en: "With sprinkles!", es: "¡Con chispitas!" } },
    
    // Toy items
    { id: "teddy", name: { en: "Teddy Bear", es: "Osito de Peluche" }, emoji: "🧸", cost: 50, type: "toy", description: { en: "Soft and cuddly friend!", es: "¡Amigo suave y abrazable!" } },
    { id: "ball", name: { en: "Soccer Ball", es: "Pelota de Fútbol" }, emoji: "⚽", cost: 40, type: "toy", description: { en: "Bouncy and fun!", es: "¡Saltarina y divertida!" } },
    { id: "doll", name: { en: "Doll", es: "Muñeca" }, emoji: "👶", cost: 60, type: "toy", description: { en: "Your new baby doll!", es: "¡Tu nueva muñeca bebé!" } },
    { id: "car", name: { en: "Toy Car", es: "Carrito de Juguete" }, emoji: "🚗", cost: 45, type: "toy", description: { en: "Vroom vroom!", es: "¡Ruum ruum!" } },
    { id: "blocks", name: { en: "Building Blocks", es: "Bloques de Construir" }, emoji: "🧱", cost: 80, type: "toy", description: { en: "Build amazing things!", es: "¡Construye cosas increíbles!" } },
    { id: "robot", name: { en: "Robot Toy", es: "Juguete Robot" }, emoji: "🤖", cost: 100, type: "toy", description: { en: "Cool moving robot!", es: "¡Robot en movimiento genial!" } },
    
    // Special items
    { id: "bike", name: { en: "Bicycle", es: "Bicicleta" }, emoji: "🚲", cost: 200, type: "special", description: { en: "Ride around the park!", es: "¡Monta por el parque!" } },
    { id: "game", name: { en: "Video Game", es: "Videojuego" }, emoji: "🎮", cost: 150, type: "special", description: { en: "Fun learning games!", es: "¡Juegos educativos divertidos!" } },
    { id: "tablet", name: { en: "Learning Tablet", es: "Tableta de Aprendizaje" }, emoji: "📱", cost: 300, type: "special", description: { en: "Educational games device!", es: "¡Dispositivo con juegos educativos!" } },
  ], []);

  // Questions remain the same structure...
  const questions = useMemo<Record<QuestionType, VisualQuestion[]>>(() => ({
    counting: [
      {
        id: "count_1",
        type: "counting",
        prompt: { en: "How many butterflies?", es: "¿Cuántas mariposas?" },
        images: ["🦋", "🦋🦋", "🦋🦋🦋"],
        correctAnswer: 1,
        reward: 25,
        hint: { en: "Remember: count slowly 1, 2!", es: "Recuerda: cuenta despacio 1, 2!" }
      }
    ],
    // ... other question types
    sequencing: [
      {
        id: "seq_1",
        type: "sequencing",
        prompt: { en: "What comes next? 🌱 → 🌿 → ?", es: "¿Qué sigue? 🌱 → 🌿 → ?" },
        images: ["🌳", "🌻", "🍃"],
        correctAnswer: 0,
        reward: 25,
        hint: { en: "Seed → Sprout → Tree!", es: "¡Semilla → Brote → Árbol!" }
      }
    ],
    grouping: [
      {
        id: "group_1",
        type: "grouping",
        prompt: { en: "Which doesn't belong?", es: "¿Cuál no pertenece?" },
        images: ["🐶🐱🐰🍎", "🍎🍕🥦🚗", "🚗✈️🚲🐶"],
        correctAnswer: 0,
        reward: 25,
        hint: { en: "Find the one that's different!", es: "¡Encuentra el que es diferente!" }
      }
    ],
    "before-after": [
      {
        id: "before_1",
        type: "before-after",
        prompt: { en: "What comes BEFORE lunch?", es: "¿Qué viene ANTES del almuerzo?" },
        images: ["🍳 Breakfast", "🍪 Snack", "🍽️ Dinner"],
        correctAnswer: 0,
        reward: 25,
        hint: { en: "First breakfast, then lunch!", es: "¡Primero desayuno, luego almuerzo!" }
      }
    ],
    time: [
      {
        id: "time_1",
        type: "time",
        prompt: { en: "What time is it? 🕐", es: "¿Qué hora es? 🕐" },
        images: ["1:00", "2:00", "3:00"],
        correctAnswer: 0,
        reward: 25,
        hint: { en: "The small hand points to 1!", es: "¡La manecilla pequeña apunta al 1!" }
      }
    ],
    calendar: [
      {
        id: "cal_1",
        type: "calendar",
        prompt: { en: "How many days in a week?", es: "¿Cuántos días en una semana?" },
        images: ["5", "7", "10"],
        correctAnswer: 1,
        reward: 25,
        hint: { en: "Monday to Sunday!", es: "¡Lunes a Domingo!" }
      }
    ],
    science: [
      {
        id: "sci_1",
        type: "science",
        prompt: { en: "Which animal can fly?", es: "¿Qué animal puede volar?" },
        images: ["🐠", "🐦", "🐢"],
        correctAnswer: 1,
        reward: 25,
        hint: { en: "It has wings! 🕊️", es: "¡Tiene alas! 🕊️" }
      }
    ],
    math: [
      {
        id: "math_1",
        type: "math",
        prompt: { en: "2 + 2 = ?", es: "2 + 2 = ?" },
        images: ["4", "3", "5"],
        correctAnswer: 0,
        reward: 25,
        hint: { en: "Count: 1, 2, 3, 4!", es: "¡Cuenta: 1, 2, 3, 4!" }
      }
    ],
    colors: [
      {
        id: "color_1",
        type: "colors",
        prompt: { en: "Find red", es: "Encuentra rojo" },
        images: ["🔵", "🟢", "🔴"],
        correctAnswer: 2,
        reward: 25,
        hint: { en: "Like an apple! 🍎", es: "¡Como una manzana! 🍎" }
      }
    ],
    shapes: [
      {
        id: "shape_1",
        type: "shapes",
        prompt: { en: "Find circle", es: "Encuentra círculo" },
        images: ["🔺", "🟦", "⭕"],
        correctAnswer: 2,
        reward: 25,
        hint: { en: "Round like a ball! ⚽", es: "¡Redondo como pelota! ⚽" }
      }
    ],
    phonics: [
      {
        id: "phonics_1",
        type: "phonics",
        prompt: { en: "C says K in?", es: "C dice K en?" },
        images: ["CELULAR", "CAMA", "CIRUELA"],
        correctAnswer: 1,
        reward: 25,
        hint: { en: "C + A = K!", es: "¡C + A = K!" }
      }
    ],
    "sight-words": [
      {
        id: "sight_1",
        type: "sight-words",
        prompt: { en: "Find 'the'", es: "Encuentra 'el'" },
        images: ["THE", "AND", "IS"],
        correctAnswer: 0,
        reward: 25,
        hint: { en: "Blue book!", es: "¡Libro azul!" }
      }
    ],
    "fill-blank": [
      {
        id: "fill_1",
        type: "fill-blank",
        prompt: { en: "C _ T", es: "G _ TO" },
        images: ["DOG", "CAT", "RAT"],
        correctAnswer: 1,
        reward: 25,
        hint: { en: "Meow! 🐱", es: "¡Miau! 🐱" }
      }
    ],
    patterns: [{ id: "pattern_1", type: "patterns", prompt: { en: "What comes next?", es: "¿Qué sigue?" }, images: ["🔵🟡🔵🟡", "🔵", "🟡"], correctAnswer: 1, reward: 25, hint: { en: "Blue, yellow, blue...", es: "Azul, amarillo, azul..." } }],
    sounds: [{ id: "sound_1", type: "sounds", prompt: { en: "Which says moo?", es: "¿Qué dice mu?" }, images: ["🐶", "🐱", "🐮"], correctAnswer: 2, reward: 25, hint: { en: "Gives milk! 🥛", es: "¡Da leche! 🥛" } }],
    size: [{ id: "size_1", type: "size", prompt: { en: "Which is bigger?", es: "¿Cuál es más grande?" }, images: ["🐭", "🐘", "🐦"], correctAnswer: 1, reward: 25, hint: { en: "Giant animal! 🐘", es: "¡Animal gigante! 🐘" } }],
    matching: [{ id: "match_1", type: "matching", prompt: { en: "Find the baby", es: "Encuentra el bebé" }, images: ["🐶🐕", "🐱🐈", "🐣🐔"], correctAnswer: 2, reward: 25, hint: { en: "Becomes chicken! 🐣", es: "¡Se convierte en gallina! 🐣" } }],
    weather: [{ id: "weather_1", type: "weather", prompt: { en: "Rainy day need?", es: "¿Lluvia necesita?" }, images: ["☀️", "🌂", "🎈"], correctAnswer: 1, reward: 25, hint: { en: "Stay dry! ☔", es: "¡Mantente seco! ☔" } }],
    animals: [{ id: "animal_1", type: "animals", prompt: { en: "Ocean animal?", es: "¿Animal océano?" }, images: ["🐘", "🦁", "🐠"], correctAnswer: 2, reward: 25, hint: { en: "Swims! 🌊", es: "¡Nada! 🌊" } }],
    food: [{ id: "food_1", type: "food", prompt: { en: "Which is fruit?", es: "¿Cuál es fruta?" }, images: ["🥦", "🍎", "🍞"], correctAnswer: 1, reward: 25, hint: { en: "Sweet! 🌳", es: "¡Dulce! 🌳" } }]
  }), []);

  // Lessons data
  const lessons = useMemo(() => ({
    counting: {
      title: { en: "Counting Fun!", es: "¡Diversión Contando!" },
      content: { en: "Let's learn to count from 1 to 10! Point to each object as you count.", es: "¡Aprendamos a contar del 1 al 10! Señala cada objeto mientras cuentas." },
      examples: ["1 🦋", "2 🦋🦋", "3 🦋🦋🦋", "4 🦋🦋🦋🦋", "5 🦋🦋🦋🦋🦋"],
      rule: { en: "Count slowly: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10!", es: "¡Cuenta despacio: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10!" }
    },
    sequencing: {
      title: { en: "What Happens Next?", es: "¿Qué Pasa Después?" },
      content: { en: "Stories have order! First, then, next, last. Let's practice sequencing.", es: "¡Las historias tienen orden! Primero, luego, después, último. Practiquemos secuencias." },
      examples: ["🌱 → 🌿 → 🌳", "🥚 → 🐣 → 🐔", "🌞 → 🌇 → 🌙"],
      rule: { en: "Look for what comes before and after!", es: "¡Busca qué viene antes y después!" }
    },
    // ... other lessons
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

  const earnMoney = useCallback((amount: number, reason: string) => {
    setMoney(m => m + amount);
    setScore(s => s + amount);
    addCelebration("💰");
    showMessage(`💰 ${reason}: +$${amount}!`);
  }, [showMessage, addCelebration]);

  const spendMoney = useCallback((amount: number, item: string) => {
    if (money >= amount) {
      setMoney(m => m - amount);
      addCelebration("🛍️");
      showMessage(`🛍️ ${lang === "en" ? "Bought" : "Compraste"} ${item}! -$${amount}`);
      return true;
    } else {
      addCelebration("💔");
      showMessage(lang === "en" ? "Not enough money! Keep learning!" : "¡No hay suficiente dinero! ¡Sigue aprendiendo!");
      return false;
    }
  }, [money, lang, showMessage, addCelebration]);

  const moveForward = useCallback(() => {
    if (currentTile >= gameTiles.length - 1) {
      const graduationBonus = 200;
      earnMoney(graduationBonus, lang === "en" ? "Graduation Bonus" : "Bono de Graduación");
      showMessage(lang === "en" ? "🎓 Congratulations! You're an Honor Roller! 🎓" : "🎓 ¡Felicidades! ¡Eres un Honor Roller! 🎓");
      onGameComplete?.(score, money);
      return;
    }

    const nextTile = currentTile + 1;
    setCurrentTile(nextTile);
    
    const tile = gameTiles[nextTile];
    
    // Handle special effects
    if (tile.special) {
      switch (tile.special) {
        case "candy-shop":
          triggerSpecialEffect("candy");
          showMessage(lang === "en" ? "🍭 Candy Shop! Time for treats!" : "🍭 ¡Tienda de Dulces! ¡Hora de golosinas!");
          break;
        case "toy-store":
          triggerSpecialEffect("toys");
          showMessage(lang === "en" ? "🧸 Toy Chest! Save up for fun toys!" : "🧸 ¡Cofre de Juguetes! ¡Ahorra para juguetes divertidos!");
          break;
        case "ice-cream-parlor":
          triggerSpecialEffect("icecream");
          showMessage(lang === "en" ? "🍦 Ice Cream Cart! Cool treats!" : "🍦 ¡Carrito de Helados! ¡Golosinas frías!");
          break;
      }
    }

    // Handle different tile types
    switch (tile.type) {
      case "start":
        if (nextTile > 1) {
          earnMoney(tile.reward!, lang === "en" ? "School Start" : "Inicio de Escuela");
        }
        triggerPlayerAnimation("jump");
        break;
        
      case "money":
      case "bonus":
        earnMoney(tile.reward!, lang === "en" ? "Honor Roll Bonus" : "Bono de Honor");
        triggerPlayerAnimation("celebrate");
        break;
        
      case "bank":
        const interest = Math.floor(savings * 0.1);
        if (savings > 0) {
          earnMoney(interest, lang === "en" ? "Bank Interest" : "Interés del Banco");
        }
        earnMoney(tile.reward!, lang === "en" ? "School Bank" : "Banco Escolar");
        setShowBank(true);
        triggerPlayerAnimation("think");
        break;
        
      case "learning":
        if (tile.theme && !learnedConcepts.includes(tile.theme)) {
          setCurrentLesson(lessons[tile.theme as keyof typeof lessons]);
          setShowLesson(true);
          setLearnedConcepts(prev => [...prev, tile.theme!]);
          triggerPlayerAnimation("think");
        } else {
          earnMoney(tile.reward!, lang === "en" ? "Learning Review" : "Repaso de Aprendizaje");
          moveForward();
        }
        break;
        
      case "review":
        setCurrentLesson({
          title: { en: "Knowledge Review!", es: "¡Repaso de Conocimiento!" },
          content: { en: "Let's review everything we learned! You're doing amazing!", es: "¡Revisemos todo lo que aprendimos! ¡Lo estás haciendo increíble!" },
          examples: learnedConcepts,
          rule: { en: "Keep up the great work!", es: "¡Sigue con el buen trabajo!" }
        });
        setShowLesson(true);
        triggerPlayerAnimation("think");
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
        
      case "store":
        setShowStore(true);
        triggerPlayerAnimation("celebrate");
        break;
        
      case "finish":
        earnMoney(tile.reward!, lang === "en" ? "Game Complete" : "Juego Completado");
        addCelebration("🎓");
        triggerSpecialEffect("graduation");
        break;
        
      default:
        triggerPlayerAnimation("walk");
    }
  }, [currentTile, gameTiles, lang, score, money, questions, learnedConcepts, lessons, savings, showMessage, addCelebration, triggerSpecialEffect, triggerPlayerAnimation, onGameComplete, earnMoney]);

  const handleAnswer = useCallback((answerIndex: number) => {
    if (!currentQuestion) return;
    
    setShowQuestion(false);
    
    if (answerIndex === currentQuestion.correctAnswer) {
      earnMoney(currentQuestion.reward, lang === "en" ? "Correct Answer" : "Respuesta Correcta");
      addCelebration("✅");
      triggerPlayerAnimation("celebrate");
      showMessage(lang === "en" ? "🎉 Correct! You earned money!" : "🎉 ¡Correcto! ¡Ganaste dinero!");
    } else {
      setLives(l => l - 1);
      addCelebration("💔");
      triggerPlayerAnimation("sad");
      showMessage(currentQuestion.hint ? currentQuestion.hint[lang] : 
                 lang === "en" ? "Remember what we learned! Try again!" : "¡Recuerda lo que aprendimos! ¡Inténtalo otra vez!");
      
      if (lives <= 1) {
        setTimeout(() => {
          showMessage(lang === "en" ? "Let's review and try again!" : "¡Revisemos e intentemos otra vez!");
          setCurrentTile(0);
          setLives(3);
          setScore(0);
          setMoney(50);
          setSavings(0);
          setInventory([]);
          setLearnedConcepts([]);
        }, 2000);
      }
    }
    
    setCurrentQuestion(null);
  }, [currentQuestion, lang, lives, showMessage, addCelebration, triggerPlayerAnimation, earnMoney]);

  const handleLessonComplete = useCallback(() => {
    setShowLesson(false);
    const currentTileData = gameTiles[currentTile];
    if (currentTileData.reward) {
      earnMoney(currentTileData.reward, lang === "en" ? "Learning Complete" : "Aprendizaje Completado");
    }
    setCurrentLesson(null);
  }, [currentTile, gameTiles, lang, earnMoney]);

  const handleBuyItem = useCallback((item: StoreItem) => {
    if (spendMoney(item.cost, item.emoji)) {
      setInventory(prev => [...prev, item]);
    }
  }, [spendMoney]);

  const handleSaveMoney = useCallback((amount: number) => {
    if (money >= amount) {
      setMoney(m => m - amount);
      setSavings(s => s + amount);
      addCelebration("🏦");
      showMessage(`🏦 ${lang === "en" ? "Saved" : "Ahorraste"} $${amount}!`);
    } else {
      addCelebration("💔");
      showMessage(lang === "en" ? "Not enough money to save!" : "¡No hay suficiente dinero para ahorrar!");
    }
  }, [money, lang, showMessage, addCelebration]);

  const handleWithdrawMoney = useCallback((amount: number) => {
    if (savings >= amount) {
      setSavings(s => s - amount);
      setMoney(m => m + amount);
      addCelebration("💰");
      showMessage(`💰 ${lang === "en" ? "Withdrew" : "Retiraste"} $${amount}!`);
    } else {
      addCelebration("💔");
      showMessage(lang === "en" ? "Not enough savings!" : "¡No hay suficientes ahorros!");
    }
  }, [savings, lang, showMessage, addCelebration]);

  // Keyboard and touch controls
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (showQuestion || showLesson || showStore || showBank) return;
      if (e.key === " " || e.key === "Enter" || e.key === "ArrowRight") {
        moveForward();
      }
    };
    
    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, [moveForward, showQuestion, showLesson, showStore, showBank]);

  const getTileContent = (tile: GameTile) => {
    if (tile.id === currentTile) {
      return <div className={`player ${playerAnimation}`}>🎓</div>;
    }
    
    switch (tile.type) {
      case "start":
        return <div className="tile-start">🏫</div>;
      case "money":
      case "bonus":
        return <div className="tile-money">⭐</div>;
      case "challenge":
        return <div className="tile-challenge">❓</div>;
      case "learning":
        return <div className="tile-learning">📚</div>;
      case "review":
        return <div className="tile-review">🔍</div>;
      case "bank":
        return <div className="tile-bank">🏦</div>;
      case "store":
        switch (tile.special) {
          case "candy-shop":
            return <div className="tile-candy">🍭</div>;
          case "toy-store":
            return <div className="tile-toy">🧸</div>;
          case "ice-cream-parlor":
            return <div className="tile-icecream">🍦</div>;
          default:
            return <div className="tile-store">🛍️</div>;
        }
      case "finish":
        return <div className="tile-finish">🎉</div>;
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
    <div className="honor-rollers-game">
      {/* Special Effects */}
      {specialEffect && (
        <div className={`special-effect ${specialEffect}`}>
          {specialEffect === "candy" && "🍭"}
          {specialEffect === "toys" && "🧸"}
          {specialEffect === "icecream" && "🍦"}
          {specialEffect === "graduation" && "🎉"}
        </div>
      )}

      {/* Header with School Theme */}
      <header className="game-header">
        <button className="home-btn" onClick={onHomeClick}>
          🏠 {lang === "en" ? "Home" : "Inicio"}
        </button>
        
        <div className="game-title">
          <h1>🎓 Honor Rollers</h1>
          <p>{lang === "en" ? "Learn → Earn → Achieve!" : "¡Aprende → Gana → Logra!"}</p>
        </div>
        
        <div className="game-stats">
          <div className="stat">❤️ {lives}</div>
          <div className="stat money">💰 ${money}</div>
          <div className="stat bank">🏦 ${savings}</div>
          <div className="stat">📚 {learnedConcepts.length}</div>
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
            gridTemplateRows: `repeat(8, 1fr)`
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
          disabled={showQuestion || showLesson || showStore || showBank}
        >
          {currentTile === 0 
            ? (lang === "en" ? "🎮 Start Learning!" : "🎮 ¡Comienza a Aprender!")
            : currentTile >= gameTiles.length - 1
            ? (lang === "en" ? "🎓 Graduate!" : "🎓 ¡Graduarse!")
            : (lang === "en" ? "➡️ Continue Learning" : "➡️ Continuar Aprendiendo")
          }
        </button>
        
        <div className="progress">
          {lang === "en" ? "Learning Progress:" : "Progreso de Aprendizaje:"} {Math.round((currentTile + 1) / gameTiles.length * 100)}%
        </div>
      </div>

      {/* Inventory Display */}
      {inventory.length > 0 && (
        <div className="inventory-display">
          <h3>{lang === "en" ? "My Achievements:" : "Mis Logros:"}</h3>
          <div className="inventory-items">
            {inventory.map((item, index) => (
              <span key={index} className="inventory-item" title={item.name[lang]}>
                {item.emoji}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Lesson Popup */}
      {showLesson && currentLesson && (
        <div className="lesson-popup">
          <div className="popup-content">
            <div className="lesson-header">
              <span className="lesson-icon">📚</span>
              <h2>{currentLesson.title[lang]}</h2>
            </div>
            
            <div className="lesson-content">
              <p>{currentLesson.content[lang]}</p>
              
              <div className="lesson-examples">
                <h4>{lang === "en" ? "Examples:" : "Ejemplos:"}</h4>
                <div className="examples-grid">
                  {currentLesson.examples.map((example, index) => (
                    <div key={index} className="example-item">
                      {example}
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="lesson-rule">
                <div className="rule-bubble">
                  <span className="rule-icon">💡</span>
                  <strong>{currentLesson.rule[lang]}</strong>
                </div>
              </div>
            </div>
            
            <button 
              className="lesson-complete-btn"
              onClick={handleLessonComplete}
            >
              {lang === "en" ? "I Understand! 💰" : "¡Entiendo! 💰"}
            </button>
          </div>
        </div>
      )}

      {/* Question Popup */}
      {showQuestion && currentQuestion && (
        <div className="question-popup">
          <div className="popup-content">
            <div className="question-header">
              <span className="question-icon">🤔</span>
              <h3>{currentQuestion.prompt[lang]}</h3>
              <div className="question-reward">💰 ${currentQuestion.reward}</div>
            </div>
            
            <div className="question-images">
              {currentQuestion.images.map((image, index) => (
                <button
                  key={index}
                  className={`image-option ${currentQuestion.correctAnswer === index ? 'correct' : ''}`}
                  onClick={() => handleAnswer(index)}
                >
                  <div className="image-content">{image}</div>
                  <div className="option-number">{index + 1}</div>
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

      {/* Store Popup */}
      {showStore && (
        <div className="store-popup">
          <div className="popup-content">
            <div className="store-header">
              <span className="store-icon">🛍️</span>
              <h2>{lang === "en" ? "Honor Roll Store" : "Tienda Honor Roll"}</h2>
              <div className="money-display">💰 ${money}</div>
            </div>
            
            <div className="store-categories">
              <h3>{lang === "en" ? "Snacks & Treats" : "Meriendas y Golosinas"}</h3>
              <div className="store-items">
                {storeItems.filter(item => item.type === "food").map(item => (
                  <div key={item.id} className="store-item">
                    <div className="item-emoji">{item.emoji}</div>
                    <div className="item-info">
                      <div className="item-name">{item.name[lang]}</div>
                      <div className="item-description">{item.description[lang]}</div>
                    </div>
                    <div className="item-cost">${item.cost}</div>
                    <button 
                      className="buy-btn"
                      onClick={() => handleBuyItem(item)}
                    >
                      {lang === "en" ? "Buy" : "Comprar"}
                    </button>
                  </div>
                ))}
              </div>
              
              <h3>{lang === "en" ? "Fun Toys" : "Juguetes Divertidos"}</h3>
              <div className="store-items">
                {storeItems.filter(item => item.type === "toy").map(item => (
                  <div key={item.id} className="store-item">
                    <div className="item-emoji">{item.emoji}</div>
                    <div className="item-info">
                      <div className="item-name">{item.name[lang]}</div>
                      <div className="item-description">{item.description[lang]}</div>
                    </div>
                    <div className="item-cost">${item.cost}</div>
                    <button 
                      className="buy-btn"
                      onClick={() => handleBuyItem(item)}
                    >
                      {lang === "en" ? "Buy" : "Comprar"}
                    </button>
                  </div>
                ))}
              </div>
              
              <h3>{lang === "en" ? "Special Rewards" : "Recompensas Especiales"}</h3>
              <div className="store-items">
                {storeItems.filter(item => item.type === "special").map(item => (
                  <div key={item.id} className="store-item">
                    <div className="item-emoji">{item.emoji}</div>
                    <div className="item-info">
                      <div className="item-name">{item.name[lang]}</div>
                      <div className="item-description">{item.description[lang]}</div>
                    </div>
                    <div className="item-cost">${item.cost}</div>
                    <button 
                      className="buy-btn"
                      onClick={() => handleBuyItem(item)}
                    >
                      {lang === "en" ? "Buy" : "Comprar"}
                    </button>
                  </div>
                ))}
              </div>
            </div>
            
            <button 
              className="close-store-btn"
              onClick={() => setShowStore(false)}
            >
              {lang === "en" ? "Continue Learning" : "Continuar Aprendiendo"}
            </button>
          </div>
        </div>
      )}

      {/* Bank Popup */}
      {showBank && (
        <div className="bank-popup">
          <div className="popup-content">
            <div className="bank-header">
              <span className="bank-icon">🏦</span>
              <h2>{lang === "en" ? "School Bank" : "Banco Escolar"}</h2>
            </div>
            
            <div className="bank-info">
              <div className="bank-balance">
                <span>{lang === "en" ? "Wallet:" : "Cartera:"}</span>
                <span className="money-amount">💰 ${money}</span>
              </div>
              <div className="bank-balance">
                <span>{lang === "en" ? "Savings:" : "Ahorros:"}</span>
                <span className="savings-amount">🏦 ${savings}</span>
              </div>
            </div>
            
            <div className="bank-actions">
              <h3>{lang === "en" ? "Save Money" : "Ahorrar Dinero"}</h3>
              <div className="action-buttons">
                <button onClick={() => handleSaveMoney(10)}>Save $10</button>
                <button onClick={() => handleSaveMoney(20)}>Save $20</button>
                <button onClick={() => handleSaveMoney(50)}>Save $50</button>
              </div>
              
              <h3>{lang === "en" ? "Withdraw Money" : "Retirar Dinero"}</h3>
              <div className="action-buttons">
                <button onClick={() => handleWithdrawMoney(10)}>Withdraw $10</button>
                <button onClick={() => handleWithdrawMoney(20)}>Withdraw $20</button>
                <button onClick={() => handleWithdrawMoney(50)}>Withdraw $50</button>
              </div>
            </div>
            
            <div className="bank-tip">
              💡 {lang === "en" 
                ? "Save money for special rewards! Earn 10% interest each visit!"
                : "¡Ahorra dinero para recompensas especiales! ¡Gana 10% de interés en cada visita!"}
            </div>
            
            <button 
              className="close-bank-btn"
              onClick={() => setShowBank(false)}
            >
              {lang === "en" ? "Continue Learning" : "Continuar Aprendiendo"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default HonorRollersGame;