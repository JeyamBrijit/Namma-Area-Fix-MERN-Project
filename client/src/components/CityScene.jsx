import React, { useMemo } from "react";
import { Canvas } from "@react-three/fiber";
import { Float, OrbitControls, Environment } from "@react-three/drei";

function Building({ position, scale, color }) {
  return (
    <group position={position}>
      <mesh castShadow position={[0, scale[1] / 2, 0]}>
        <boxGeometry args={scale} />
        <meshStandardMaterial color={color} roughness={0.72} />
      </mesh>
      {Array.from({ length: Math.max(2, Math.floor(scale[1] * 1.5)) }).map(
        (_, i) => (
          <mesh key={i} position={[0, 0.7 + i * 0.62, scale[2] / 2 + 0.006]}>
            <boxGeometry args={[scale[0] * 0.66, 0.2, 0.025]} />
            <meshStandardMaterial
              color="#d8f4e7"
              emissive="#8be2bf"
              emissiveIntensity={0.22}
            />
          </mesh>
        ),
      )}
    </group>
  );
}
function Tree({ position }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.32, 0]}>
        <cylinderGeometry args={[0.07, 0.1, 0.65, 7]} />
        <meshStandardMaterial color="#8b5e3c" />
      </mesh>
      <mesh position={[0, 0.86, 0]}>
        <icosahedronGeometry args={[0.48, 1]} />
        <meshStandardMaterial color="#27875c" roughness={1} />
      </mesh>
      <mesh position={[0.25, 1.02, 0.1]}>
        <icosahedronGeometry args={[0.3, 1]} />
        <meshStandardMaterial color="#48a66d" roughness={1} />
      </mesh>
    </group>
  );
}
function Scene() {
  const buildings = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => ({
        position: [((i % 7) - 3) * 1.5, 0, (Math.floor(i / 7) - 0.5) * 2.5],
        scale: [0.75, 0.9 + ((i * 7) % 5) * 0.48, 0.7],
        color: ["#d9e8e3", "#c7dce0", "#e6e2d2", "#c5d9cd"][i % 4],
      })),
    [],
  );
  return (
    <>
      <ambientLight intensity={1.4} />
      <directionalLight position={[5, 9, 5]} intensity={2} castShadow />
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.04, 0]}
        receiveShadow
      >
        <planeGeometry args={[30, 18]} />
        <meshStandardMaterial color="#b7d9c4" />
      </mesh>
      {buildings.map((b, i) => (
        <Building key={i} {...b} />
      ))}
      {Array.from({ length: 10 }, (_, i) => (
        <Tree
          key={i}
          position={[
            ((i % 5) - 2) * 2.6,
            0.02,
            (Math.floor(i / 5) - 0.5) * 4.2,
          ]}
        />
      ))}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, 0]}>
        <planeGeometry args={[2.5, 18]} />
        <meshStandardMaterial color="#687d7a" />
      </mesh>
      <Float speed={1.5} floatIntensity={0.25}>
        <group position={[0, 3.7, 0]}>
          <mesh>
            <sphereGeometry args={[0.18, 20, 20]} />
            <meshStandardMaterial
              color="#ffb34d"
              emissive="#ff9b37"
              emissiveIntensity={1.3}
            />
          </mesh>
        </group>
      </Float>
      <Environment preset="city" />
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        minPolarAngle={0.85}
        maxPolarAngle={1.5}
        autoRotate
        autoRotateSpeed={0.35}
      />
    </>
  );
}
export default function CityScene() {
  return (
    <div className="city-canvas">
      <Canvas shadows camera={{ position: [8, 8, 11], fov: 42 }}>
        <Scene />
      </Canvas>
      <div className="scene-tag">
        <span className="live-dot" /> A greener tomorrow, together
      </div>
    </div>
  );
}
