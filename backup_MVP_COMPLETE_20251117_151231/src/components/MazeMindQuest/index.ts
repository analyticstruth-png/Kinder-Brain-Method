// Main exports for MazeMind Quest components
export { EnhancedMazeGame } from './components/MazeGame/EnhancedMazeGame';
export { AcademicLevelSelector } from './components/UI/AcademicLevelSelector';
export { LanguageToggle } from './components/LanguageToggle/LanguageToggle';
export { Celebration } from './components/UI/Celebration';
export { JailPenalty } from './components/UI/JailPenalty';
export { EnhancedTriviaPopup } from './components/UI/EnhancedTriviaPopup';

// Data exports
export { questionsData } from './data/questionsData';
export { academicStandards } from './data/academicStandards';

// Type exports
export type { 
  MazeCell, 
  MazeGrid, 
  PlayerPosition,
  Question,
  AcademicLevel,
  GameConfig 
} from './types/mazeTypes';

// Utility exports
export { useLanguage } from './utils/languageContext';
export { getLocalizedString } from './utils/languageUtils';
export { 
  initializeMaze, 
  canMoveToCell, 
  getRandomQuestion,
  calculateScore,
  checkProgression
} from './utils/mazeUtils';

// Hook exports
export { useMazeGame } from './hooks/useMazeGame';
export { useQuestionManager } from './hooks/useQuestionManager';