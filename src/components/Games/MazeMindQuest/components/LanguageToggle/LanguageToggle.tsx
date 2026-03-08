import React from 'react';
import { useLanguage } from '../../utils/languageContext';

const LanguageToggle: React.FC = () => {
  const { currentLanguage, toggleLanguage } = useLanguage();

  return (
    <button 
      className="language-toggle"
      onClick={toggleLanguage}
    >
      {currentLanguage === 'en' ? '🇺🇸' : '🇲🇽'} 
      {currentLanguage === 'en' ? 'EN' : 'ES'}
    </button>
  );
};

export default LanguageToggle;
