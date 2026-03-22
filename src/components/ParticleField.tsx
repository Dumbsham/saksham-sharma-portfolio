"use client";
import { useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const PARTICLE_COUNT = 80;
const MAX_DISTANCE = 3.0;
const MAX_CONNECTIONS = 200;

function Particles() {
  const pointsRef = useRef<THREE.Points>(null);
  const linesRef = useRef<THREE.LineSegments>(null);
  const { mouse } = useThree();

  const positions = useMemo(() => {
    const pos = new Float32Array(PARTICLE_COUNT * 3);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      pos[i * 3]     = (Math.random() - 0.5) * 18;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 18;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }
    return pos;
  }, []);

  const particleColors = useMemo(() => {
    const col = new Float32Array(PARTICLE_COUNT * 3);
    const c1 = new THREE.Color("#FF6B2B");
    const c2 = new THREE.Color("#FF9500");
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const c = Math.random() > 0.5 ? c1 : c2;
      col[i * 3]     = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return col;
  }, []);

  // Pre-allocate line buffers ONCE — never recreate them
  const linePositions = useMemo(
    () => new Float32Array(MAX_CONNECTIONS * 6),
    []
  );
  const lineColors = useMemo(
    () => new Float32Array(MAX_CONNECTIONS * 6),
    []
  );

  useFrame((_, delta) => {
    if (!pointsRef.current || !linesRef.current) return;

    const rot = delta * 0.15;
    pointsRef.current.rotation.y += rot;
    pointsRef.current.rotation.x += rot * 0.5;
    linesRef.current.rotation.y += rot;
    linesRef.current.rotation.x += rot * 0.5;

    // Mouse parallax
    const tx = mouse.x * 1.5;
    const ty = mouse.y * 1.5;
    pointsRef.current.position.x +=
      (tx - pointsRef.current.position.x) * 0.03;
    pointsRef.current.position.y +=
      (ty - pointsRef.current.position.y) * 0.03;
    linesRef.current.position.x +=
      (tx - linesRef.current.position.x) * 0.03;
    linesRef.current.position.y +=
      (ty - linesRef.current.position.y) * 0.03;

    // Connection lines — capped at MAX_CONNECTIONS
    const pos = positions;
    let count = 0;

    outer: for (let i = 0; i < PARTICLE_COUNT; i++) {
      for (let j = i + 1; j < PARTICLE_COUNT; j++) {
        if (count >= MAX_CONNECTIONS) break outer;

        const dx = pos[i * 3]     - pos[j * 3];
        const dy = pos[i * 3 + 1] - pos[j * 3 + 1];
        const dz = pos[i * 3 + 2] - pos[j * 3 + 2];
        const distSq = dx * dx + dy * dy + dz * dz;

        if (distSq < MAX_DISTANCE * MAX_DISTANCE) {
          const base = count * 6;

          linePositions[base]     = pos[i * 3];
          linePositions[base + 1] = pos[i * 3 + 1];
          linePositions[base + 2] = pos[i * 3 + 2];
          linePositions[base + 3] = pos[j * 3];
          linePositions[base + 4] = pos[j * 3 + 1];
          linePositions[base + 5] = pos[j * 3 + 2];

          const alpha = 1.0 - Math.sqrt(distSq) / MAX_DISTANCE;
          lineColors[base]     = particleColors[i * 3];
          lineColors[base + 1] = particleColors[i * 3 + 1];
          lineColors[base + 2] = particleColors[i * 3 + 2];
          lineColors[base + 3] = particleColors[j * 3] * alpha;
          lineColors[base + 4] = particleColors[j * 3 + 1] * alpha;
          lineColors[base + 5] = particleColors[j * 3 + 2] * alpha;

          count++;
        }
      }
    }

    const geo = linesRef.current.geometry;
    const posAttr = geo.attributes.position as THREE.BufferAttribute;
    const colAttr = geo.attributes.color as THREE.BufferAttribute;

    posAttr.array = linePositions;
    posAttr.needsUpdate = true;
    colAttr.array = lineColors;
    colAttr.needsUpdate = true;

    geo.setDrawRange(0, count * 2);
  });

  return (
    <>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
          />
          <bufferAttribute
            attach="attributes-color"
            args={[particleColors, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.07}
          vertexColors
          transparent
          opacity={0.85}
          sizeAttenuation
        />
      </points>

      <lineSegments ref={linesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[linePositions, 3]}
          />
          <bufferAttribute
            attach="attributes-color"
            args={[lineColors, 3]}
          />
        </bufferGeometry>
        <lineBasicMaterial vertexColors transparent depthWrite={false} />
      </lineSegments>
    </>
  );
}

export default function ParticleField() {
  return (
    <div className="absolute inset-0 w-full h-full -z-10">
      <Canvas
        camera={{ position: [0, 0, 10], fov: 60 }}
        dpr={[1, 1.5]}
        performance={{ min: 0.5 }}
        gl={{ antialias: false, powerPreference: "high-performance" }}
      >
        <Particles />
      </Canvas>
    </div>
  );
}