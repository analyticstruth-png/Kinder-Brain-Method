// File: src/components/ShapeSorting.tsx
import React, { useState, useEffect } from 'react';

interface ShapeSortingProps {
  onComplete: () => void;
}

const ShapeSorting: React.FC<ShapeSortingProps> = ({ onComplete }) => {
  const [shapes, setShapes] = useState([
    { id: 1, type: 'circle', color: '#FF6B6B' },
    { id: 2, type: 'square', color: '#4ECDC4' },
    { id: 3, type: 'triangle', color: '#FFD166' },
    { id: 4, type: 'circle', color: '#06D6A0' },
    { id: 5, type: 'square', color: '#118AB2' },
    { id: 6, type: 'triangle', color: '#073B4C' },
  ]);
  
  const [bins, setBins] = useState([
    { type: 'circle', shapes: [] as any[] },
    { type: 'square', shapes: [] as any[] },
    { type: 'triangle', shapes: [] as any[] },
  ]);
  
  const [score, setScore] = useState(0);
  const [gameComplete, setGameComplete] = useState(false);

  const handleDragStart = (e: React.DragEvent, shape: any) => {
    e.dataTransfer.setData('shape', JSON.stringify(shape));
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent, binType: string) => {
    e.preventDefault();
    const shapeData = JSON.parse(e.dataTransfer.getData('shape'));
    
    if (shapeData.type === binType) {
      // Correct sorting
      setBins(prevBins => 
        prevBins.map(bin => 
          bin.type === binType 
            ? { ...bin, shapes: [...bin.shapes, shapeData] } 
            : bin
        )
      );
      
      setShapes(prevShapes => prevShapes.filter(shape => shape.id !== shapeData.id));
      setScore(prev => prev + 1);
    }
  };

  useEffect(() => {
    if (shapes.length === 0) {
      setGameComplete(true);
      onComplete();
    }
  }, [shapes, onComplete]);

  const resetGame = () => {
    setShapes([
      { id: 1, type: 'circle', color: '#FF6B6B' },
      { id: 2, type: 'square', color: '#4ECDC4' },
      { id: 3, type: 'triangle', color: '#FFD166' },
      { id: 4, type: 'circle', color: '#06D6A0' },
      { id: 5, type: 'square', color: '#118AB2' },
      { id: 6, type: 'triangle', color: '#073B4C' },
    ]);
    
    setBins([
      { type: 'circle', shapes: [] },
      { type: 'square', shapes: [] },
      { type: 'triangle', shapes: [] },
    ]);
    
    setScore(0);
    setGameComplete(false);
  };

  return (
    <div className="shape-sorting-game">
      <div className="game-stats">
        <span>Score: {score}</span>
        <span>Shapes Left: {shapes.length}</span>
      </div>
      
      {gameComplete ? (
        <div className="game-complete">
          <h3>🎉 All shapes sorted! Great job! 🎉</h3>
          <button onClick={resetGame} className="reset-button">
            Play Again
          </button>
        </div>
      ) : (
        <>
          <div className="shapes-container">
            <h3>Drag each shape to its matching bin:</h3>
            <div className="shapes-to-sort">
              {shapes.map(shape => (
                <div
                  key={shape.id}
                  className="shape"
                  draggable
                  onDragStart={e => handleDragStart(e, shape)}
                  style={{ 
                    backgroundColor: shape.color,
                    borderRadius: shape.type === 'circle' ? '50%' : shape.type === 'triangle' ? '0' : '5px',
                    clipPath: shape.type === 'triangle' ? 'polygon(50% 0%, 0% 100%, 100% 100%)' : 'none'
                  }}
                ></div>
              ))}
            </div>
          </div>
          
          <div className="sorting-bins">
            {bins.map(bin => (
              <div
                key={bin.type}
                className="bin"
                onDragOver={handleDragOver}
                onDrop={e => handleDrop(e, bin.type)}
              >
                <h4>{bin.type.toUpperCase()} BIN</h4>
                <div className="bin-content">
                  {bin.shapes.map((shape, index) => (
                    <div
                      key={index}
                      className="shape-in-bin"
                      style={{ 
                        backgroundColor: shape.color,
                        borderRadius: shape.type === 'circle' ? '50%' : shape.type === 'triangle' ? '0' : '5px',
                        clipPath: shape.type === 'triangle' ? 'polygon(50% 0%, 0% 100%, 100% 100%)' : 'none'
                      }}
                    ></div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default ShapeSorting;