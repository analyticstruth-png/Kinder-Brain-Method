import React, { useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, Text } from '@react-three/drei';
import PhotoBasedCharacter from './PhotoBasedCharacter';

const InteractiveCharacterPlayground: React.FC = () => {
  const [sofiaAnimation, setSofiaAnimation] = useState<'idle' | 'wave' | 'jump' | 'dance'>('idle');
  const [luciaAnimation, setLuciaAnimation] = useState<'idle' | 'wave' | 'jump' | 'dance'>('idle');
  const [activeCharacter, setActiveCharacter] = useState<'sofia' | 'lucia' | 'both'>('both');

  const handleCharacterInteraction = (name: 'sofia' | 'lucia') => {
    console.log(`${name} was clicked!`);
    // You can add custom interaction logic here
  };

  const resetAnimations = () => {
    setSofiaAnimation('idle');
    setLuciaAnimation('idle');
  };

  return (
    <div className="w-full h-[500px] bg-gradient-to-br from-pink-50 to-purple-100 rounded-lg border-2 border-purple-200">
      <div className="p-4 border-b border-purple-200 bg-white/80 backdrop-blur-sm">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h3 className="text-xl font-bold text-purple-900">Meet Sofia & Lucia!</h3>
            <p className="text-sm text-purple-700">Gabby&apos;s Dollhouse Style Characters</p>
          </div>
          
          <div className="flex flex-wrap gap-2">
            <select 
              value={activeCharacter}
              onChange={(e) => setActiveCharacter(e.target.value as any)}
              className="bg-purple-100 text-purple-800 px-3 py-1 rounded-lg border border-purple-300 text-sm"
            >
              <option value="both">Both Characters</option>
              <option value="sofia">Just Sofia</option>
              <option value="lucia">Just Lucia</option>
            </select>
            
            <button
              onClick={() => setSofiaAnimation('wave')}
              className="bg-blue-500 text-white px-3 py-1 rounded-lg text-sm hover:bg-blue-600 transition-colors"
            >
              👋 Wave
            </button>
            <button
              onClick={() => setLuciaAnimation('jump')}
              className="bg-green-500 text-white px-3 py-1 rounded-lg text-sm hover:bg-green-600 transition-colors"
            >
              🎉 Jump
            </button>
            <button
              onClick={() => {
                setSofiaAnimation('dance');
                setLuciaAnimation('dance');
              }}
              className="bg-pink-500 text-white px-3 py-1 rounded-lg text-sm hover:bg-pink-600 transition-colors"
            >
              💃 Dance
            </button>
            <button
              onClick={resetAnimations}
              className="bg-gray-500 text-white px-3 py-1 rounded-lg text-sm hover:bg-gray-600 transition-colors"
            >
              🔄 Reset
            </button>
          </div>
        </div>
      </div>
      
      <Canvas shadows camera={{ position: [0, 2, 8], fov: 50 }}>
        {/* Lighting */}
        <ambientLight intensity={0.6} />
        <directionalLight 
          position={[10, 10, 5]} 
          intensity={1} 
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />
        
        {/* Dollhouse Environment */}
        <Environment preset="sunset" />
        
        {/* Floor */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1, 0]} receiveShadow>
          <planeGeometry args={[15, 15]} />
          <meshStandardMaterial color="#F8F4FF" />
        </mesh>
        
        {/* Back Wall */}
        <mesh position={[0, 3, -5]} receiveShadow>
          <planeGeometry args={[12, 8]} />
          <meshStandardMaterial color="#E9D8FD" />
        </mesh>
        
        {/* Character Names */}
        <Text
          position={[-3, 4, -4]}
          fontSize={0.4}
          color="#7C3AED"
          anchorX="center"
          anchorY="middle"
        >
          Sofia
        </Text>
        
        <Text
          position={[3, 4, -4]}
          fontSize={0.4}
          color="#7C3AED" 
          anchorX="center"
          anchorY="middle"
        >
          Lucia
        </Text>
        
        {/* Sofia Character */}
        {(activeCharacter === 'both' || activeCharacter === 'sofia') && (
          <PhotoBasedCharacter
            name="sofia"
            position={[-3, 0, 0]}
            animation={sofiaAnimation}
            onInteraction={() => handleCharacterInteraction('sofia')}
          />
        )}
        
        {/* Lucia Character */}
        {(activeCharacter === 'both' || activeCharacter === 'lucia') && (
          <PhotoBasedCharacter
            name="lucia" 
            position={[3, 0, 0]}
            animation={luciaAnimation}
            onInteraction={() => handleCharacterInteraction('lucia')}
          />
        )}
        
        {/* Interactive Controls */}
        <OrbitControls 
          enableZoom={true}
          enablePan={true}
          minDistance={3}
          maxDistance={15}
        />
      </Canvas>
      
      <div className="p-4 bg-white/80 border-t border-purple-200">
        <p className="text-sm text-purple-700 text-center">
          💡 <strong>Tip:</strong> Click on the characters to interact with them! Drag to rotate, scroll to zoom.
        </p>
      </div>
    </div>
  );
};

export default InteractiveCharacterPlayground;
