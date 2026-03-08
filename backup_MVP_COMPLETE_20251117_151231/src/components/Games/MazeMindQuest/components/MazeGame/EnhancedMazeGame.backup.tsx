import React from 'react';

interface EnhancedMazeGameProps {
  academicLevel: string;
  world: number;
  onHomeClick: () => void;
  onGameComplete?: (score: number, gems: number) => void;
  subject?: 'math' | 'science';
}

export const EnhancedMazeGame: React.FC<EnhancedMazeGameProps> = ({
  academicLevel,
  world,
  onHomeClick,
  subject = 'math'
}) => {
  return (
    <div style={{ padding: '2rem', textAlign: 'center' }}>
      <h2>Enhanced Maze Game - Coming Soon!</h2>
      <p>Grade: {academicLevel}</p>
      <p>World: {world}</p>
      <p>Subject: {subject}</p>
      <button onClick={onHomeClick}>Back to Menu</button>
    </div>
  );
};
