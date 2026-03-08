import { Question } from '../types/game';

export const enhancedQuestions: Record<number, Question[]> = {
  1: [
    {
      id: '1_1',
      question: 'What is 2 + 3?',
      options: ['4', '5', '6', '7'],
      correctAnswer: 1,
      explanation: '2 + 3 equals 5',
      difficulty: 'easy',
      subject: 'math',
      standard: 'K.OA.A.1'
    },
    {
      id: '1_2', 
      question: 'How many sides does a triangle have?',
      options: ['2', '3', '4', '5'],
      correctAnswer: 1,
      explanation: 'A triangle has 3 sides',
      difficulty: 'easy',
      subject: 'math',
      standard: 'K.G.A.2'
    }
  ],
  2: [
    {
      id: '2_1',
      question: 'What is 10 - 4?',
      options: ['5', '6', '7', '8'],
      correctAnswer: 1,
      explanation: '10 - 4 equals 6',
      difficulty: 'medium',
      subject: 'math', 
      standard: '1.OA.C.6'
    }
  ],
  3: [
    {
      id: '3_1',
      question: 'What is 3 × 4?',
      options: ['7', '12', '9', '15'],
      correctAnswer: 1,
      explanation: '3 × 4 equals 12',
      difficulty: 'hard',
      subject: 'math',
      standard: '3.OA.A.1'
    }
  ]
};

export const jailQuestions: Question[] = [
  {
    id: 'jail_1',
    question: 'What is 1 + 1?',
    options: ['1', '2', '3', '4'],
    correctAnswer: 1,
    explanation: '1 + 1 equals 2',
    difficulty: 'easy',
    subject: 'math',
    standard: 'K.OA.A.1'
  },
  {
    id: 'jail_2',
    question: 'How many fingers do you have on one hand?',
    options: ['3', '4', '5', '6'],
    correctAnswer: 2,
    explanation: 'You have 5 fingers on one hand',
    difficulty: 'easy', 
    subject: 'math',
    standard: 'K.CC.A.3'
  }
];

// Safe version that won't crash
export const getQuestionsByGradeLevel = (grade: string, world: number): Question[] => {
  const questions = enhancedQuestions[world];
  if (!questions || !Array.isArray(questions)) {
    console.warn(`No questions found for world ${world}, grade ${grade}. Using fallback questions.`);
    return [
      {
        id: 'fallback_1',
        question: 'What is 1 + 1?',
        options: ['1', '2', '3', '4'],
        correctAnswer: 1,
        explanation: '1 + 1 equals 2',
        difficulty: 'easy',
        subject: 'math',
        standard: 'K.OA.A.1'
      }
    ];
  }
  
  return questions.filter(q => q.difficulty === 'easy' || Math.random() > 0.3).slice(0, 5);
};
