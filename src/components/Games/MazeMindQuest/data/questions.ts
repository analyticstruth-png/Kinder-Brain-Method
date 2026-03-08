import { TriviaQuestion } from '../types/game';

export const triviaQuestions: { math: TriviaQuestion[]; science: TriviaQuestion[] } = {
  math: [
    {
      id: "math_1",
      question: {
        en: "What is 7 + 3?",
        es: "¿Cuánto es 7 + 3?"
      },
      options: {
        en: ["9", "10", "11", "12"],
        es: ["9", "10", "11", "12"]
      },
      correct: 1,
      difficulty: "easy",
      hint: {
        en: "Count up from 7!",
        es: "¡Cuenta desde 7!"
      }
    },
    {
      id: "math_2",
      question: {
        en: "How many sides does a triangle have?",
        es: "¿Cuántos lados tiene un triángulo?"
      },
      options: {
        en: ["2", "3", "4", "5"],
        es: ["2", "3", "4", "5"]
      },
      correct: 1,
      difficulty: "easy",
      hint: {
        en: "Think 'tri' means three!",
        es: "¡Recuerda que 'tri' significa tres!"
      }
    }
  ],
  science: [
    {
      id: "science_1",
      question: {
        en: "What do plants need to make their own food?",
        es: "¿Qué necesitan las plantas para hacer su propia comida?"
      },
      options: {
        en: ["Water", "Sunlight", "Soil", "All of the above"],
        es: ["Agua", "Luz solar", "Tierra", "Todas las anteriores"]
      },
      correct: 3,
      difficulty: "easy",
      hint: {
        en: "They use this process called photosynthesis!",
        es: "¡Usan un proceso llamado fotosíntesis!"
      }
    }
  ]
};

export const getQuestionById = (id: string): TriviaQuestion | undefined => {
  const allQuestions = [...triviaQuestions.math, ...triviaQuestions.science];
  return allQuestions.find(q => q.id === id);
};