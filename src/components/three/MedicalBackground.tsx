import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Sphere, Float, Text3D } from "@react-three/drei";
import * as THREE from "three";

function FloatingMolecule({ position }: { position: [number, number, number] }) {
  const ref = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.x += 0.02;
      ref.current.rotation.y += 0.015;
      ref.current.rotation.z += 0.005;
      ref.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 2 + position[0]) * 0.8;
      ref.current.position.x = position[0] + Math.cos(state.clock.elapsedTime * 1.5 + position[1]) * 0.3;
      ref.current.scale.setScalar(1 + Math.sin(state.clock.elapsedTime * 3 + position[2]) * 0.2);
    }
  });

  return (
    <group ref={ref} position={position}>
      <Float speed={2} rotationIntensity={1} floatIntensity={0.5}>
        <Sphere args={[0.1, 16, 16]}>
          <meshStandardMaterial color="#3B82F6" transparent opacity={0.6} />
        </Sphere>
        {/* Molecule bonds */}
        <mesh position={[0.2, 0, 0]}>
          <cylinderGeometry args={[0.02, 0.02, 0.2]} />
          <meshStandardMaterial color="#10B981" />
        </mesh>
        <Sphere args={[0.08, 16, 16]} position={[0.4, 0, 0]}>
          <meshStandardMaterial color="#10B981" transparent opacity={0.7} />
        </Sphere>
      </Float>
    </group>
  );
}

function HeartbeatLine() {
  const ref = useRef<THREE.Mesh>(null);
  const points = useMemo(() => {
    const heartbeatPoints = [];
    for (let i = 0; i < 100; i++) {
      const x = (i / 100) * 10 - 5;
      let y = 0;
      
      // Create heartbeat pattern
      if (i > 20 && i < 25) y = 0.5;
      else if (i > 25 && i < 30) y = -0.3;
      else if (i > 30 && i < 35) y = 1.2;
      else if (i > 35 && i < 40) y = -0.8;
      else if (i > 40 && i < 45) y = 0.3;
      else if (i > 60 && i < 65) y = 0.3;
      else if (i > 65 && i < 70) y = -0.2;
      else if (i > 70 && i < 75) y = 0.8;
      else if (i > 75 && i < 80) y = -0.5;
      
      heartbeatPoints.push(new THREE.Vector3(x, y, 0));
    }
    return heartbeatPoints;
  }, []);

  const geometry = useMemo(() => {
    const geom = new THREE.BufferGeometry().setFromPoints(points);
    return geom;
  }, [points]);

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.8) * 0.15;
      ref.current.position.x = Math.sin(state.clock.elapsedTime * 0.3) * 1;
      ref.current.position.y = Math.cos(state.clock.elapsedTime * 0.4) * 0.5;
    }
  });

  return (
    <mesh ref={ref}>
      <primitive object={geometry} />
      <lineBasicMaterial color="#06B6D4" linewidth={3} />
    </mesh>
  );
}

function DNAHelix() {
  const ref = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y += 0.008;
      ref.current.rotation.x += 0.003;
      ref.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.5;
    }
  });

  const helixPoints = useMemo(() => {
    const points1 = [];
    const points2 = [];
    
    for (let i = 0; i < 50; i++) {
      const angle = (i / 50) * Math.PI * 4;
      const y = (i / 50) * 4 - 2;
      
      points1.push(new THREE.Vector3(
        Math.cos(angle) * 0.5,
        y,
        Math.sin(angle) * 0.5
      ));
      
      points2.push(new THREE.Vector3(
        Math.cos(angle + Math.PI) * 0.5,
        y,
        Math.sin(angle + Math.PI) * 0.5
      ));
    }
    
    return { points1, points2 };
  }, []);

  return (
    <group ref={ref} position={[3, 0, -2]}>
      <Float speed={1} rotationIntensity={0.5} floatIntensity={1}>
        {/* DNA Strand 1 */}
        <mesh>
          <primitive object={new THREE.BufferGeometry().setFromPoints(helixPoints.points1)} />
          <lineBasicMaterial color="#EC4899" linewidth={2} />
        </mesh>
        {/* DNA Strand 2 */}
        <mesh>
          <primitive object={new THREE.BufferGeometry().setFromPoints(helixPoints.points2)} />
          <lineBasicMaterial color="#8B5CF6" linewidth={2} />
        </mesh>
        {/* Cross connections */}
        {helixPoints.points1.map((point, index) => (
          index % 3 === 0 && (
            <mesh key={index} position={[0, point.y, 0]}>
              <cylinderGeometry args={[0.02, 0.02, 1]} />
              <meshStandardMaterial color="#F59E0B" transparent opacity={0.7} />
            </mesh>
          )
        ))}
      </Float>
    </group>
  );
}

function Scene() {
  const molecules = useMemo(() => {
    return Array.from({ length: 15 }, (_, i) => ({
      position: [
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 10,
        (Math.random() - 0.5) * 10,
      ] as [number, number, number],
      key: i,
    }));
  }, []);

  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.4} />
      <pointLight position={[10, 10, 10]} intensity={0.8} color="#3B82F6" />
      <pointLight position={[-10, -10, -5]} intensity={0.5} color="#10B981" />
      
      {/* Floating molecules */}
      {molecules.map((molecule) => (
        <FloatingMolecule key={molecule.key} position={molecule.position} />
      ))}
      
      {/* Heartbeat line */}
      <HeartbeatLine />
      
      {/* DNA Helix */}
      <DNAHelix />
      
      {/* Medical symbols */}
      <Float speed={1} rotationIntensity={0.2} floatIntensity={0.5}>
        <mesh position={[-4, 2, -1]}>
          <torusGeometry args={[0.5, 0.1, 16, 32]} />
          <meshStandardMaterial color="#06B6D4" transparent opacity={0.7} />
        </mesh>
      </Float>
      
      <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.7}>
        <mesh position={[4, -2, 1]}>
          <octahedronGeometry args={[0.3]} />
          <meshStandardMaterial color="#EC4899" transparent opacity={0.8} />
        </mesh>
      </Float>
    </>
  );
}

export function MedicalBackground() {
  return (
    <div className="fixed inset-0 -z-10">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 60 }}
        className="w-full h-full"
      >
        <Scene />
      </Canvas>
    </div>
  );
}