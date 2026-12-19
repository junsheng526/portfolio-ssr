"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

interface LatticeProps {
  isMobile: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  scrollRef: React.MutableRefObject<number>;
}

function MicroFrontendLattice({ isMobile, pointerRef, scrollRef }: LatticeProps) {
  const groupRef = useRef<THREE.Group>(null);
  const innerCoreRef = useRef<THREE.Mesh>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const particlesRef = useRef<THREE.Points>(null);
  const { camera } = useThree();

  // Procedural Fibonacci sphere nodes representing modular micro-frontends
  const { nodePositions, linePositions, particlePositions } = useMemo(() => {
    const nodeCount = isMobile ? 14 : 24;
    const radius = isMobile ? 1.85 : 2.25;
    const nodes: THREE.Vector3[] = [];

    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < nodeCount; i++) {
      const y = 1 - (i / (nodeCount - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      const jitter = 0.92 + ((i * 37) % 17) / 85;
      nodes.push(
        new THREE.Vector3(
          Math.cos(theta) * r * radius * jitter,
          y * radius * jitter,
          Math.sin(theta) * r * radius * jitter
        )
      );
    }

    // Connect nearby nodes + connect select nodes to the central core
    const segments: number[] = [];
    const maxDist = isMobile ? 1.85 : 2.05;
    for (let i = 0; i < nodes.length; i++) {
      if (i % 3 === 0) {
        segments.push(0, 0, 0, nodes[i].x, nodes[i].y, nodes[i].z);
      }
      for (let j = i + 1; j < nodes.length; j++) {
        if (nodes[i].distanceTo(nodes[j]) < maxDist) {
          segments.push(
            nodes[i].x,
            nodes[i].y,
            nodes[i].z,
            nodes[j].x,
            nodes[j].y,
            nodes[j].z
          );
        }
      }
    }

    // Ambient floating particle mesh
    const particleCount = isMobile ? 75 : 210;
    const pArray = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const seed1 = Math.sin(i * 12.9898) * 43758.5453;
      const seed2 = Math.sin(i * 78.233) * 43758.5453;
      const seed3 = Math.sin(i * 39.425) * 43758.5453;
      const fx = seed1 - Math.floor(seed1);
      const fy = seed2 - Math.floor(seed2);
      const fz = seed3 - Math.floor(seed3);

      pArray[i * 3] = (fx - 0.5) * 14;
      pArray[i * 3 + 1] = (fy - 0.5) * 9;
      pArray[i * 3 + 2] = (fz - 0.5) * 8 - 1.5;
    }

    return {
      nodePositions: nodes,
      linePositions: new Float32Array(segments),
      particlePositions: pArray,
    };
  }, [isMobile]);

  const lineGeometry = useMemo(() => {
    const geom = new THREE.BufferGeometry();
    geom.setAttribute("position", new THREE.BufferAttribute(linePositions, 3));
    return geom;
  }, [linePositions]);

  const particleGeometry = useMemo(() => {
    const geom = new THREE.BufferGeometry();
    geom.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));
    return geom;
  }, [particlePositions]);

  useEffect(() => {
    return () => {
      lineGeometry.dispose();
      particleGeometry.dispose();
    };
  }, [lineGeometry, particleGeometry]);

  useFrame((state, delta) => {
    const clampedDelta = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const scroll = scrollRef.current; // 0 at top -> ~1+ as user scrolls past About

    if (groupRef.current) {
      const baseX = isMobile ? 0 : 1.75;
      const baseY = isMobile ? 0.25 : 0.05;

      // Damped mouse parallax + continuous calm architectural rotation
      const targetRotY = t * 0.11 + pointerRef.current.x * 0.35 + scroll * 0.65;
      const targetRotX =
        Math.sin(t * 0.18) * 0.08 - pointerRef.current.y * 0.24 + scroll * 0.25;

      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetRotY,
        1 - Math.exp(-3.5 * clampedDelta)
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetRotX,
        1 - Math.exp(-3.5 * clampedDelta)
      );

      // Subtle layered depth shift on scroll
      groupRef.current.position.x = THREE.MathUtils.lerp(
        groupRef.current.position.x,
        baseX + pointerRef.current.x * 0.18,
        1 - Math.exp(-3 * clampedDelta)
      );
      groupRef.current.position.y = THREE.MathUtils.lerp(
        groupRef.current.position.y,
        baseY + Math.sin(t * 0.6) * 0.08 - scroll * 0.85,
        1 - Math.exp(-3 * clampedDelta)
      );
    }

    if (innerCoreRef.current) {
      innerCoreRef.current.rotation.y -= clampedDelta * 0.22;
      innerCoreRef.current.rotation.z += clampedDelta * 0.12;
    }

    if (ringARef.current) {
      ringARef.current.rotation.z += clampedDelta * 0.09;
      ringARef.current.rotation.x = Math.PI / 3 + Math.sin(t * 0.35) * 0.08;
    }

    if (ringBRef.current) {
      ringBRef.current.rotation.y -= clampedDelta * 0.07;
      ringBRef.current.rotation.z = -Math.PI / 4 + Math.cos(t * 0.28) * 0.06;
    }

    if (particlesRef.current) {
      particlesRef.current.rotation.y = t * 0.02 + pointerRef.current.x * 0.06;
      particlesRef.current.position.y = -scroll * 0.45;
    }

    // Subtle camera dolly on scroll
    const targetCamZ = (isMobile ? 7.6 : 6.4) + scroll * 1.4;
    const targetCamY = -scroll * 0.3;
    camera.position.z = THREE.MathUtils.lerp(
      camera.position.z,
      targetCamZ,
      1 - Math.exp(-4 * clampedDelta)
    );
    camera.position.y = THREE.MathUtils.lerp(
      camera.position.y,
      targetCamY,
      1 - Math.exp(-4 * clampedDelta)
    );
  });

  return (
    <>
      <fog attach="fog" args={["#0A0A0C", 5.5, 15.5]} />
      <ambientLight intensity={0.35} />
      <directionalLight position={[5, 6, 5]} intensity={1.15} color="#38BDF8" />
      <directionalLight position={[-6, -3, -4]} intensity={0.75} color="#818CF8" />
      <pointLight position={[2, 2, 4]} intensity={0.9} color="#F4F4F5" distance={12} />

      {/* Main Procedural Micro-Frontend Focal Sculpture */}
      <group ref={groupRef} position={[isMobile ? 0 : 1.75, isMobile ? 0.25 : 0.05, 0]}>
        {/* Dark Faceted Core */}
        <mesh ref={innerCoreRef}>
          <icosahedronGeometry args={[isMobile ? 0.75 : 0.92, 1]} />
          <meshStandardMaterial
            color="#111218"
            roughness={0.28}
            metalness={0.82}
            flatShading
          />
        </mesh>

        {/* Translucent Cyan Wireframe Shell */}
        <mesh>
          <icosahedronGeometry args={[isMobile ? 0.88 : 1.08, 1]} />
          <meshBasicMaterial
            color="#38BDF8"
            wireframe
            transparent
            opacity={0.28}
          />
        </mesh>

        {/* Precision Orbital Ring A */}
        <mesh ref={ringARef} rotation={[Math.PI / 3, 0.2, 0]}>
          <torusGeometry args={[isMobile ? 1.55 : 1.9, 0.008, 12, 96]} />
          <meshBasicMaterial color="#38BDF8" transparent opacity={0.34} />
        </mesh>

        {/* Precision Orbital Ring B */}
        <mesh ref={ringBRef} rotation={[-Math.PI / 4, 0.5, 0.4]}>
          <torusGeometry args={[isMobile ? 1.95 : 2.42, 0.006, 12, 96]} />
          <meshBasicMaterial color="#818CF8" transparent opacity={0.24} />
        </mesh>

        {/* Interconnected Node Lattice Edges */}
        <lineSegments geometry={lineGeometry}>
          <lineBasicMaterial color="#38BDF8" transparent opacity={0.18} />
        </lineSegments>

        {/* Modular Architecture Nodes */}
        {nodePositions.map((pos, idx) => {
          const isAccentNode = idx % 4 === 0;
          return (
            <mesh key={idx} position={pos}>
              <octahedronGeometry args={[isAccentNode ? 0.055 : 0.036, 0]} />
              <meshStandardMaterial
                color={isAccentNode ? "#38BDF8" : "#F4F4F5"}
                emissive={isAccentNode ? "#38BDF8" : "#818CF8"}
                emissiveIntensity={isAccentNode ? 0.85 : 0.3}
                roughness={0.2}
                metalness={0.6}
              />
            </mesh>
          );
        })}
      </group>

      {/* Subtle Floating Particle Mesh */}
      <points ref={particlesRef} geometry={particleGeometry}>
        <pointsMaterial
          size={isMobile ? 0.024 : 0.022}
          color="#A1A1AA"
          transparent
          opacity={0.42}
          sizeAttenuation
          depthWrite={false}
        />
      </points>
    </>
  );
}

function ReducedMotionFallback() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <svg
        viewBox="0 0 800 800"
        fill="none"
        className="absolute top-1/2 right-[-12%] h-[560px] w-[560px] -translate-y-1/2 opacity-30 sm:right-[4%] sm:h-[680px] sm:w-[680px]"
      >
        <circle cx="400" cy="400" r="240" stroke="#38BDF8" strokeOpacity="0.28" />
        <circle cx="400" cy="400" r="170" stroke="#818CF8" strokeOpacity="0.24" strokeDasharray="4 6" />
        <polygon
          points="400,210 564,305 564,495 400,590 236,495 236,305"
          stroke="#38BDF8"
          strokeOpacity="0.35"
        />
        <polygon
          points="400,275 508,338 508,462 400,525 292,462 292,338"
          stroke="#F4F4F5"
          strokeOpacity="0.22"
        />
      </svg>
    </div>
  );
}

export function HeroScene() {
  const [mounted, setMounted] = useState(false);
  const [prefersReduced, setPrefersReduced] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isActive, setIsActive] = useState(true);
  const [canvasOpacity, setCanvasOpacity] = useState(1);

  const pointerRef = useRef({ x: 0, y: 0 });
  const scrollRef = useRef(0);

  useEffect(() => {
    setMounted(true);

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReduced(motionQuery.matches);
    const onMotionChange = (e: MediaQueryListEvent) => setPrefersReduced(e.matches);
    motionQuery.addEventListener("change", onMotionChange);

    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile, { passive: true });

    const onPointerMove = (e: PointerEvent) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };

    const onScroll = () => {
      const vh = window.innerHeight || 800;
      const progress = Math.min(window.scrollY / (vh * 1.8), 1.5);
      scrollRef.current = progress;

      // Gracefully fade and pause WebGL rendering when scrolled well past Hero & About
      const visible = window.scrollY < vh * 2.15;
      setIsActive(visible);

      const nextOpacity = Math.max(0.14, 1 - Math.max(0, window.scrollY - vh * 0.35) / (vh * 1.35));
      setCanvasOpacity(nextOpacity);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      motionQuery.removeEventListener("change", onMotionChange);
      window.removeEventListener("resize", checkMobile);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  if (!mounted) {
    return <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 bg-[#0A0A0C]" />;
  }

  if (prefersReduced) {
    return (
      <div className="pointer-events-none fixed inset-0 z-0">
        <ReducedMotionFallback />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-300"
      style={{ opacity: canvasOpacity }}
    >
      <Canvas
        dpr={[1, 2]}
        frameloop={isActive ? "always" : "never"}
        camera={{ position: [0, 0, isMobile ? 7.6 : 6.4], fov: 42 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
      >
        <Suspense fallback={null}>
          <MicroFrontendLattice
            isMobile={isMobile}
            pointerRef={pointerRef}
            scrollRef={scrollRef}
          />
        </Suspense>
      </Canvas>
      {/* Subtle radial vignette so left-aligned hero typography has effortless legibility */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 70% at 22% 48%, rgba(10, 10, 12, 0.72) 0%, rgba(10, 10, 12, 0.15) 60%, rgba(10, 10, 12, 0.75) 100%)",
        }}
      />
    </div>
  );
}
