import React, { useState, useEffect } from 'react';
import { LanguageProvider, useLanguage } from "@maze/utils/languageContext";
import AcademicLevelSelector from "@maze/components/UI/AcademicLevelSelector";
import EnhancedMazeGame from "@maze/components/MazeGame/EnhancedMazeGame";
import KindergartenAdventureWorld from "@maze/components/MazeGame/KindergartenAdventureWorld";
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
  };

  const handleSubjectChange = (subject: 'math' | 'science') => {
    setSelectedSubject(subject);
  };

  const handleStartGame = () => {
    setGameState('world-select');
  };

  const handleWorldSelect = (world: number) => {
    setSelectedWorld(world);
    setGameState('game');
  };

  const handleHomeClick = () => {
    setGameState('menu');
  };

  const handleGameComplete = (finalScore: number, gemsCollected: number) => {
    console.log(`Game completed! Score: ${finalScore}, Gems: ${gemsCollected}`);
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
        <p className="game-info">
          {currentLanguage === 'en' ? 'Grade' : 'Grado'} {selectedGrade} • {selectedSubject === 'math' ? '🔢 Math' : '🔬 Science'}
        </p>
      </div>

      <div className="world-grid">
        {[1, 2, 3, 4, 5].map((world) => (
          <div
            key={world}
            className={`world-card ${selectedWorld === world ? 'selected' : ''}`}
            onClick={() => handleWorldSelect(world)}
          >
            <div className="world-icon">
              {selectedGrade === 'K' ? getKindergartenWorldIcon(world) : getGradeWorldIcon(world)}
            </div>
            <h3>
              {currentLanguage === 'en' 
                ? `World ${world}` 
                : `Mundo ${world}`}
            </h3>
            <p>
              {currentLanguage === 'en'
                ? getWorldDescription(world, selectedSubject, selectedGrade)
                : getWorldDescriptionSpanish(world, selectedSubject, selectedGrade)}
            </p>
            <div className="world-difficulty">
              {'⭐'.repeat(world)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const getKindergartenWorldIcon = (world: number): string => {
    const icons = ['🏫', '🎨', '🎵', '🌍', '📚'];
    return icons[world - 1] || '🌱';
  };

  const getGradeWorldIcon = (world: number): string => {
    const icons = ['🌱', '🌊', '🏔️', '🚀', '🎯'];
    return icons[world - 1] || '🌱';
  };

  const getWorldDescription = (world: number, subject: 'math' | 'science', grade: string): string => {
    if (grade === 'K') {
      const kindergartenWorlds = [
        "Kindergarten Adventure",
        "Colors & Shapes Fun", 
        "Counting & Numbers",
        "Patterns & Sorting",
        "Measurement & Time"
      ];
      return kindergartenWorlds[world - 1] || "Learning Adventure";
    }
    
    const mathDescriptions = [
      "Counting & Basic Operations",
      "Addition & Subtraction", 
      "Multiplication & Division",
      "Fractions & Decimals",
      "Advanced Problem Solving"
    ];
    
    const scienceDescriptions = [
      "Basic Observations",
      "Life Science",
      "Earth Science",
      "Physical Science", 
      "Scientific Method"
    ];
    
    const descriptions = subject === 'math' ? mathDescriptions : scienceDescriptions;
    return descriptions[world - 1] || "Learning Adventure";
  };

  const getWorldDescriptionSpanish = (world: number, subject: 'math' | 'science', grade: string): string => {
    if (grade === 'K') {
      const kindergartenWorlds = [
        "Aventura de Kindergarten",
        "Diversión con Colores y Formas",
        "Contando y Números", 
        "Patrones y Clasificación",
        "Medición y Tiempo"
      ];
      return kindergartenWorlds[world - 1] || "Aventura de Aprendizaje";
    }
    
    const mathDescriptions = [
      "Conteo y Operaciones Básicas",
      "Suma y Resta",
      "Multiplicación y División",
      "Fracciones y Decimales", 
      "Resolución Avanzada de Problemas"
    ];
    
    const scienceDescriptions = [
      "Observaciones Básicas",
      "Ciencias de la Vida",
      "Ciencias de la Tierra",
      "Ciencias Físicas",
      "Método Científico"
    ];
    
    const descriptions = subject === 'math' ? mathDescriptions : scienceDescriptions;
    return descriptions[world - 1] || "Aventura de Aprendizaje";
  };

  const renderContent = () => {
    switch (gameState) {
      case 'menu':
        return renderMainMenu();
      case 'world-select':
        return renderWorldSelect();
      case 'game':
        // Use Kindergarten Adventure World for Kindergarten World 1, EnhancedMazeGame for others
        if (selectedGrade === 'K' && selectedWorld === 1) {
          return (
            <KindergartenAdventureWorld
              academicLevel={selectedGrade}
              world={selectedWorld}
              onHomeClick={handleHomeClick}
              onGameComplete={handleGameComplete}
              subject={selectedSubject}
            />
          );
        } else {
          return (
            <EnhancedMazeGame
              academicLevel={selectedGrade}
              world={selectedWorld}
              onHomeClick={handleHomeClick}
              onGameComplete={handleGameComplete}
              subject={selectedSubject}
            />
          );
        }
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
              <button 
                className="home-button"
                onClick={handleHomeClick}
              >
                🏠 {currentLanguage === 'en' ? 'Home' : 'Inicio'}
              </button>
            )}
          </div>
          
          <div className="header-center">
            {gameState === 'game' && (
              <h2 className="current-game-info">
                {currentLanguage === 'en' ? 'Grade' : 'Grado'} {selectedGrade} • 
                {selectedSubject === 'math' ? ' 🔢 Math' : ' 🔬 Science'} • 
                {currentLanguage === 'en' ? ' World' : ' Mundo'} {selectedWorld}
              </h2>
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

      <div className="app-footer">
        <p>MazeMind Quest © 2024 - Educational Gaming Adventure</p>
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
