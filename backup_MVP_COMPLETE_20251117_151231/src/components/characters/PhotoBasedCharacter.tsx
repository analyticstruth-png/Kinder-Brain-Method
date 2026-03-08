import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// Import character config directly (no JSON import issues)
const characterConfig = {
  "sofia": {
    "name": "Sofia",
    "age": 4,
    "description": "Curly brown hair, blue eyes, loves pink and cats",
    "colors": {
      "primary": "#FF69B4",
      "secondary": "#9370DB", 
      "hair": "#8B4513",
      "eyes": "#0000FF"
    },
    "accessories": ["cat ears", "pink bow"],
    "personality": "curious and energetic"
  },
  "lucia": {
    "name": "Lucia", 
    "age": 3,
    "description": "Straight blonde hair, green eyes, loves purple and bunnies",
    "colors": {
      "primary": "#9370DB",
      "secondary": "#98FB98",
      "hair": "#FFD700", 
      "eyes": "#008000"
    },
    "accessories": ["bunny ears", "purple tutu"],
    "personality": "sweet and imaginative"
  }
};

interface PhotoBasedCharacterProps {
  name: 'sofia' | 'lucia';
  position?: [number, number, number];
  scale?: number;
  animation?: 'idle' | 'wave' | 'jump' | 'dance';
  onInteraction?: () => void;
}

const PhotoBasedCharacter: React.FC<PhotoBasedCharacterProps> = ({
  name,
  position = [0, 0, 0],
  scale = 1,
  animation = 'idle',
  onInteraction
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const [isHovered, setIsHovered] = useState(false);

  const config = characterConfig[name];

  // Animation logic
  useFrame((state, delta) => {
    if (!groupRef.current) return;

    const time = state.clock.elapsedTime;

    // Base idle animation - gentle floating
    let baseY = position[1] + Math.sin(time) * 0.05;

    switch (animation) {
      case 'idle':
        groupRef.current.position.y = baseY;
        groupRef.current.rotation.y = time * 0.2;
        break;
      
      case 'wave':
        groupRef.current.position.y = baseY;
        if (groupRef.current.children[4]) { // Right arm
          groupRef.current.children[4].rotation.x = Math.sin(time * 3) * 0.5;
        }
        break;
      
      case 'jump':
        groupRef.current.position.y = position[1] + Math.abs(Math.sin(time * 2)) * 0.4;
        break;
      
      case 'dance':
        groupRef.current.position.y = baseY;
        groupRef.current.rotation.y = Math.sin(time) * 0.3;
        if (groupRef.current.children[4]) { // Right arm
          groupRef.current.children[4].rotation.x = Math.sin(time * 4) * 0.3;
        }
        if (groupRef.current.children[5]) { // Left arm
          groupRef.current.children[5].rotation.x = Math.cos(time * 4) * 0.3;
        }
        break;
    }

    // Hover effect
    if (isHovered) {
      groupRef.current.scale.setScalar(scale * 1.1);
    } else {
      groupRef.current.scale.setScalar(scale);
    }
  });

  const handleClick = () => {
    if (onInteraction) {
      onInteraction();
    }
  };

  return (
    <group 
      ref={groupRef} 
      position={position} 
      scale={scale}
      onPointerEnter={() => setIsHovered(true)}
      onPointerLeave={() => setIsHovered(false)}
      onClick={handleClick}
    >
      {/* Head */}
      <mesh position={[0, 1.8, 0]} castShadow>
        <sphereGeometry args={[0.6, 16, 16]} />
        <meshStandardMaterial 
          color={config.colors.secondary}
          roughness={0.3}
          metalness={0.1}
        />
      </mesh>

      {/* Body - Dress */}
      <mesh position={[0, 0.8, 0]} castShadow>
        <cylinderGeometry args={[0.5, 0.7, 1.6, 16]} />
        <meshStandardMaterial 
          color={config.colors.primary}
          roughness={0.4}
        />
      </mesh>

      {/* Hair */}
      <mesh position={[0, 2.1, 0.3]} castShadow>
        <sphereGeometry args={[0.65, 16, 16, 0, Math.PI * 2, 0, Math.PI * 0.6]} />
        <meshStandardMaterial 
          color={config.colors.hair}
          roughness={0.7}
        />
      </mesh>

      {/* Big Cartoon Eyes */}
      <mesh position={[0.25, 1.9, 0.5]} castShadow>
        <sphereGeometry args={[0.15, 8, 8]} />
        <meshStandardMaterial color="#FFFFFF" />
      </mesh>
      <mesh position={[0.25, 1.9, 0.55]} castShadow>
        <sphereGeometry args={[0.08, 8, 8]} />
        <meshStandardMaterial color={config.colors.eyes} />
      </mesh>

      <mesh position={[-0.25, 1.9, 0.5]} castShadow>
        <sphereGeometry args={[0.15, 8, 8]} />
        <meshStandardMaterial color="#FFFFFF" />
      </mesh>
      <mesh position={[-0.25, 1.9, 0.55]} castShadow>
        <sphereGeometry args={[0.08, 8, 8]} />
        <meshStandardMaterial color={config.colors.eyes} />
      </mesh>

      {/* Arms */}
      <mesh position={[0.7, 1.3, 0]} rotation={[0, 0, 0.4]} castShadow>
        <cylinderGeometry args={[0.08, 0.06, 0.8, 8]} />
        <meshStandardMaterial color={config.colors.secondary} />
      </mesh>
      <mesh position={[-0.7, 1.3, 0]} rotation={[0, 0, -0.4]} castShadow>
        <cylinderGeometry args={[0.08, 0.06, 0.8, 8]} />
        <meshStandardMaterial color={config.colors.secondary} />
      </mesh>

      {/* Legs */}
      <mesh position={[0.2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.1, 0.08, 0.8, 8]} />
        <meshStandardMaterial color={config.colors.secondary} />
      </mesh>
      <mesh position={[-0.2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.1, 0.08, 0.8, 8]} />
        <meshStandardMaterial color={config.colors.secondary} />
      </mesh>

      {/* Character-specific accessories */}
      {name === 'sofia' && (
        <>
          {/* Cat Ears */}
          <mesh position={[0.3, 2.3, 0.2]} rotation={[0, 0, -0.3]} castShadow>
            <coneGeometry args={[0.1, 0.3, 4]} />
            <meshStandardMaterial color={config.colors.primary} />
          </mesh>
          <mesh position={[-0.3, 2.3, 0.2]} rotation={[0, 0, 0.3]} castShadow>
            <coneGeometry args={[0.1, 0.3, 4]} />
            <meshStandardMaterial color={config.colors.primary} />
          </mesh>
        </>
      )}

      {name === 'lucia' && (
        <>
          {/* Bunny Ears */}
          <mesh position={[0.2, 2.4, 0]} rotation={[0.2, 0, 0]} castShadow>
            <cylinderGeometry args={[0.05, 0.05, 0.6, 8]} />
            <meshStandardMaterial color={config.colors.secondary} />
          </mesh>
          <mesh position={[-0.2, 2.4, 0]} rotation={[0.2, 0, 0]} castShadow>
            <cylinderGeometry args={[0.05, 0.05, 0.6, 8]} />
            <meshStandardMaterial color={config.colors.secondary} />
          </mesh>
        </>
      )}
    </group>
  );
};

export default PhotoBasedCharacter;
