import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sparkles } from "@react-three/drei";
import { useReducedMotion } from "framer-motion";

function OrbitingCore() {
  const core = useRef(null);
  const group = useRef(null);
  const reduceMotion = useReducedMotion();

  useFrame(({ clock, pointer }) => {
    if (!core.current || !group.current || reduceMotion) return;
    core.current.rotation.y = clock.elapsedTime * 0.18 + pointer.x * 0.12;
    core.current.rotation.x = clock.elapsedTime * 0.12 - pointer.y * 0.1;
    group.current.rotation.z = Math.sin(clock.elapsedTime * 0.22) * 0.12;
  });

  return (
    <group ref={group} position={[1.15, 0.12, 0]}>
      <Float speed={reduceMotion ? 0 : 1.1} rotationIntensity={0.28} floatIntensity={0.42}>
        <mesh ref={core} scale={0.92}>
          <icosahedronGeometry args={[0.8, 5]} />
          <MeshDistortMaterial
            color="#c1f17b"
            emissive="#31451e"
            emissiveIntensity={0.55}
            roughness={0.22}
            metalness={0.32}
            distort={0.24}
            speed={reduceMotion ? 0 : 1.5}
            transparent
            opacity={0.88}
          />
        </mesh>
      </Float>
      <mesh rotation={[0.82, 0.15, -0.5]}>
        <torusGeometry args={[1.16, 0.007, 10, 160]} />
        <meshBasicMaterial color="#c1f17b" transparent opacity={0.72} />
      </mesh>
      <mesh rotation={[1.2, -0.4, 0.7]} scale={1.16}>
        <torusGeometry args={[1.16, 0.004, 8, 160]} />
        <meshBasicMaterial color="#dce8c9" transparent opacity={0.3} />
      </mesh>
      <mesh position={[0.91, 0.64, 0.08]}>
        <sphereGeometry args={[0.055, 20, 20]} />
        <meshBasicMaterial color="#f0ffd7" />
      </mesh>
    </group>
  );
}

export default function OrbitalScene() {
  const reduceMotion = useReducedMotion();

  return (
    <Canvas
      className="hero-canvas"
      aria-hidden="true"
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 5.4], fov: 42 }}
      gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
      fallback={<div className="canvas-fallback" />}
    >
      <ambientLight intensity={1.1} />
      <pointLight position={[2, 2, 3]} color="#c1f17b" intensity={22} />
      <pointLight position={[-3, -2, 1]} color="#759a54" intensity={8} />
      <OrbitingCore />
      <Sparkles
        count={reduceMotion ? 12 : 42}
        scale={[4.8, 5, 2.8]}
        size={2}
        speed={reduceMotion ? 0 : 0.22}
        opacity={0.46}
        color="#d5f5b0"
      />
    </Canvas>
  );
}
