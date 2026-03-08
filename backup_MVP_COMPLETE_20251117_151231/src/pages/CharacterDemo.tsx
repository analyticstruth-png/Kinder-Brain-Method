import React from 'react';
import InteractiveCharacterPlayground from '../components/characters/InteractiveCharacterPlayground';

const CharacterDemo: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-purple-900 mb-4">
            🎉 Sofia & Lucia - 3D Characters!
          </h1>
          <p className="text-lg text-purple-700">
            Interactive Gabby&apos;s Dollhouse style characters for kinderbraindevelopment.com
          </p>
        </div>
        
        <InteractiveCharacterPlayground />
        
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-bold text-pink-600 mb-2">👧 Sofia</h3>
            <p className="text-gray-700">4 years old • Curly brown hair • Blue eyes</p>
            <p className="text-sm text-gray-600 mt-2">Loves: Pink dresses, cat ears, dancing</p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-bold text-purple-600 mb-2">👧 Lucia</h3>
            <p className="text-gray-700">3 years old • Blonde hair • Green eyes</p>
            <p className="text-sm text-gray-600 mt-2">Loves: Purple tutus, bunny ears, music</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CharacterDemo;
