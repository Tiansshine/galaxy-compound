import React, { useRef, useMemo, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface GalaxyProps {
  totalPrincipal: number;
  totalInterest: number;
  interestRate: number;
  years: number;
}

export const Galaxy: React.FC<GalaxyProps> = ({
  totalPrincipal,
  totalInterest,
  interestRate,
  years,
}) => {
  const principalRef = useRef<THREE.Points>(null);
  const interestRef = useRef<THREE.Points>(null);
  const groupRef = useRef<THREE.Group>(null);

  // Constants to map money to particles
  // We use a logarithmic scaling or divisor to keep particle count sane but visually representative
  const PARTICLE_DIVISOR = 1000; // $1000 = 1 particle
  const MAX_PARTICLES_PRINCIPAL = 15000;
  const MAX_PARTICLES_INTEREST = 40000;

  // Generate Geometry Data only once (Buffers)
  // We allocate maximum buffers and then use `drawRange` to control visibility
  const { principalGeo, interestGeo } = useMemo(() => {
    // --- Principal Geometry (Core Cluster) ---
    const pPositions = new Float32Array(MAX_PARTICLES_PRINCIPAL * 3);
    const pColors = new Float32Array(MAX_PARTICLES_PRINCIPAL * 3);
    const colorCore = new THREE.Color('#22d3ee'); // Cyan-400
    const colorInner = new THREE.Color('#3b82f6'); // Blue-500

    for (let i = 0; i < MAX_PARTICLES_PRINCIPAL; i++) {
      // Spherical distribution for stability
      const r = Math.random() * 8 + Math.random(); // Dense core
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos((Math.random() * 2) - 1);
      
      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = (r * Math.sin(phi) * Math.sin(theta)) * 0.3; // Flattened slightly
      const z = r * Math.cos(phi);

      pPositions[i * 3] = x;
      pPositions[i * 3 + 1] = y;
      pPositions[i * 3 + 2] = z;

      // Color variation
      const mixedColor = colorCore.clone().lerp(colorInner, Math.random());
      pColors[i * 3] = mixedColor.r;
      pColors[i * 3 + 1] = mixedColor.g;
      pColors[i * 3 + 2] = mixedColor.b;
    }

    // --- Interest Geometry (Spiral Arms) ---
    const iPositions = new Float32Array(MAX_PARTICLES_INTEREST * 3);
    const iColors = new Float32Array(MAX_PARTICLES_INTEREST * 3);
    const colorGold = new THREE.Color('#fbbf24'); // Amber-400
    const colorHot = new THREE.Color('#f59e0b'); // Amber-500
    const colorRed = new THREE.Color('#ef4444'); // Red-500 (Heat)

    for (let i = 0; i < MAX_PARTICLES_INTEREST; i++) {
      // Spiral distribution
      // Radius increases with index to allow "growing" outward by increasing drawRange
      const progress = i / MAX_PARTICLES_INTEREST; 
      
      // Spiral arms parameters
      const arms = 3;
      const spin = progress * 15; // How many turns
      const angle = spin + (Math.PI * 2 * (i % arms)) / arms;
      
      // Radius expands outward. 
      // We start slightly outside the core (r=5) and go out to r=100
      const radius = 5 + Math.pow(progress, 0.8) * 80; 
      
      // Add some randomness/spread to the arms
      const randomOffset = Math.pow(Math.random(), 3) * (radius * 0.2); 
      
      const x = Math.cos(angle) * (radius + randomOffset);
      const z = Math.sin(angle) * (radius + randomOffset);
      // Vertical spread increases with radius (disk gets thicker at edges)
      const y = (Math.random() - 0.5) * (Math.pow(progress, 0.5) * 10);

      iPositions[i * 3] = x;
      iPositions[i * 3 + 1] = y;
      iPositions[i * 3 + 2] = z;

      // Color based on distance/heat
      // Inner interest is hot (red/orange), outer is pure gold
      const colorMix = colorGold.clone();
      if (progress < 0.2) colorMix.lerp(colorRed, 0.5);
      else colorMix.lerp(colorHot, Math.random() * 0.5);

      iColors[i * 3] = colorMix.r;
      iColors[i * 3 + 1] = colorMix.g;
      iColors[i * 3 + 2] = colorMix.b;
    }

    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    pGeo.setAttribute('color', new THREE.BufferAttribute(pColors, 3));

    const iGeo = new THREE.BufferGeometry();
    iGeo.setAttribute('position', new THREE.BufferAttribute(iPositions, 3));
    iGeo.setAttribute('color', new THREE.BufferAttribute(iColors, 3));

    return { principalGeo: pGeo, interestGeo: iGeo };
  }, []);

  // Update visible particle count based on financial data
  useEffect(() => {
    if (principalRef.current && interestRef.current) {
      // Calculate target particle counts
      const targetPCount = Math.min(Math.floor(totalPrincipal / PARTICLE_DIVISOR), MAX_PARTICLES_PRINCIPAL);
      // For interest, we want it to look dense, maybe scale slightly differently or use same divisor
      const targetICount = Math.min(Math.floor(totalInterest / PARTICLE_DIVISOR), MAX_PARTICLES_INTEREST);

      // Smoothly animated transition would be nice, but setting drawRange is instant and effective for this inputs
      // We ensure at least some particles are shown if value > 0
      principalRef.current.geometry.setDrawRange(0, Math.max(targetPCount, 100)); 
      interestRef.current.geometry.setDrawRange(0, Math.max(targetICount, 0));
    }
  }, [totalPrincipal, totalInterest]);


  // Animation Loop
  useFrame((state, delta) => {
    if (groupRef.current) {
      // Rotation speed depends on interest rate. Higher rate = faster, more volatile spin.
      const speed = 0.05 + (interestRate / 100) * 0.5;
      groupRef.current.rotation.y -= speed * delta;
    }
    
    // Optional: Pulse effect for interest particles
    if (interestRef.current) {
        // Subtle vertical breathing
        interestRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.5;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Core (Principal) */}
      <points ref={principalRef} geometry={principalGeo}>
        <pointsMaterial
          size={0.4}
          vertexColors
          transparent
          opacity={0.8}
          sizeAttenuation={true}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>

      {/* Galaxy Arms (Interest) */}
      <points ref={interestRef} geometry={interestGeo}>
        <pointsMaterial
          size={0.5} // Gold particles slightly larger/brighter
          vertexColors
          transparent
          opacity={0.9}
          sizeAttenuation={true}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>
    </group>
  );
};