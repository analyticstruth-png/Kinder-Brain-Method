import { TriviaQuestion } from '../types/game';

export const enhancedQuestions: { math: TriviaQuestion[]; science: TriviaQuestion[] } = {
  math: [
    // Kindergarten Questions
    {
      id: "math_k_1",
      question: {
        en: "Count the apples: 🍎🍎🍎",
        es: "Cuenta las manzanas: 🍎🍎🍎"
      },
      options: {
        en: ["2", "3", "4", "5"],
        es: ["2", "3", "4", "5"]
      },
      correct: 1,
      difficulty: "easy",
      grade: "K",
      subject: "math",
      standard: "math_k_counting",
      hint: {
        en: "Point to each apple as you count!",
        es: "¡Señala cada manzana mientras cuentas!"
      }
    },
    {
      id: "math_k_2",
      question: {
        en: "If you have 2 cookies and get 1 more, how many do you have? 🍪🍪+🍪",
        es: "Si tienes 2 galletas y recibes 1 más, ¿cuántas tienes? 🍪🍪+🍪"
      },
      options: {
        en: ["2", "3", "4", "1"],
        es: ["2", "3", "4", "1"]
      },
      correct: 1,
      difficulty: "easy",
      grade: "K", 
      subject: "math",
      standard: "math_k_operations",
      hint: {
        en: "Count all the cookies together!",
        es: "¡Cuenta todas las galletas juntas!"
      }
    },
    // 1st Grade Questions
    {
      id: "math_1_1",
      question: {
        en: "Maria has 5 cookies. She eats 2. How many are left?",
        es: "María tiene 5 galletas. Se come 2. ¿Cuántas le quedan?"
      },
      options: {
        en: ["2", "3", "4", "5"],
        es: ["2", "3", "4", "5"]
      },
      correct: 1,
      difficulty: "medium",
      grade: "1",
      subject: "math",
      standard: "math_1_operations",
      hint: {
        en: "Use your fingers to subtract!",
        es: "¡Usa tus dedos para restar!"
      }
    },
    {
      id: "math_1_2",
      question: {
        en: "What number has 1 ten and 4 ones?",
        es: "¿Qué número tiene 1 decena y 4 unidades?"
      },
      options: {
        en: ["14", "41", "10", "4"],
        es: ["14", "41", "10", "4"]
      },
      correct: 0,
      difficulty: "medium",
      grade: "1",
      subject: "math", 
      standard: "math_1_placevalue",
      hint: {
        en: "1 ten = 10, plus 4 ones = 4",
        es: "1 decena = 10, más 4 unidades = 4"
      }
    }
  ],
  science: [
    // Kindergarten Questions
    {
      id: "science_k_1",
      question: {
        en: "Which of these do plants need to grow? 🌱",
        es: "¿Qué necesitan las plantas para crecer? 🌱"
      },
      options: {
        en: ["Sunlight ☀️", "Water 💧", "Soil 🌱", "All of the above"],
        es: ["Luz solar ☀️", "Agua 💧", "Tierra 🌱", "Todas las anteriores"]
      },
      correct: 3,
      difficulty: "easy",
      grade: "K",
      subject: "science",
      standard: "science_k_living",
      hint: {
        en: "Plants need many things to be healthy!",
        es: "¡Las plantas necesitan muchas cosas para estar saludables!"
      }
    },
    // 1st Grade Questions  
    {
      id: "science_1_1",
      question: {
        en: "How do some animals use their fur to survive in cold places?",
        es: "¿Cómo usan algunos animales su pelaje para sobrevivir en lugares fríos?"
      },
      options: {
        en: ["To find food", "To stay warm", "To swim better", "To see at night"],
        es: ["Para encontrar comida", "Para mantenerse calientes", "Para nadar mejor", "Para ver de noche"]
      },
      correct: 1,
      difficulty: "medium", 
      grade: "1",
      subject: "science",
      standard: "science_1_living",
      hint: {
        en: "Think about what keeps you warm!",
        es: "¡Piensa en qué te mantiene caliente!"
      }
    }
  ]
};

export const jailQuestions: TriviaQuestion[] = [
  {
    id: "jail_1",
    question: {
      en: "What comes after 5? 1, 2, 3, 4, 5, ___",
      es: "¿Qué viene después del 5? 1, 2, 3, 4, 5, ___"
    },
    options: {
      en: ["4", "5", "6", "7"],
      es: ["4", "5", "6", "7"]
    },
    correct: 2,
    difficulty: "easy",
    grade: "K",
    subject: "math",
    hint: {
      en: "Count forward from 5!",
      es: "¡Cuenta hacia adelante desde 5!"
    }
  },
  {
    id: "jail_2", 
    question: {
      en: "Which one is an animal?",
      es: "¿Cuál es un animal?"
    },
    options: {
      en: ["Rock 🪨", "Tree 🌳", "Dog 🐶", "Car 🚗"],
      es: ["Roca 🪨", "Árbol 🌳", "Perro 🐶", "Auto 🚗"]
    },
    correct: 2,
    difficulty: "easy",
    grade: "K", 
    subject: "science",
    hint: {
      en: "Which one can move and breathe?",
      es: "¿Cuál puede moverse y respirar?"
    }
  }
];

export const getQuestionById = (id: string): TriviaQuestion | undefined => {
  const allQuestions = [...enhancedQuestions.math, ...enhancedQuestions.science, ...jailQuestions];
  return allQuestions.find(q => q.id === id);
};

export const getQuestionsByGradeLevel = (grade: 'K' | '1' | '2' | '3' | '4' | '5', subject: 'math' | 'science'): TriviaQuestion[] => {
  return enhancedQuestions[subject].filter(q => q.grade === grade);
};