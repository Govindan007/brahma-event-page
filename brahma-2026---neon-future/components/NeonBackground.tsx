import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Grid, Sparkles, Stars } from '@react-three/drei';
import * as THREE from 'three';

const MovingGrid = () => {
  const gridRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (gridRef.current) {
      // Rotate slightly for dynamic feel
      gridRef.current.position.z = (state.clock.getElapsedTime() * 0.5) % 1;
    }
  });

  return (
    <group ref={gridRef} position={[0, -2, 0]}>
      <Grid
        renderOrder={-1}
        position={[0, 0, 0]}
        infiniteGrid
        cellSize={0.6}
        sectionSize={3}
        alphaMap={null}
        sectionColor={new THREE.Color('#ff4500')} // Orange
        cellColor={new THREE.Color('#dc143c')} // Crimson
        fadeDistance={30}
        fadeStrength={1.5}
      />
    </group>
  );
};

const EmberParticles = () => {
  return (
    <Sparkles
      count={200}
      scale={12}
      size={4}
      speed={0.4}
      opacity={0.8}
      color="#ffff00" // Yellow sparks
      position={[0, 0, -5]}
    />
  );
};

export const NeonBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none bg-neon-dark">
      <Canvas camera={{ position: [0, 2, 10], fov: 45 }}>
        <fog attach="fog" args={['#050505', 5, 40]} />
        <ambientLight intensity={0.5} />
        <MovingGrid />
        <EmberParticles />
        <Stars radius={100} depth={50} count={1000} factor={4} saturation={0} fade speed={1} />
      </Canvas>
      {/* Vignette Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black opacity-80" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_#000000_100%)] opacity-60" />
    </div>
  );
};