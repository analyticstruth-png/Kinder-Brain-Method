export type Language = 'en' | 'es';

export interface GameStrings {
  [key: string]: {
    [key: string]: string;
  };
}

export const gameStrings: GameStrings = {
  en: {
    // UI
    play: "Start Adventure",
    selectWorld: "Choose Your World",
    selectGrade: "Select Grade Level",
    mathWorld: "Math Metropolis",
    scienceWorld: "Science Seas",
    score: "Score",
    lives: "Lives",
    back: "Back",
    home: "Home",
    grade: "Grade",
    
    // Game Messages
    correct: "🎉 Brilliant! Keep going!",
    incorrect: "Oops! Try again!",
    caught: "The guardian caught you! Answer to proceed!",
    collectGem: "✨ Knowledge Gem Collected!",
    gameOver: "Game Over! Try again?",
    levelComplete: "Level Complete! 🎊",
    
    // Jail/Penalty
    jailTitle: "Learning Detention!",
    jailDescription: "Answer this question to continue your journey",
    jailInstruction: "Prove you're ready to continue:",
    
    // Guardian Dialogues
    guardianGreeting: "Hello explorer! Let's see what you know!",
    guardianEncourage: "You can do this! Think carefully!",
    guardianSuccess: "Wonderful! You may proceed!",
    
    // Worlds
    worldMath: "Math Metropolis - Where numbers come alive!",
    worldScience: "Science Seas - Dive into discovery!",
    
    // Grade Levels
    kindergarten: "Kindergarten",
    firstGrade: "1st Grade", 
    secondGrade: "2nd Grade",
    thirdGrade: "3rd Grade",
    fourthGrade: "4th Grade",
    fifthGrade: "5th Grade"
  },
  es: {
    // UI
    play: "Comenzar Aventura",
    selectWorld: "Elige Tu Mundo",
    selectGrade: "Selecciona el Nivel de Grado",
    mathWorld: "Metrópolis Matemática",
    scienceWorld: "Mares de Ciencia",
    score: "Puntuación",
    lives: "Vidas",
    back: "Volver",
    home: "Inicio",
    grade: "Grado",
    
    // Game Messages
    correct: "🎉 ¡Brillante! ¡Continúa!",
    incorrect: "¡Ups! ¡Intenta otra vez!",
    caught: "¡El guardián te atrapó! Responde para proceder!",
    collectGem: "¡✨ Gema del Conocimiento Colectada!",
    gameOver: "¡Juego Terminado! ¿Intentar de nuevo?",
    levelComplete: "¡Nivel Completado! 🎊",
    
    // Jail/Penalty
    jailTitle: "¡Detención de Aprendizaje!",
    jailDescription: "Responde esta pregunta para continuar tu viaje",
    jailInstruction: "Demuestra que estás listo para continuar:",
    
    // Guardian Dialogues
    guardianGreeting: "¡Hola explorador! ¡Veamos qué sabes!",
    guardianEncourage: "¡Puedes hacerlo! ¡Piensa con cuidado!",
    guardianSuccess: "¡Maravilloso! ¡Puedes proceder!",
    
    // Worlds
    worldMath: "Metrópolis Matemática - ¡Donde los números cobran vida!",
    worldScience: "Mares de Ciencia - ¡Sumérgete en el descubrimiento!",
    
    // Grade Levels
    kindergarten: "Kindergarten",
    firstGrade: "1er Grado",
    secondGrade: "2do Grado", 
    thirdGrade: "3er Grado",
    fourthGrade: "4to Grado",
    fifthGrade: "5to Grado"
  }
};

export const getString = (key: string, language: Language = 'en'): string => {
  return gameStrings[language]?.[key] || gameStrings.en[key] || key;
};