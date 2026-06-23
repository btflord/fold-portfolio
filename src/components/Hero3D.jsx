import { Suspense, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { RoundedBox, ContactShadows, Float, Html, Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";

/* Professional 3D hero: a slowly orbiting ring of project panels.
   Hover lifts a panel and shows its label; click opens its page.
   Context doesn't cross the Canvas boundary, so navigation comes in
   as the `onSelect` prop (closure over the router from the parent). */

const ACCENTS = {
  tempo: "#6c5cff",
  lumen: "#c9a24b",
  pulse: "#ff4d0d",
  stack: "#2f6bff",
  wander: "#18926a",
  drift: "#5b7fb0",
};

function Panel({ project, index, count, onSelect, dark }) {
  const ref = useRef();
  const [hovered, setHovered] = useState(false);
  const angle = (index / count) * Math.PI * 2;
  const radius = 3.1;
  const base = [Math.sin(angle) * radius, 0, Math.cos(angle) * radius];

  useFrame((_, dt) => {
    if (!ref.current) return;
    // always face outward from center
    ref.current.lookAt(0, ref.current.position.y, 0);
    ref.current.rotateY(Math.PI);
    const targetZ = hovered ? 0.5 : 0;
    ref.current.position.y = THREE.MathUtils.damp(ref.current.position.y, targetZ, 6, dt);
    const s = hovered ? 1.08 : 1;
    ref.current.scale.x = THREE.MathUtils.damp(ref.current.scale.x, s, 8, dt);
    ref.current.scale.y = THREE.MathUtils.damp(ref.current.scale.y, s, 8, dt);
  });

  return (
    <group position={base}>
      <Float speed={2} rotationIntensity={0.12} floatIntensity={0.4}>
        <group
          ref={ref}
          onPointerOver={(e) => {
            e.stopPropagation();
            setHovered(true);
            document.body.style.cursor = "pointer";
          }}
          onPointerOut={() => {
            setHovered(false);
            document.body.style.cursor = "";
          }}
          onClick={(e) => {
            e.stopPropagation();
            onSelect(project.id);
          }}
        >
          <RoundedBox args={[1.45, 1.9, 0.14]} radius={0.12} smoothness={4}>
            <meshPhysicalMaterial
              color={dark ? "#1b1d22" : "#f6f5f2"}
              roughness={0.18}
              metalness={0.35}
              clearcoat={1}
              clearcoatRoughness={0.18}
              reflectivity={0.6}
            />
          </RoundedBox>
          {/* accent bar */}
          <mesh position={[0, 0.78, 0.08]}>
            <boxGeometry args={[1.1, 0.12, 0.04]} />
            <meshStandardMaterial
              color={ACCENTS[project.id]}
              emissive={ACCENTS[project.id]}
              emissiveIntensity={hovered ? 1.4 : 0.5}
              toneMapped={false}
            />
          </mesh>
          {/* number */}
          <mesh position={[-0.45, -0.7, 0.08]}>
            <circleGeometry args={[0.12, 24]} />
            <meshStandardMaterial color={ACCENTS[project.id]} toneMapped={false} />
          </mesh>

          <Html position={[0, -0.05, 0.1]} center distanceFactor={6} occlude>
            <div className={`h3d-label ${hovered ? "on" : ""}`}>
              <span>{project.name}</span>
              <em>{project.category}</em>
            </div>
          </Html>
        </group>
      </Float>
    </group>
  );
}

function Rig({ projects, onSelect, dark, offsetX }) {
  const group = useRef();
  useFrame((state, dt) => {
    if (!group.current) return;
    group.current.rotation.y += dt * 0.12;
    // gentle mouse parallax, biased to the right so the ring stays clear of the headline
    const px = offsetX + state.pointer.x * 0.25;
    const py = state.pointer.y * 0.15;
    group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, py, 4, dt);
    group.current.position.x = THREE.MathUtils.damp(group.current.position.x, px, 4, dt);
  });
  return (
    <group ref={group}>
      {projects.map((p, i) => (
        <Panel key={p.id} project={p} index={i} count={projects.length} onSelect={onSelect} dark={dark} />
      ))}
      {/* central ring motif */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.1, 0.02, 16, 96]} />
        <meshStandardMaterial color={dark ? "#3a3d45" : "#c8c7c2"} metalness={0.6} roughness={0.3} />
      </mesh>
    </group>
  );
}

/* Procedural studio env — gives the panels real reflections without any
   external HDR. Baked once (frames={1}) so it costs nothing per frame. */
function Studio({ dark }) {
  return (
    <Environment resolution={256} frames={1}>
      <color attach="background" args={[dark ? "#0a0a0c" : "#dadada"]} />
      <Lightformer intensity={dark ? 1.6 : 2.4} position={[0, 4, -6]} scale={[12, 8, 1]} color="#ffffff" />
      <Lightformer intensity={1.4} position={[-6, 1, 2]} scale={[5, 8, 1]} color="#6c5cff" />
      <Lightformer intensity={1.1} position={[6, -1, 3]} scale={[5, 6, 1]} color="#ff7a3d" />
      <Lightformer intensity={0.8} position={[0, -4, 2]} scale={[10, 4, 1]} color="#ffffff" />
    </Environment>
  );
}

export default function Hero3D({ projects, onSelect, dark }) {
  return (
    <Canvas
      className="hero3d"
      shadows
      dpr={[1, 2]}
      camera={{ position: [0, 1.2, 8.6], fov: 42 }}
      gl={{ antialias: true, alpha: true }}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={dark ? 0.25 : 0.5} />
        <directionalLight position={[4, 6, 5]} intensity={dark ? 0.8 : 1.1} castShadow />
        <Studio dark={dark} />
        <Rig projects={projects} onSelect={onSelect} dark={dark} offsetX={1.7} />
        <ContactShadows position={[0, -2.4, 1.7]} opacity={dark ? 0.5 : 0.35} scale={12} blur={2.6} far={4} />
      </Suspense>
    </Canvas>
  );
}
