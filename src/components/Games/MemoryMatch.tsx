// Simple MemoryMatch component placeholder
import React from 'react';

interface MemoryMatchProps {
  onComplete?: (score: number, timeSpent: number) => void;
  onWin?: () => void;
}

const MemoryMatch: React.FC<MemoryMatchProps> = ({ onComplete, onWin }) => {
  return (
    <div className="memory-match p-6 bg-white rounded-lg shadow-lg text-center">
      <h3 className="text-xl font-bold mb-4">Memory Match Game</h3>
      <p className="text-gray-600 mb-4">Game coming soon!</p>
      <button 
        className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
        onClick={() => {
          onComplete?.(100, 60);
          onWin?.();
        }}
      >
        Simulate Win
      </button>
    </div>
  );
};

export default MemoryMatch;
