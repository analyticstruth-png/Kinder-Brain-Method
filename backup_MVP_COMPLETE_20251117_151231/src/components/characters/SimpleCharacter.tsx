import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface SimpleCharacterProps {
  name: string;
  position?: [number, number, number];
}

const SimpleCharacter: React.FC<SimpleCharacterProps> = ({ name, position = [0, 0, 0] }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHover] = useState(false);
  const [clicked, setClicked] = useState(false);

  useFrame((state, delta) => {
    if (meshRef.current) {
      // Gentle floating animation
      meshRef.current.rotation.y += delta * 0.5;
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime) * 0.1;
    }
  });

  const getCharacterDetails = () => {
    switch (name) {
      case 'sofia':
        return {
          color: '#FF69B4', // Pink
          size: 1.2,
          emotion: '😊'
        };
      case 'lucia':
        return {
          color: '#9370DB', // Purple
          size: 1.0,
          emotion: '😄'
        };
      default:
        return {
          color: '#87CEEB',
          size: 1.0,
          emotion: '😀'
        };
    }
  };

  const details = getCharacterDetails();

  return (
    <group position={position}>
      <mesh
        ref={meshRef}
        scale={clicked ? details.size * 1.2 : details.size}
        onClick={() => setClicked(!clicked)}
        onPointerOver={() => setHover(true)}
        onPointerOut={() => setHover(false)}
      >
        {/* Main body */}
        <sphereGeometry args={[1, 16, 16]} />
        <meshStandardMaterial 
          color={hovered ? '#FFD700' : details.color} 
          roughness={0.3}
          metalness={0.1}
        />
        
        {/* Eyes */}
        <mesh position={[0.3, 0.2, 0.7]}>
          <sphereGeometry args={[0.15, 8, 8]} />
          <meshStandardMaterial color="#000000" />
        </mesh>
        <mesh position={[-0.3, 0.2, 0.7]}>
          <sphereGeometry args={[0.15, 8, 8]} />
          <meshStandardMaterial color="#000000" />
        </mesh>
        
        {/* Smile */}
        <mesh position={[0, -0.2, 0.7]} rotation={[0, 0, 0]}>
          <torusGeometry args={[0.3, 0.05, 8, 8, Math.PI]} />
          <meshStandardMaterial color="#000000" />
        </mesh>
      </mesh>
      
      {/* Name label */}
      <mesh position={[0, -1.8, 0]}>
        <planeGeometry args={[2, 0.4]} />
        <meshBasicMaterial color="white" transparent opacity={0.8} />
      </mesh>
    </group>
  );
};

export default SimpleCharacter;
