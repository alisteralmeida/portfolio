"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { PerformanceMonitor } from "@react-three/drei";
import { signalVertex, signalFragment } from "./shaders";

/**
 * The Signal Field — the 3D hero element. An instanced point grid
 * (single draw call) displaced by a custom vertex shader: travelling
 * waves + a rising growth ridge, charged by scroll, disturbed by the
 * cursor.
 *
 * Performance contract (desktop AND mobile stay rich):
 * - particle count scaled by a device-capability probe, not gutted
 * - adaptive DPR: starts at min(devicePixelRatio, 2); drei's
 *   PerformanceMonitor walks it down toward 1 only if FPS sags
 * - render loop fully pauses when the canvas leaves the viewport or
 *   the tab is hidden
 * - prefers-reduced-motion: renders a static frame (no loop at all)
 */

/** Rough device tier from cores/memory — scales the grid, never guts it. */
function probeTier(): number {
  if (typeof navigator === "undefined") return 1;
  const cores = navigator.hardwareConcurrency ?? 4;
  const mem =
    (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8;
  const coreScore = cores >= 8 ? 1 : cores >= 6 ? 0.9 : cores >= 4 ? 0.8 : 0.6;
  const memScore = mem >= 8 ? 1 : mem >= 4 ? 0.9 : 0.7;
  return coreScore * memScore;
}

const ACCENT = new THREE.Color("#f7a71f");
const DEEP = new THREE.Color("#a86a07");

function FieldPoints({
  count,
  reduced,
  scrollRef,
}: {
  count: number;
  reduced: boolean;
  scrollRef: React.RefObject<number>;
}) {
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const { camera, raycaster, pointer, invalidate } = useThree();
  const plane = useMemo(() => new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), []);
  const hit = useMemo(() => new THREE.Vector3(), []);
  const mouse = useMemo(() => new THREE.Vector2(99, 99), []);

  // Grid geometry: cols/rows from count, spread across a wide plane.
  const { positions, rands } = useMemo(() => {
    const cols = Math.round(Math.sqrt(count * 1.8));
    const rows = Math.round(count / cols);
    const n = cols * rows;
    const positions = new Float32Array(n * 3);
    const rands = new Float32Array(n);
    const W = 9, D = 5.5;
    let i = 0;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        positions[i * 3] = (c / (cols - 1) - 0.5) * W;
        positions[i * 3 + 1] = 0;
        positions[i * 3 + 2] = (r / (rows - 1) - 0.5) * D;
        rands[i] = Math.random();
        i++;
      }
    }
    return { positions, rands };
  }, [count]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uMouse: { value: mouse },
      uSize: {
        value:
          typeof window === "undefined"
            ? 1.5
            : Math.min(window.devicePixelRatio || 1, 2),
      },
      uColorA: { value: ACCENT },
      uColorB: { value: DEEP },
    }),
    [mouse]
  );

  useFrame((state, delta) => {
    const mat = matRef.current;
    if (!mat) return;
    mat.uniforms.uTime.value += delta;

    // Scroll charge (set by ScrollTrigger outside the canvas).
    const target = scrollRef.current ?? 0;
    mat.uniforms.uScroll.value +=
      (target - mat.uniforms.uScroll.value) * 0.08;

    // Cursor → field plane intersection, smoothed.
    raycaster.setFromCamera(pointer, camera);
    if (raycaster.ray.intersectPlane(plane, hit)) {
      mouse.x += (hit.x - mouse.x) * 0.12;
      mouse.y += (hit.z - mouse.y) * 0.12;
    }

    // Camera drifts down/back as the field charges — cinematic pull.
    const s = mat.uniforms.uScroll.value;
    state.camera.position.y = 1.7 + s * 0.9;
    state.camera.position.z = 4.6 - s * 0.7;
    state.camera.lookAt(0, 0.2, 0);
  });

  // Reduced motion: render exactly one styled frame.
  useEffect(() => {
    if (reduced) invalidate();
  }, [reduced, invalidate]);

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-aRand" args={[rands, 1]} />
      </bufferGeometry>
      <shaderMaterial
        ref={matRef}
        vertexShader={signalVertex}
        fragmentShader={signalFragment}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export default function SignalField({
  scrollRef,
}: {
  scrollRef: React.RefObject<number>;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(true);
  const [reduced, setReduced] = useState(false);
  const [dpr, setDpr] = useState(1.5);
  const maxDpr = useMemo(
    () =>
      typeof window === "undefined"
        ? 2
        : Math.min(window.devicePixelRatio || 1, 2),
    []
  );

  const count = useMemo(() => {
    const base = 16000;
    // Slightly fewer points on small screens — still a dense, rich field.
    const screenScale =
      typeof window !== "undefined" && window.innerWidth < 768 ? 0.7 : 1;
    return Math.max(7000, Math.round(base * probeTier() * screenScale));
  }, []);

  // Pause the loop when offscreen or the tab is hidden.
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    setDpr(Math.min(window.devicePixelRatio || 1, 2));

    // Pause rendering when the canvas scrolls out of view. (Hidden tabs
    // need no handling: the browser suspends rAF there natively.)
    const io = new IntersectionObserver(
      ([entry]) => setActive(entry.isIntersecting),
      { threshold: 0 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrapRef} className="absolute inset-0" aria-hidden="true">
      <Canvas
        frameloop={reduced ? "demand" : active ? "always" : "never"}
        dpr={dpr}
        camera={{ position: [0, 1.7, 4.6], fov: 50, near: 0.1, far: 30 }}
        gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
        style={{ background: "transparent" }}
      >
        {/* Walk DPR down only if real FPS sags; back up when it recovers. */}
        <PerformanceMonitor
          onDecline={() => setDpr((d) => Math.max(1, d - 0.25))}
          onIncline={() => setDpr((d) => Math.min(maxDpr, d + 0.25))}
        >
          <FieldPoints count={count} reduced={reduced} scrollRef={scrollRef} />
        </PerformanceMonitor>
      </Canvas>
    </div>
  );
}
