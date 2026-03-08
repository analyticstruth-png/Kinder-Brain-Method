import React, { useState } from 'react';
import './ShapeSorting.css';

const ShapeSorting: React.FC = () => {
  const [shapes, setShapes] = useState([
    { id: 1, type: 'circle', emoji: '🔴', category: 'red' },
    { id: 2, type: 'square', emoji: '🟦', category: 'blue' },
    { id: 3, type: 'triangle', emoji: '🟩', category: 'green' },
    { id: 4, type: 'circle', emoji: '🔵', category: 'blue' },
    { id: 5, type: 'square', emoji: '🟥', category: 'red' },
    { id: 6, type: 'triangle', emoji: '🟢', category: 'green' }
  ]);

  const [categories, setCategories] = useState({
    red: [] as any[],
    blue: [] as any[],
    green: [] as any[]
  });

  const [feedback, setFeedback] = useState('');

  const handleDragStart = (e: React.DragEvent, shape: any) => {
    e.dataTransfer.setData('shape', JSON.stringify(shape));
  };

  const handleDrop = (e: React.DragEvent, category: string) => {
    e.preventDefault();
    const shapeData = JSON.parse(e.dataTransfer.getData('shape'));
    
    // Remove from current position
    const updatedShapes = shapes.filter(s => s.id !== shapeData.id);
    setShapes(updatedShapes);
    
    // Add to category
    setCategories(prev => ({
      ...prev,
      [category]: [...prev[category], shapeData]
    }));

    checkCompletion();
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const checkCompletion = () => {
    if (shapes.length === 0) {
      const allCorrect = Object.entries(categories).every(([category, items]) =>
        items.every(item => item.category === category)
      );
      
      if (allCorrect) {
        setFeedback('Excellent! All shapes sorted correctly! 🎉');
      } else {
        setFeedback('Some shapes are in the wrong categories. Try again! 🤔');
      }
    }
  };

  const resetGame = () => {
    setShapes([
      { id: 1, type: 'circle', emoji: '🔴', category: 'red' },
      { id: 2, type: 'square', emoji: '🟦', category: 'blue' },
      { id: 3, type: 'triangle', emoji: '🟩', category: 'green' },
      { id: 4, type: 'circle', emoji: '🔵', category: 'blue' },
      { id: 5, type: 'square', emoji: '🟥', category: 'red' },
      { id: 6, type: 'triangle', emoji: '🟢', category: 'green' }
    ]);
    setCategories({ red: [], blue: [], green: [] });
    setFeedback('');
  };

  return (
    <div className="shape-sorting">
      <h3>Shape Sorting Game 🔺🔵🟥</h3>
      <p>Drag the shapes to their correct color categories!</p>

      <div className="sorting-area">
        <div className="shapes-container">
          {shapes.map(shape => (
            <div
              key={shape.id}
              className="sortable-shape"
              draggable
              onDragStart={(e) => handleDragStart(e, shape)}
            >
              {shape.emoji}
            </div>
          ))}
        </div>

        <div className="categories-side">
          {Object.entries(categories).map(([category, items]) => (
            <div
              key={category}
              className="category-container"
              onDrop={(e) => handleDrop(e, category)}
              onDragOver={handleDragOver}
            >
              <h4>{category.toUpperCase()} Shapes</h4>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {items.map((item, index) => (
                  <span key={index} className="sortable-shape">
                    {item.emoji}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {feedback && (
        <div className={`game-feedback ${
          feedback.includes('Excellent') ? 'feedback-correct' : 'feedback-incorrect'
        }`}>
          {feedback}
        </div>
      )}

      <button className="new-game-button" onClick={resetGame}>
        Reset Game
      </button>
    </div>
  );
};

export default ShapeSorting;
