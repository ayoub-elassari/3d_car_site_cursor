"use client";

import { Canvas } from "@react-three/fiber";
import { Environment, Float, OrbitControls, RoundedBox } from "@react-three/drei";

function StylizedCar({ color }: { color: string }) {
  return (
    <Float speed={1.5} rotationIntensity={0.28} floatIntensity={0.45}>
      <group>
        <RoundedBox args={[2.8, 0.55, 1.2]} radius={0.2}>
          <meshStandardMaterial color={color} metalness={0.8} roughness={0.15} />
        </RoundedBox>
        <mesh position={[0, 0.45, 0]} scale={[1.4, 0.42, 1.05]}>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color={color} metalness={0.7} roughness={0.2} />
        </mesh>
        {[-0.92, 0.92].map((x) =>
          [-0.58, 0.58].map((z) => (
            <mesh key={`${x}-${z}`} position={[x, -0.36, z]}>
              <cylinderGeometry args={[0.22, 0.22, 0.15, 32]} />
              <meshStandardMaterial color="#0b1220" metalness={0.4} roughness={0.5} />
            </mesh>
          )),
        )}
      </group>
    </Float>
  );
}

export function CarCanvas({ color = "#38bdf8", controls = false }: { color?: string; controls?: boolean }) {
  return (
    <Canvas camera={{ position: [3.2, 2, 4], fov: 35 }}>
      <ambientLight intensity={0.8} />
      <spotLight position={[6, 6, 6]} intensity={1.2} />
      <StylizedCar color={color} />
      <Environment preset="city" />
      <OrbitControls
        autoRotate={!controls}
        autoRotateSpeed={1.4}
        enablePan={false}
        maxDistance={6}
        minDistance={2.5}
        enableZoom={controls}
      />
    </Canvas>
  );
}
