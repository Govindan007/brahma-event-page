import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Image, useCursor } from '@react-three/drei';
import * as THREE from 'three';

interface HolographicPosterProps {
  imageUrl: string;
}

const PosterMesh: React.FC<{ imageUrl: string }> = ({ imageUrl }) => {
  const ref = useRef<THREE.Mesh>(null);
  const [hovered, setHover] = useState(false);
  
  useCursor(hovered);

  useFrame((state, delta) => {
    if (ref.current) {
      // Gentle floating animation
      ref.current.position.y = Math.sin(state.clock.elapsedTime) * 0.1;
      
      // Tilt effect based on mouse position (normalized)
      const mouseX = state.mouse.x;
      const mouseY = state.mouse.y;
      
      if (hovered) {
         ref.current.rotation.x = THREE.MathUtils.lerp(ref.current.rotation.x, -mouseY * 0.4, 0.1);
         ref.current.rotation.y = THREE.MathUtils.lerp(ref.current.rotation.y, mouseX * 0.4, 0.1);
      } else {
         ref.current.rotation.x = THREE.MathUtils.lerp(ref.current.rotation.x, 0, 0.1);
         ref.current.rotation.y = THREE.MathUtils.lerp(ref.current.rotation.y, 0, 0.1);
      }
    }
  });

  return (
    <Image
      ref={ref}
      url={imageUrl}
      transparent
      scale={[3, 4, 1]}
      position={[0, 0, 0]}
      onPointerOver={() => setHover(true)}
      onPointerOut={() => setHover(false)}
      color={hovered ? '#ffdddd' : '#ffffff'} // Slight tint on hover
    />
  );
};

export const HolographicPoster: React.FC<HolographicPosterProps> = ({ imageUrl }) => {
  return (
    <div className="w-full h-[400px] md:h-[500px] relative rounded-xl overflow-hidden border border-neon-red/30 shadow-neon-red bg-black/50 backdrop-blur-sm">
      <div className="absolute inset-0 z-10 pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
      <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
        <ambientLight intensity={1} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#ff4500" />
        <PosterMesh imageUrl={imageUrl} />
      </Canvas>
      
      {/* Decorative HUD Elements */}
      <div className="absolute top-4 left-4 w-2 h-2 bg-neon-yellow animate-pulse"></div>
      <div className="absolute top-4 right-4 w-20 h-[1px] bg-neon-red"></div>
      <div className="absolute bottom-4 right-4 text-[10px] text-neon-orange font-mono tracking-widest">SYS.VISUAL.LOADED</div>
    </div>
  );
};