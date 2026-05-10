import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial, Float, Stars, PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';

function RotatingGlobe() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.002;
    }
  });

  return (
    <group>
      <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
        <mesh ref={meshRef}>
          <sphereGeometry args={[2.5, 64, 64]} />
          <meshStandardMaterial
            color="#1e293b"
            wireframe
            transparent
            opacity={0.3}
          />
        </mesh>
        
        {/* Core glow */}
        <Sphere args={[2.4, 64, 64]}>
          <meshBasicMaterial color="#0ea5e9" transparent opacity={0.05} />
        </Sphere>
      </Float>

      {/* Flight paths (Simplified as animated circles/arcs) */}
      {[...Array(5)].map((_, i) => (
        <group key={i} rotation={[Math.random() * Math.PI, Math.random() * Math.PI, 0]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[2.6, 0.005, 16, 100]} />
            <meshBasicMaterial color="#38bdf8" transparent opacity={0.2} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

export default function Globe() {
  return (
    <div className="w-full h-full min-h-[500px]">
      <Canvas>
        <PerspectiveCamera makeDefault position={[0, 0, 8]} />
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#3b82f6" />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#8b5cf6" />
        
        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
        
        <RotatingGlobe />
      </Canvas>
    </div>
  );
}
