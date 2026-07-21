"use client";

import { Suspense, useMemo, useRef } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float } from "@react-three/drei";

interface Hero3DProps {
  /** Mutable ref (not React state) written by GSAP ScrollTrigger every scroll tick —
   * read here every frame so the 3D scene never triggers a React re-render. */
  progressRef: { current: number };
  className?: string;
}

const PARTICLE_COUNT = 60;

function JarScene({ progressRef }: { progressRef: { current: number } }) {
  const groupRef = useRef<THREE.Group>(null);
  const lidRef = useRef<THREE.Mesh>(null);
  const particlesRef = useRef<THREE.Points>(null);
  const { camera, pointer } = useThree();

  // Powder particles: start clustered just inside the jar mouth, disperse outward/up
  // into a loose "splash" cloud as scroll progress advances through the lid-open beat.
  const basePositions = useMemo(() => {
    const arr = new Float32Array(PARTICLE_COUNT * 3);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const angle = Math.random() * Math.PI * 2;
      const r = Math.random() * 0.5;
      arr[i * 3] = Math.cos(angle) * r;
      arr[i * 3 + 1] = 0.9 + Math.random() * 0.2;
      arr[i * 3 + 2] = Math.sin(angle) * r;
    }
    return arr;
  }, []);

  const targetPositions = useMemo(() => {
    const arr = new Float32Array(PARTICLE_COUNT * 3);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const angle = Math.random() * Math.PI * 2;
      const r = 1.2 + Math.random() * 1.6;
      arr[i * 3] = Math.cos(angle) * r;
      arr[i * 3 + 1] = 1.4 + Math.random() * 1.8;
      arr[i * 3 + 2] = Math.sin(angle) * r * 0.6;
    }
    return arr;
  }, []);

  useFrame((_, delta) => {
    const progress = progressRef.current;

    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.15;
    }

    // Lid lifts off across the first 30% of the scroll range.
    const lidT = THREE.MathUtils.clamp(progress / 0.3, 0, 1);
    if (lidRef.current) {
      lidRef.current.position.y = 1.05 + lidT * 0.7;
      lidRef.current.rotation.z = lidT * 0.4;
    }

    // Particles emerge + disperse from 25%-70%, then fade out toward 100%.
    const emergeT = THREE.MathUtils.clamp((progress - 0.25) / 0.45, 0, 1);
    const fadeT = THREE.MathUtils.clamp((progress - 0.7) / 0.3, 0, 1);
    if (particlesRef.current) {
      const posAttr = particlesRef.current.geometry.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const bx = basePositions[i * 3];
        const by = basePositions[i * 3 + 1];
        const bz = basePositions[i * 3 + 2];
        const tx = targetPositions[i * 3];
        const ty = targetPositions[i * 3 + 1];
        const tz = targetPositions[i * 3 + 2];
        posAttr.setXYZ(i, bx + (tx - bx) * emergeT, by + (ty - by) * emergeT, bz + (tz - bz) * emergeT);
      }
      posAttr.needsUpdate = true;
      const material = particlesRef.current.material as THREE.PointsMaterial;
      material.opacity = emergeT * (1 - fadeT) * 0.85;
    }

    // Camera dolly-in on scroll, plus a soft mouse-parallax lerp.
    const targetZ = 6 - progress * 1.8;
    camera.position.z += (targetZ - camera.position.z) * 0.08;
    camera.position.x += (pointer.x * 0.4 - camera.position.x) * 0.05;
    camera.position.y += (pointer.y * 0.25 - camera.position.y) * 0.05;
    camera.lookAt(0, 0.4, 0);
  });

  return (
    <Float speed={1.2} rotationIntensity={0.15} floatIntensity={0.6}>
      <group ref={groupRef} position={[0, -0.3, 0]}>
        {/* Jar body */}
        <mesh>
          <cylinderGeometry args={[0.85, 0.95, 1.9, 48]} />
          <meshStandardMaterial color="#F2EBDD" roughness={0.55} metalness={0.05} />
        </mesh>
        {/* Label band */}
        <mesh position={[0, -0.1, 0]}>
          <cylinderGeometry args={[0.87, 0.87, 0.6, 48]} />
          <meshStandardMaterial color="#815900" roughness={0.5} />
        </mesh>
        {/* Lid — the part that lifts off on scroll */}
        <mesh ref={lidRef} position={[0, 1.05, 0]}>
          <cylinderGeometry args={[0.98, 0.98, 0.32, 48]} />
          <meshStandardMaterial color="#CC7722" roughness={0.35} metalness={0.15} />
        </mesh>
        {/* Powder particles — primary brand color only, per the "golden" requirement */}
        <points ref={particlesRef}>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[basePositions, 3]} />
          </bufferGeometry>
          <pointsMaterial
            color="#CC7722"
            size={0.05}
            transparent
            opacity={0}
            sizeAttenuation
            depthWrite={false}
          />
        </points>
      </group>
    </Float>
  );
}

/**
 * Procedural 3D jar (no external model — built from primitives) driven entirely by
 * `progressRef`. Mounted client-only via next/dynamic in Hero.tsx (Canvas can't SSR).
 */
export function Hero3D({ progressRef, className }: Hero3DProps) {
  return (
    <div className={className}>
      <Canvas camera={{ position: [0, 0, 6], fov: 35 }} dpr={[1, 2]} gl={{ antialias: true, alpha: true }}>
        <ambientLight intensity={0.8} color="#F2EBDD" />
        <directionalLight position={[3, 4, 2]} intensity={1.3} color="#CC7722" />
        <directionalLight position={[-3, -2, -2]} intensity={0.4} color="#815900" />
        <Suspense fallback={null}>
          <JarScene progressRef={progressRef} />
        </Suspense>
      </Canvas>
    </div>
  );
}
