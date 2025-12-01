import React from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stars } from '@react-three/drei';
import { EffectComposer, Bloom, Vignette, Noise } from '@react-three/postprocessing';
import { Galaxy } from './Galaxy';
import { CalculatedResult, FinancialData } from '../types';

interface SceneProps {
  data: FinancialData;
  result: CalculatedResult;
}

export const Scene: React.FC<SceneProps> = ({ data, result }) => {
  return (
    <div className="absolute inset-0 z-0 bg-gradient-to-b from-slate-950 via-[#050510] to-slate-900">
      <Canvas
        camera={{ position: [20, 25, 40], fov: 45 }}
        gl={{ antialias: false, toneMapping: 3 }} // toneMapping: ACESFilmic
        dpr={[1, 2]} // Handle high DPI screens
      >
        <color attach="background" args={['#020617']} />
        
        <OrbitControls 
          enablePan={false} 
          minDistance={10} 
          maxDistance={100} 
          autoRotate={true}
          autoRotateSpeed={0.5}
        />

        {/* Ambient environment */}
        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#4f46e5" />
        <pointLight position={[-10, -10, -10]} intensity={1} color="#f59e0b" />

        {/* The Visualization */}
        <Galaxy 
          totalPrincipal={result.totalPrincipal}
          totalInterest={result.totalInterest}
          interestRate={data.interestRate}
          years={data.years}
        />

        {/* Post Processing for the "Glow" */}
        <EffectComposer disableNormalPass>
          {/* Bloom: Creates the glowing energy effect */}
          <Bloom 
            luminanceThreshold={0.2} 
            mipmapBlur 
            intensity={1.5} 
            radius={0.6}
          />
          <Noise opacity={0.05} />
          <Vignette eskil={false} offset={0.1} darkness={1.1} />
        </EffectComposer>
      </Canvas>
    </div>
  );
};