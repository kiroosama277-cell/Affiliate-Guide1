"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { Stars, Sparkles, Float } from "@react-three/drei";
import { useRef, useMemo, Suspense } from "react";
import type { Mesh, Group } from "three";
import * as THREE from "three";

/* A few floating decorative planet-like spheres that drift in 3D */
function FloatingPlanets() {
  const group = useRef<Group>(null);
  const planets = useMemo(
    () =>
      Array.from({ length: 6 }).map((_, i) => ({
        position: [
          (Math.random() - 0.5) * 18,
          (Math.random() - 0.5) * 10,
          (Math.random() - 0.5) * 8 - 2,
        ] as [number, number, number],
        color: [
          "#7C3AED",
          "#06B6D4",
          "#F59E0B",
          "#EC4899",
          "#10B981",
          "#3B82F6",
        ][i],
        size: 0.3 + Math.random() * 0.5,
        speed: 0.3 + Math.random() * 0.6,
      })),
    []
  );

  useFrame((state) => {
    if (!group.current) return;
    group.current.rotation.y = state.clock.elapsedTime * 0.02;
    group.current.children.forEach((c, i) => {
      const m = c as Mesh;
      m.position.y =
        planets[i].position[1] +
        Math.sin(state.clock.elapsedTime * planets[i].speed + i) * 0.5;
    });
  });

  return (
    <group ref={group}>
      {planets.map((p, i) => (
        <mesh key={i} position={p.position}>
          <sphereGeometry args={[p.size, 32, 32]} />
          <meshStandardMaterial
            color={p.color}
            emissive={p.color}
            emissiveIntensity={0.4}
            roughness={0.4}
            metalness={0.6}
          />
        </mesh>
      ))}
    </group>
  );
}

/* Slow rotating nebula-ish glow torus */
function NebulaRing() {
  const ref = useRef<Mesh>(null);
  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.z += delta * 0.05;
      ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.2;
    }
  });
  return (
    <mesh ref={ref} position={[0, 0, -4]}>
      <torusGeometry args={[6, 0.05, 16, 100]} />
      <meshBasicMaterial color="#8B5CF6" transparent opacity={0.3} />
    </mesh>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight position={[10, 10, 10]} intensity={0.6} color="#F59E0B" />
      <pointLight position={[-10, -5, -5]} intensity={0.4} color="#06B6D4" />
      <Stars
        radius={50}
        depth={50}
        count={3000}
        factor={4}
        saturation={0.5}
        fade
        speed={0.6}
      />
      <Sparkles
        count={80}
        scale={12}
        size={3}
        speed={0.3}
        opacity={0.6}
        color="#FCD34D"
      />
      <FloatingPlanets />
      <NebulaRing />
    </>
  );
}

interface Props {
  /** Reduces star count + planet count on small screens for perf */
  reduced?: boolean;
}

export function SpaceBackground({ reduced }: Props) {
  return (
    <div className="fixed inset-0 -z-10 pointer-events-none">
      {/* Aurora gradient blobs (CSS) */}
      <div
        className="aurora-blob"
        style={{
          width: 600,
          height: 600,
          background: "#7C3AED",
          top: "-15%",
          left: "-10%",
          animation: "float1 18s ease-in-out infinite",
        }}
      />
      <div
        className="aurora-blob"
        style={{
          width: 500,
          height: 500,
          background: "#06B6D4",
          bottom: "-15%",
          right: "-10%",
          animation: "float2 22s ease-in-out infinite",
        }}
      />
      <div
        className="aurora-blob"
        style={{
          width: 400,
          height: 400,
          background: "#F59E0B",
          top: "40%",
          left: "60%",
          opacity: 0.25,
          animation: "float3 26s ease-in-out infinite",
        }}
      />

      {/* Three.js layer */}
      <Canvas
        dpr={reduced ? [1, 1.5] : [1, 2]}
        camera={{ position: [0, 0, 6], fov: 60 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        style={{ background: "transparent" }}
      >
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>

      {/* Grid overlay */}
      <div className="absolute inset-0 bg-grid-space opacity-40" />

      {/* Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 30%, oklch(0.07 0.02 280 / 0.6) 100%)",
        }}
      />

      <style jsx global>{`
        @keyframes float1 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(40px, 60px) scale(1.15); }
        }
        @keyframes float2 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(-50px, -40px) scale(1.1); }
        }
        @keyframes float3 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(30px, -50px) scale(1.2); }
        }
      `}</style>
    </div>
  );
}
