"use client";

import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, RoundedBox, Stars } from "@react-three/drei";
import * as THREE from "three";
import { sfx, initAudio } from "@/lib/sound";
import { getIntro, startIntro, stopIntro } from "@/lib/intro";

const LIME = "#b6ff3b";
const VIOLET = "#8b5cff";
const CORAL = "#ff4d6d";

function Robot() {
  const group = useRef<THREE.Group>(null);
  const eyeL = useRef<THREE.Mesh>(null);
  const eyeR = useRef<THREE.Mesh>(null);
  const ring = useRef<THREE.Mesh>(null);
  const bulb = useRef<THREE.Mesh>(null);
  const [excited, setExcited] = useState(false);

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    const g = group.current;
    if (g) {
      // head tracks pointer
      g.rotation.y = THREE.MathUtils.damp(
        g.rotation.y,
        state.pointer.x * 0.6,
        4,
        dt,
      );
      g.rotation.x = THREE.MathUtils.damp(
        g.rotation.x,
        -state.pointer.y * 0.3,
        4,
        dt,
      );
    }
    // blink every ~3.5s
    const talking = getIntro().speaking;
    // while speaking, eyes pulse like a voice meter
    const blink = talking
      ? 0.55 + Math.abs(Math.sin(t * 11)) * 0.6
      : Math.abs((t % 3.5) - 3.3) < 0.08
        ? 0.1
        : 1;
    [eyeL.current, eyeR.current].forEach((e) => {
      if (!e) return;
      e.scale.y = THREE.MathUtils.damp(e.scale.y, blink, 30, dt);
      (e.material as THREE.MeshStandardMaterial).color.set(
        excited ? CORAL : LIME,
      );
      (e.material as THREE.MeshStandardMaterial).emissive.set(
        excited ? CORAL : LIME,
      );
    });
    if (ring.current) ring.current.rotation.z = t * 0.8;
    if (bulb.current) {
      const s = 1 + Math.sin(t * (talking ? 14 : 5)) * 0.25;
      bulb.current.scale.setScalar(s);
    }
  });

  const onClick = () => {
    initAudio();
    sfx.beep();
    setExcited(true);
    setTimeout(() => setExcited(false), 900);
    if (getIntro().speaking) stopIntro();
    else startIntro();
  };

  return (
    <Float speed={2} rotationIntensity={0.15} floatIntensity={0.8}>
      <group
        ref={group}
        onClick={onClick}
        onPointerOver={() => {
          document.body.style.cursor = "pointer";
          sfx.blip();
        }}
        onPointerOut={() => (document.body.style.cursor = "")}
      >
        {/* head */}
        <RoundedBox
          args={[2.2, 1.7, 1.8]}
          radius={0.25}
          smoothness={4}
          position={[0, 0.6, 0]}
        >
          <meshStandardMaterial
            color="#1a2236"
            metalness={0.9}
            roughness={0.28}
          />
        </RoundedBox>
        {/* visor */}
        <RoundedBox
          args={[1.8, 0.8, 0.2]}
          radius={0.12}
          smoothness={4}
          position={[0, 0.65, 0.92]}
        >
          <meshStandardMaterial
            color="#04060a"
            metalness={0.5}
            roughness={0.1}
          />
        </RoundedBox>
        {/* eyes */}
        <mesh ref={eyeL} position={[-0.45, 0.68, 1.04]}>
          <boxGeometry args={[0.4, 0.34, 0.05]} />
          <meshStandardMaterial
            color={LIME}
            emissive={LIME}
            emissiveIntensity={1}
            toneMapped={false}
          />
        </mesh>
        <mesh ref={eyeR} position={[0.45, 0.68, 1.04]}>
          <boxGeometry args={[0.4, 0.34, 0.05]} />
          <meshStandardMaterial
            color={LIME}
            emissive={LIME}
            emissiveIntensity={1}
            toneMapped={false}
          />
        </mesh>
        {/* ear panels */}
        {[-1.2, 1.2].map((x) => (
          <mesh key={x} position={[x, 0.6, 0]}>
            <cylinderGeometry args={[0.32, 0.32, 0.3, 24]} />
            <meshStandardMaterial
              color={VIOLET}
              emissive={VIOLET}
              emissiveIntensity={1}
              toneMapped={false}
              metalness={0.8}
              roughness={0.3}
            />
          </mesh>
        ))}
        {/* antenna */}
        <mesh position={[0, 1.7, 0]}>
          <cylinderGeometry args={[0.04, 0.04, 0.6, 12]} />
          <meshStandardMaterial color="#8896ad" metalness={1} roughness={0.3} />
        </mesh>
        <mesh ref={bulb} position={[0, 2.05, 0]}>
          <sphereGeometry args={[0.13, 16, 16]} />
          <meshStandardMaterial
            color={CORAL}
            emissive={CORAL}
            emissiveIntensity={1}
            toneMapped={false}
          />
        </mesh>
        {/* neck + body */}
        <mesh position={[0, -0.4, 0]}>
          <cylinderGeometry args={[0.3, 0.4, 0.3, 16]} />
          <meshStandardMaterial
            color="#8896ad"
            metalness={1}
            roughness={0.35}
          />
        </mesh>
        <RoundedBox
          args={[1.9, 1.1, 1.2]}
          radius={0.2}
          smoothness={4}
          position={[0, -1.2, 0]}
        >
          <meshStandardMaterial
            color="#131a2b"
            metalness={0.9}
            roughness={0.35}
          />
        </RoundedBox>
        {/* chest core */}
        <mesh position={[0, -1.2, 0.62]}>
          <circleGeometry args={[0.22, 24]} />
          <meshStandardMaterial
            color={LIME}
            emissive={LIME}
            emissiveIntensity={1}
            toneMapped={false}
          />
        </mesh>
        {/* orbit ring */}
        <mesh
          ref={ring}
          position={[0, 0.2, 0]}
          rotation={[Math.PI / 2.4, 0, 0]}
        >
          <torusGeometry args={[2.1, 0.015, 8, 120]} />
          <meshStandardMaterial
            color={VIOLET}
            emissive={VIOLET}
            emissiveIntensity={1}
            toneMapped={false}
          />
        </mesh>
      </group>
    </Float>
  );
}

/** Pull the camera back on narrow panels so the orbit ring is never clipped (glides on resize). */
function CameraRig({ reduced }: { reduced: boolean }) {
  useFrame(({ camera, size }, dt) => {
    const aspect = size.width / size.height;
    const target = 6.5 * Math.min(1.4, Math.max(1, 0.95 / aspect));
    camera.position.z = THREE.MathUtils.damp(
      camera.position.z,
      target,
      reduced ? 1000 : 4,
      dt,
    );
  });
  return null;
}

function GridFloor() {
  const ref = useRef<THREE.GridHelper>(null);
  useFrame((_, dt) => {
    if (ref.current)
      ref.current.position.z = (ref.current.position.z + dt * 0.6) % 1;
  });
  return (
    <gridHelper
      ref={ref}
      args={[60, 60, "#2c4a14", "#16240f"]}
      position={[0, -2.6, 0]}
    />
  );
}

export default function RobotScene({ reduced }: { reduced: boolean }) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0.3, 6.5], fov: 45 }}
      frameloop={reduced ? "demand" : "always"}
      gl={{ antialias: true, alpha: true }}
    >
      <fog attach="fog" args={["#04060a", 8, 26]} />
      <ambientLight intensity={0.35} />
      <pointLight position={[4, 3, 5]} intensity={55} color={LIME} />
      <pointLight position={[-5, 2, 3]} intensity={45} color={VIOLET} />
      <pointLight position={[0, -2, 4]} intensity={18} color="#ffffff" />
      <Stars
        radius={60}
        depth={40}
        count={1800}
        factor={3}
        fade
        speed={reduced ? 0 : 1}
      />
      <CameraRig reduced={reduced} />
      <GridFloor />
      <Robot />
    </Canvas>
  );
}
