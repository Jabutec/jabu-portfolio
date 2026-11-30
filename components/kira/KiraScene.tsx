"use client";

// Kira — a procedurally built 3D robot (no external model files).
// Waves on load and whenever `waveKey` changes, follows the pointer with her
// head, blinks, and pulses her mouth light while `talking` is true.

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Float, RoundedBox } from "@react-three/drei";
import * as THREE from "three";

const ACCENT = "#e0662f";
const SHELL = "#f6efe6";
const DARK = "#1d1916";
const JOINT = "#3a332d";

type KiraProps = { talking: boolean; waveKey: number };

function Robot({ talking, waveKey }: KiraProps) {
  const root = useRef<THREE.Group>(null);
  const head = useRef<THREE.Group>(null);
  const rightArm = useRef<THREE.Group>(null);
  const rightForearm = useRef<THREE.Group>(null);
  const leftArm = useRef<THREE.Group>(null);
  const eyeL = useRef<THREE.Mesh>(null);
  const eyeR = useRef<THREE.Mesh>(null);
  const mouth = useRef<THREE.Mesh>(null);
  const antennaTip = useRef<THREE.MeshStandardMaterial>(null);
  const chest = useRef<THREE.MeshStandardMaterial>(null);

  // wave state lives in refs so it never triggers re-renders
  const waveStart = useRef<number | null>(null);
  const lastWaveKey = useRef(-1);
  const nextBlink = useRef(2);

  const glow = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: ACCENT,
        emissive: ACCENT,
        emissiveIntensity: 2.2,
        toneMapped: false,
      }),
    []
  );

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;

    // trigger a wave on mount + each new waveKey
    if (waveKey !== lastWaveKey.current) {
      lastWaveKey.current = waveKey;
      waveStart.current = t;
    }

    // --- head follows pointer (pointer is -1..1 across the canvas)
    if (head.current) {
      const px = THREE.MathUtils.clamp(state.pointer.x, -1, 1);
      const py = THREE.MathUtils.clamp(state.pointer.y, -1, 1);
      head.current.rotation.y = THREE.MathUtils.damp(head.current.rotation.y, px * 0.55, 5, dt);
      head.current.rotation.x = THREE.MathUtils.damp(head.current.rotation.x, -py * 0.3, 5, dt);
      // little nod while talking
      head.current.rotation.z = talking ? Math.sin(t * 9) * 0.04 : THREE.MathUtils.damp(head.current.rotation.z, 0, 4, dt);
    }

    // --- body lean toward pointer
    if (root.current) {
      root.current.rotation.y = THREE.MathUtils.damp(root.current.rotation.y, state.pointer.x * 0.25, 3, dt);
    }

    // --- right arm: raise + wave for ~2.6s, else rest
    const waving = waveStart.current !== null && t - waveStart.current < 2.6;
    if (rightArm.current && rightForearm.current) {
      const targetZ = waving ? 2.5 : 0.18;
      rightArm.current.rotation.z = THREE.MathUtils.damp(rightArm.current.rotation.z, targetZ, 7, dt);
      const wag = waving ? Math.sin((t - (waveStart.current ?? 0)) * 11) * 0.45 : 0;
      rightForearm.current.rotation.z = THREE.MathUtils.damp(rightForearm.current.rotation.z, wag + (waving ? 0.25 : 0), 12, dt);
    }
    if (leftArm.current) {
      leftArm.current.rotation.z = -0.18 + Math.sin(t * 1.4) * 0.05 + (talking ? Math.sin(t * 6) * 0.12 : 0);
    }

    // --- blink
    if (t > nextBlink.current) nextBlink.current = t + 2.2 + Math.random() * 3;
    const blinking = nextBlink.current - t < 0.12;
    for (const eye of [eyeL.current, eyeR.current]) {
      if (eye) eye.scale.y = THREE.MathUtils.damp(eye.scale.y, blinking ? 0.1 : 1, 30, dt);
    }

    // --- mouth + lights
    if (mouth.current) {
      const target = talking ? 0.6 + Math.abs(Math.sin(t * 14)) * 1.6 : 0.5;
      mouth.current.scale.y = THREE.MathUtils.damp(mouth.current.scale.y, target, 20, dt);
    }
    if (antennaTip.current) antennaTip.current.emissiveIntensity = 1.6 + Math.sin(t * 3) * 0.9;
    if (chest.current) chest.current.emissiveIntensity = talking ? 2 + Math.sin(t * 12) : 1.2 + Math.sin(t * 2) * 0.4;
  });

  return (
    <group ref={root} position={[0, -0.35, 0]}>
      {/* ---------- head ---------- */}
      <group ref={head} position={[0, 1.15, 0]}>
        <RoundedBox args={[1.5, 1.15, 1.15]} radius={0.32} smoothness={6}>
          <meshStandardMaterial color={SHELL} roughness={0.35} metalness={0.1} />
        </RoundedBox>
        {/* visor */}
        <RoundedBox args={[1.22, 0.78, 0.2]} radius={0.18} smoothness={5} position={[0, -0.02, 0.5]}>
          <meshStandardMaterial color={DARK} roughness={0.15} metalness={0.6} />
        </RoundedBox>
        {/* eyes */}
        <mesh ref={eyeL} position={[-0.27, 0.06, 0.615]} material={glow}>
          <capsuleGeometry args={[0.075, 0.14, 6, 12]} />
        </mesh>
        <mesh ref={eyeR} position={[0.27, 0.06, 0.615]} material={glow}>
          <capsuleGeometry args={[0.075, 0.14, 6, 12]} />
        </mesh>
        {/* mouth */}
        <mesh ref={mouth} position={[0, -0.2, 0.615]} rotation={[0, 0, Math.PI / 2]} material={glow}>
          <capsuleGeometry args={[0.025, 0.2, 4, 8]} />
        </mesh>
        {/* cheeks */}
        {[-0.48, 0.48].map((x) => (
          <mesh key={x} position={[x, -0.18, 0.56]}>
            <circleGeometry args={[0.07, 20]} />
            <meshBasicMaterial color={ACCENT} transparent opacity={0.35} />
          </mesh>
        ))}
        {/* ears */}
        {[-0.8, 0.8].map((x) => (
          <mesh key={x} position={[x, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.2, 0.2, 0.14, 24]} />
            <meshStandardMaterial color={JOINT} roughness={0.4} metalness={0.5} />
          </mesh>
        ))}
        {/* antenna */}
        <mesh position={[0, 0.72, 0]}>
          <cylinderGeometry args={[0.025, 0.025, 0.32, 10]} />
          <meshStandardMaterial color={JOINT} metalness={0.6} roughness={0.3} />
        </mesh>
        <mesh position={[0, 0.92, 0]}>
          <sphereGeometry args={[0.09, 20, 20]} />
          <meshStandardMaterial ref={antennaTip} color={ACCENT} emissive={ACCENT} emissiveIntensity={2} toneMapped={false} />
        </mesh>
      </group>

      {/* ---------- neck ---------- */}
      <mesh position={[0, 0.5, 0]}>
        <cylinderGeometry args={[0.16, 0.2, 0.2, 20]} />
        <meshStandardMaterial color={JOINT} metalness={0.5} roughness={0.35} />
      </mesh>

      {/* ---------- body ---------- */}
      <RoundedBox args={[1.05, 1.0, 0.8]} radius={0.3} smoothness={6} position={[0, -0.05, 0]}>
        <meshStandardMaterial color={SHELL} roughness={0.35} metalness={0.1} />
      </RoundedBox>
      {/* chest badge */}
      <mesh position={[0, 0.05, 0.405]}>
        <circleGeometry args={[0.13, 32]} />
        <meshStandardMaterial ref={chest} color={ACCENT} emissive={ACCENT} emissiveIntensity={1.4} toneMapped={false} />
      </mesh>
      <mesh position={[0, 0.05, 0.4]}>
        <ringGeometry args={[0.15, 0.19, 32]} />
        <meshStandardMaterial color={JOINT} />
      </mesh>
      {/* thruster base (Kira hovers) */}
      <mesh position={[0, -0.66, 0]}>
        <cylinderGeometry args={[0.3, 0.2, 0.22, 24]} />
        <meshStandardMaterial color={JOINT} metalness={0.6} roughness={0.3} />
      </mesh>
      <mesh position={[0, -0.8, 0]} material={glow}>
        <cylinderGeometry args={[0.17, 0.05, 0.08, 24]} />
      </mesh>

      {/* ---------- right arm (her right = screen left) — the waving one ---------- */}
      <group ref={rightArm} position={[-0.62, 0.25, 0]}>
        <mesh>
          <sphereGeometry args={[0.13, 20, 20]} />
          <meshStandardMaterial color={JOINT} metalness={0.5} roughness={0.35} />
        </mesh>
        <mesh position={[0, -0.25, 0]}>
          <capsuleGeometry args={[0.1, 0.28, 6, 12]} />
          <meshStandardMaterial color={SHELL} roughness={0.35} />
        </mesh>
        <group ref={rightForearm} position={[0, -0.47, 0]}>
          <mesh position={[0, -0.18, 0]}>
            <capsuleGeometry args={[0.09, 0.2, 6, 12]} />
            <meshStandardMaterial color={SHELL} roughness={0.35} />
          </mesh>
          <mesh position={[0, -0.4, 0]}>
            <sphereGeometry args={[0.13, 20, 20]} />
            <meshStandardMaterial color={ACCENT} roughness={0.4} />
          </mesh>
        </group>
      </group>

      {/* ---------- left arm ---------- */}
      <group ref={leftArm} position={[0.62, 0.25, 0]}>
        <mesh>
          <sphereGeometry args={[0.13, 20, 20]} />
          <meshStandardMaterial color={JOINT} metalness={0.5} roughness={0.35} />
        </mesh>
        <mesh position={[0, -0.25, 0]}>
          <capsuleGeometry args={[0.1, 0.28, 6, 12]} />
          <meshStandardMaterial color={SHELL} roughness={0.35} />
        </mesh>
        <mesh position={[0, -0.65, 0]}>
          <capsuleGeometry args={[0.09, 0.2, 6, 12]} />
          <meshStandardMaterial color={SHELL} roughness={0.35} />
        </mesh>
        <mesh position={[0, -0.87, 0]}>
          <sphereGeometry args={[0.13, 20, 20]} />
          <meshStandardMaterial color={ACCENT} roughness={0.4} />
        </mesh>
      </group>
    </group>
  );
}

export default function KiraScene({ active = true, ...props }: KiraProps & { active?: boolean }) {
  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      dpr={[1, 2]}
      camera={{ position: [0, 0.35, 5.2], fov: 35 }}
      gl={{ antialias: true, alpha: true }}
      aria-label="Kira, a friendly 3D robot, waving hello"
      role="img"
    >
      <ambientLight intensity={0.55} />
      <directionalLight position={[3, 5, 4]} intensity={2.2} />
      <directionalLight position={[-4, 2, -2]} intensity={0.8} color={ACCENT} />
      <pointLight position={[0, 0.5, 2.5]} intensity={6} color={ACCENT} distance={5} />
      <Float speed={2} rotationIntensity={0.15} floatIntensity={0.6} floatingRange={[-0.06, 0.06]}>
        <Robot {...props} />
      </Float>
      <ContactShadows position={[0, -1.55, 0]} opacity={0.5} scale={5} blur={2.6} far={2} color="#000000" />
    </Canvas>
  );
}
