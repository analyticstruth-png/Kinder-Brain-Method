import React, { useState, useEffect } from 'react';
import { LanguageProvider, useLanguage } from "@maze/utils/languageContext";
import AcademicLevelSelector from "@maze/components/UI/AcademicLevelSelector";
import EnhancedMazeGame from "@maze/components/MazeGame/EnhancedMazeGame";
import LanguageToggle from "@maze/components/LanguageToggle/LanguageToggle";
import { AcademicLevel } from "@maze/types/game";
import './App.css';

export type GameState = 'menu' | 'world-select' | 'game';

const AppContent: React.FC = () => {
  const { currentLanguage } = useLanguage();
  const [gameState, setGameState] = useState<GameState>('menu');
  const [selectedGrade, setSelectedGrade] = useState<AcademicLevel['grade']>('1');
  const [selectedWorld, setSelectedWorld] = useState<number>(1);
  const [selectedSubject, setSelectedSubject] = useState<'math' | 'science'>('math');

  const handleGradeChange = (grade: AcademicLevel['grade']) => {
    setSelectedGrade(grade);
    console.log('Grade changed to:', grade);
  };

  const handleSubjectChange = (subject: 'math' | 'science') => {
    setSelectedSubject(subject);
  };

  const handleStartGame = () => {
    console.log('Start game clicked!');
    setGameState('world-select');
  };

  const handleWorldSelect = (world: number) => {
    console.log('World selected:', world);
    setSelectedWorld(world);
    setGameState('game');
  };

  const handleHomeClick = () => {
    setGameState('menu');
  };

  const handleGameComplete = (finalScore: number, gemsCollected: number) => {
    console.log(`Game completed! Score: ${finalScore}, Gems: ${gemsCollected}`);
    // You could show a completion screen or return to menu
    setGameState('menu');
  };

  const renderMainMenu = () => (
    <div className="main-menu">
      <div className="menu-header">
        <h1 className="game-title">MazeMind Quest</h1>
        <p className="game-subtitle">
          {currentLanguage === 'en' 
            ? 'Adventure Through Learning!'
            : '¡Aventura a Través del Aprendizaje!'}
        </p>
      </div>
      
      <div className="menu-content">
        <div className="subject-selector">
          <h3>{currentLanguage === 'en' ? 'Choose Subject' : 'Elige Materia'}</h3>
          <div className="subject-buttons">
            <button
              className={`subject-button ${selectedSubject === 'math' ? 'active' : ''}`}
              onClick={() => handleSubjectChange('math')}
            >
              🔢 {currentLanguage === 'en' ? 'Mathematics' : 'Matemáticas'}
            </button>
            <button
              className={`subject-button ${selectedSubject === 'science' ? 'active' : ''}`}
              onClick={() => handleSubjectChange('science')}
            >
              🔬 {currentLanguage === 'en' ? 'Science' : 'Ciencias'}
            </button>
          </div>
        </div>

        <AcademicLevelSelector 
          currentGrade={selectedGrade}
          onGradeChange={handleGradeChange}
          language={currentLanguage}
          subject={selectedSubject}
        />
        
        <button className="start-button" onClick={handleStartGame}>
          {currentLanguage === 'en' ? 'Start Adventure!' : '¡Comenzar Aventura!'}
        </button>
      </div>
    </div>
  );

  const renderWorldSelect = () => (
    <div className="world-select">
      <div className="world-select-header">
        <button className="back-button" onClick={() => setGameState('menu')}>
          ← {currentLanguage === 'en' ? 'Back' : 'Atrás'}
        </button>
        <h2>{currentLanguage === 'en' ? 'Choose Your World' : 'Elige Tu Mundo'}</h2>
      </div>

      <div className="world-grid">
        {[1, 2, 3, 4, 5].map((world) => (
          <div
            key={world}
            className="world-card"
            onClick={() => handleWorldSelect(world)}
          >
            <div className="world-icon">
              {world === 1 && '🌱'}
              {world === 2 && '🌊'}
              {world === 3 && '🏔️'}
              {world === 4 && '🚀'}
              {world === 5 && '🎯'}
            </div>
            <h3>World {world}</h3>
            <div className="world-difficulty">{'⭐'.repeat(world)}</div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderContent = () => {
    switch (gameState) {
      case 'menu':
        return renderMainMenu();
      case 'world-select':
        return renderWorldSelect();
      case 'game':
        return (
          <EnhancedMazeGame
            academicLevel={selectedGrade}
            world={selectedWorld}
            onHomeClick={handleHomeClick}
            onGameComplete={handleGameComplete}
            subject={selectedSubject}
          />
        );
      default:
        return renderMainMenu();
    }
  };

  return (
    <div className="app">
      <div className="app-header">
        <div className="header-content">
          <div className="header-left">
            {gameState !== 'menu' && (
              <button className="home-button" onClick={handleHomeClick}>
                🏠 {currentLanguage === 'en' ? 'Home' : 'Inicio'}
              </button>
            )}
          </div>
          
          <div className="header-center">
            {gameState === 'game' && (
              <h2>Playing: Grade {selectedGrade}, World {selectedWorld}</h2>
            )}
          </div>
          
          <div className="header-right">
            <LanguageToggle />
          </div>
        </div>
      </div>

      <div className="app-content">
        {renderContent()}
      </div>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
};

export default App;