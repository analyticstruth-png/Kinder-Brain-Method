import React, { useState, useEffect } from 'react';
import { Smartphone, Book } from 'lucide-react';
import './VocabularyMatch.css';

const VocabularyMatch: React.FC = () => {
  const [words, setWords] = useState<Array<{word: string; definition: string; matched: boolean}>>([]);
  const [selectedWord, setSelectedWord] = useState<string | null>(null);
  const [selectedDefinition, setSelectedDefinition] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [matches, setMatches] = useState(0);

  const wordPairs = [
    { word: 'Happy', definition: 'Feeling or showing pleasure' },
    { word: 'Brave', definition: 'Ready to face danger or pain' },
    { word: 'Clever', definition: 'Quick to understand and learn' },
    { word: 'Gentle', definition: 'Mild and kind in manner' },
    { word: 'Bright', definition: 'Intelligent and quick-witted' },
    { word: 'Calm', definition: 'Not showing strong emotions' }
  ];

  const initializeGame = () => {
    const allItems = [
      ...wordPairs.map(pair => ({ ...pair, type: 'word', matched: false })),
      ...wordPairs.map(pair => ({ ...pair, type: 'definition', matched: false }))
    ].sort(() => Math.random() - 0.5);
    
    setWords(allItems);
    setSelectedWord(null);
    setSelectedDefinition(null);
    setScore(0);
    setMatches(0);
  };

  useEffect(() => {
    initializeGame();
  }, []);

  const handleItemClick = (index: number) => {
    const item = words[index];
    if (item.matched) return;

    if (item.type === 'word') {
      setSelectedWord(index.toString());
    } else {
      setSelectedDefinition(index.toString());
    }

    // Check for match
    if (selectedWord !== null && item.type === 'definition') {
      checkMatch(selectedWord, index.toString());
    } else if (selectedDefinition !== null && item.type === 'word') {
      checkMatch(index.toString(), selectedDefinition);
    }
  };

  const checkMatch = (wordIndex: string, definitionIndex: string) => {
    const wordItem = words[parseInt(wordIndex)];
    const definitionItem = words[parseInt(definitionIndex)];
    
    const wordPair = wordPairs.find(pair => pair.word === wordItem.word);
    
    if (wordPair && wordPair.definition === definitionItem.definition) {
      // Match found
      const updatedWords = [...words];
      updatedWords[parseInt(wordIndex)].matched = true;
      updatedWords[parseInt(definitionIndex)].matched = true;
      setWords(updatedWords);
      
      setScore(prev => prev + 10);
      setMatches(prev => prev + 1);
    }
    
    // Reset selections after a short delay
    setTimeout(() => {
      setSelectedWord(null);
      setSelectedDefinition(null);
    }, 500);
  };

  const isSelected = (index: number) => {
    return selectedWord === index.toString() || selectedDefinition === index.toString();
  };

  return (
    <div className="vocabulary-match-game">
      <div className="game-header">
        <h3>Vocabulary Match 📚</h3>
        <div className="game-stats">
          <div className="stat">
            <span>Score: {score}</span>
            <span>Matches: {matches}/6</span>
          </div>
          <div className="mobile-indicator">
            <Smartphone size={14} />
            Touch Friendly
          </div>
        </div>
      </div>

      <div className="game-instructions">
        <p>Match each word with its correct definition!</p>
      </div>

      <div className="game-board">
        <div className="items-grid">
          {words.map((item, index) => (
            <button
              key={index}
              className={`item ${item.type} ${isSelected(index) ? 'selected' : ''} ${item.matched ? 'matched' : ''}`}
              onClick={() => handleItemClick(index)}
              disabled={item.matched}
            >
              {item.type === 'word' ? item.word : item.definition}
            </button>
          ))}
        </div>
      </div>

      {matches === 6 && (
        <div className="game-completed">
          <h4>🎉 Vocabulary Master! 🎉</h4>
          <p>You matched all the words correctly!</p>
          <button className="play-again-button" onClick={initializeGame}>
            Play Again
          </button>
        </div>
      )}

      <div className="game-tips">
        <p>💡 <strong>Language Building:</strong> This game helps expand vocabulary and reading comprehension!</p>
      </div>
    </div>
  );
};

export default VocabularyMatch;
