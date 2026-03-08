export interface AcademicLevel {
  grade: 'K' | '1' | '2' | '3' | '4' | '5';
}

export interface PlayerPosition {
  x: number;
  y: number;
}

export interface Guardian {
  id: number;
  x: number;
  y: number;
  type: number;
  questionId: string;
  required: boolean;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface GameState {
  playerPos: PlayerPosition;
  guardians: Guardian[];
  score: number;
  lives: number;
  showTrivia: boolean;
  currentQuestion: any;
  maze: number[][];
  language: 'en' | 'es';
  lastPosition: PlayerPosition;
  inJail: boolean;
  jailQuestion: any;
  currentLevel: number;
}

export interface MazeMindQuestProps {
  world: number;
  language: 'en' | 'es';
  onGameEnd?: (score: number) => void;
  onReturnHome?: () => void;
  config?: {
    initialLives?: number;
    currentGrade?: string;
  };
}
