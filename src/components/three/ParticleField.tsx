"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";

/**
 * The hero constellation: thousands of particles assemble into the official
 * VX badge mark (sampled live from the logo file's pixels) and ring, scatter
 * away from the cursor, then find their way home. GPU-drawn points, CPU sim.
 */

const MARK_SCALE = 6.4;

/** Sample the white VX strokes out of /logo-badge.png into 3D target points. */
function useMarkTargets() {
  const [targets, setTargets] = useState<Float32Array | null>(null);

  useEffect(() => {
    const img = new Image();
    img.src = "/logo-badge.png";
    img.onload = () => {
      const S = 150;
      const canvas = document.createElement("canvas");
      canvas.width = S;
      canvas.height = S;
      const ctx = canvas.getContext("2d")!;
      ctx.drawImage(img, 0, 0, S, S);
      const data = ctx.getImageData(0, 0, S, S).data;

      const pts: number[] = [];
      // White stroke pixels → several jittered particles each (bright core)
      for (let y = 0; y < S; y++) {
        for (let x = 0; x < S; x++) {
          const i = (y * S + x) * 4;
          if (data[i + 3] > 128 && data[i] > 190) {
            for (let k = 0; k < 4; k++) {
              pts.push(
                ((x + Math.random()) / S - 0.5) * MARK_SCALE,
                (0.5 - (y + Math.random()) / S) * MARK_SCALE,
                (Math.random() - 0.5) * 0.5
              );
            }
          }
        }
      }
      // Badge circle → an orbit ring of particles around the mark
      const R = MARK_SCALE * 0.47;
      for (let k = 0; k < 1100; k++) {
        const a = (k / 1100) * Math.PI * 2;
        const wobble = 1 + (Math.random() - 0.5) * 0.05;
        pts.push(
          Math.cos(a) * R * wobble,
          Math.sin(a) * R * wobble,
          (Math.random() - 0.5) * 0.5
        );
      }
      setTargets(new Float32Array(pts));
    };
    img.onerror = () => {
      // Fallback: a plain ring, so the hero never renders empty
      const pts: number[] = [];
      for (let k = 0; k < 3000; k++) {
        const a = Math.random() * Math.PI * 2;
        const r = MARK_SCALE * (0.3 + Math.random() * 0.2);
        pts.push(Math.cos(a) * r, Math.sin(a) * r, (Math.random() - 0.5) * 0.5);
      }
      setTargets(new Float32Array(pts));
    };
  }, []);

  return targets;
}

function Constellation({ targets }: { targets: Float32Array }) {
  const pointsRef = useRef<THREE.Points>(null);
  const groupRef = useRef<THREE.Group>(null);
  const { viewport } = useThree();
  const count = targets.length / 3;

  // Deterministic per-index noise keeps this render-pure (and stable on re-render)
  const seeded = (i: number, salt: number) => {
    const x = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453;
    return x - Math.floor(x);
  };

  // Start scattered across the whole sky; the sim pulls everything home
  const positions = useMemo(() => {
    const p = new Float32Array(targets.length);
    for (let i = 0; i < count; i++) {
      p[i * 3] = (seeded(i, 1) - 0.5) * 30;
      p[i * 3 + 1] = (seeded(i, 2) - 0.5) * 20;
      p[i * 3 + 2] = (seeded(i, 3) - 0.5) * 6;
    }
    return p;
  }, [targets, count]);

  const seeds = useMemo(() => {
    const s = new Float32Array(count);
    for (let i = 0; i < count; i++) s[i] = seeded(i, 4) * Math.PI * 2;
    return s;
  }, [count]);

  const pointerWorld = useRef(new THREE.Vector3(999, 999, 0));
  // Global pointer (NDC) so the constellation reacts even when the cursor
  // is over the hero copy, not just the canvas itself
  const ndc = useRef({ x: 0, y: 0, active: false });

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      ndc.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      ndc.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
      ndc.current.active = true;
    };
    const onLeave = () => {
      ndc.current.active = false;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  useFrame((state, delta) => {
    const pts = pointsRef.current;
    const group = groupRef.current;
    if (!pts || !group) return;

    const t = state.clock.elapsedTime;
    const d = Math.min(delta, 0.05);

    // Responsive layout: mark sits right on desktop, high-center on mobile
    const wide = viewport.width > 9;
    const base = wide
      ? { x: viewport.width * 0.24, y: 0.3, s: 1 }
      : { x: 0, y: 2.3, s: 0.62 };
    group.position.x += (base.x - group.position.x) * Math.min(d * 4, 1);
    group.position.y += (base.y - group.position.y) * Math.min(d * 4, 1);
    group.scale.setScalar(group.scale.x + (base.s - group.scale.x) * Math.min(d * 4, 1));
    // The whole constellation breathes and tilts faintly with the cursor
    group.rotation.y = ndc.current.x * 0.12;
    group.rotation.x = -ndc.current.y * 0.08;

    // Pointer in the constellation's local space (z=0 plane)
    if (ndc.current.active) {
      pointerWorld.current
        .set(
          (ndc.current.x * viewport.width) / 2 - group.position.x,
          (ndc.current.y * viewport.height) / 2 - group.position.y,
          0
        )
        .divideScalar(group.scale.x);
    } else {
      pointerWorld.current.set(999, 999, 0);
    }

    const pos = pts.geometry.attributes.position.array as Float32Array;
    const px = pointerWorld.current.x;
    const py = pointerWorld.current.y;
    const pull = 1 - Math.pow(0.02, d); // frame-rate independent spring
    const REPEL_R = 1.7;

    for (let i = 0; i < count; i++) {
      const ix = i * 3;
      const seed = seeds[i];
      // Home position with a slow per-particle drift
      const hx = targets[ix] + Math.sin(t * 0.6 + seed) * 0.045;
      const hy = targets[ix + 1] + Math.cos(t * 0.5 + seed * 1.3) * 0.045;
      const hz = targets[ix + 2];

      let x = pos[ix] + (hx - pos[ix]) * pull;
      let y = pos[ix + 1] + (hy - pos[ix + 1]) * pull;
      const z = pos[ix + 2] + (hz - pos[ix + 2]) * pull;

      // Cursor repulsion — particles flee, then the spring brings them home
      const dx = x - px;
      const dy = y - py;
      const distSq = dx * dx + dy * dy;
      if (distSq < REPEL_R * REPEL_R && distSq > 0.0001) {
        const dist = Math.sqrt(distSq);
        const force = ((REPEL_R - dist) / REPEL_R) * 2.6 * d;
        x += (dx / dist) * force;
        y += (dy / dist) * force;
      }

      pos[ix] = x;
      pos[ix + 1] = y;
      pos[ix + 2] = z;
    }
    pts.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <group ref={groupRef}>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color="#fbfaf7"
          size={0.042}
          sizeAttenuation
          transparent
          opacity={0.85}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}

export default function ParticleField() {
  const targets = useMarkTargets();

  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 10], fov: 40 }}
      gl={{ antialias: false, alpha: true }}
      className="!absolute !inset-0"
    >
      {targets && <Constellation targets={targets} />}
    </Canvas>
  );
}
