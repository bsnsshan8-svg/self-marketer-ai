import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { useEffect, useRef, type RefObject } from "react";
import { Group, SRGBColorSpace, TextureLoader, MathUtils } from "three";

export type CoinSceneProps = {
  progress: RefObject<number>;
  pointer: RefObject<{ x: number; y: number }>;
  onSlow: () => void;
  onReady: () => void;
  rimColor: string;
  highlightColor: string;
};

function Model({ progress, pointer, onSlow, onReady, rimColor, highlightColor }: CoinSceneProps) {
  const group = useRef<Group>(null);
  const textures = useLoader(TextureLoader, ["/logo.png", "/logo-inverted.webp"]);
  const front = textures[0];
  const back = textures[1];
  const probe = useRef({ time: 0, frames: 0, completed: false });
  useEffect(() => {
    if (front) front.colorSpace = SRGBColorSpace;
    if (back) back.colorSpace = SRGBColorSpace;
    onReady();
  }, [front, back, onReady]);
  useFrame((state, delta) => {
    if (!group.current) return;
    group.current.rotation.y = state.clock.elapsedTime * 0.15 + progress.current * Math.PI * 2 + pointer.current.x * 0.18;
    group.current.rotation.x = MathUtils.damp(group.current.rotation.x, -0.15 + pointer.current.y * 0.15, 4, delta);
    group.current.rotation.z = -0.13;
    const sample = probe.current;
    if (!sample.completed && state.clock.elapsedTime > 2 && !document.hidden) {
      sample.time += delta;
      sample.frames += 1;
      if (sample.time >= 3) {
        sample.completed = true;
        if (sample.frames / sample.time < 18) onSlow();
      }
    }
  });
  return <group ref={group}>
    <mesh rotation={[Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[1.62, 1.62, 0.23, 96]} />
      <meshStandardMaterial color={rimColor} metalness={0.7} roughness={0.24} />
    </mesh>
    <mesh position={[0, 0, 0.122]}><circleGeometry args={[1.57, 96]} /><meshBasicMaterial map={front ?? null} transparent toneMapped={false} /></mesh>
    <mesh position={[0, 0, -0.122]} rotation={[0, Math.PI, 0]}><circleGeometry args={[1.57, 96]} /><meshBasicMaterial map={back ?? null} toneMapped={false} /></mesh>
    {[0.105, -0.105].map(z => <mesh key={z} position={[0, 0, z]}><torusGeometry args={[1.60, 0.026, 8, 96]} /><meshStandardMaterial color={highlightColor} metalness={0.7} roughness={0.2} /></mesh>)}
  </group>;
}

export default function CoinScene(props: CoinSceneProps) {
  return <Canvas dpr={1} camera={{ position: [0, 0, 6.4], fov: 38 }} gl={{ alpha: true, antialias: true, powerPreference: "low-power" }} onCreated={({ gl }) => {
    gl.domElement.addEventListener("webglcontextlost", props.onSlow, { once: true });
  }}>
    <ambientLight intensity={1.8} />
    <directionalLight position={[3, 4, 5]} intensity={4} />
    <directionalLight position={[-3, -2, 2]} intensity={2} />
    <Model {...props} />
  </Canvas>;
}