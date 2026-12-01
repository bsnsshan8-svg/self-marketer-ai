import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import { useEffect, useRef, useState, type RefObject } from "react";
import { CanvasTexture, Group, SRGBColorSpace, TextureLoader, MathUtils } from "three";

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
  const front = useLoader(TextureLoader, "/logo.png");
  const [back, setBack] = useState<CanvasTexture | null>(null);
  const gl = useThree(state => state.gl);
  const probe = useRef({ time: 0, frames: 0, completed: false });
  useEffect(() => {
    front.colorSpace = SRGBColorSpace;
    front.anisotropy = Math.min(8, gl.capabilities.getMaxAnisotropy());
    front.needsUpdate = true;
    const source = front.image as HTMLImageElement | undefined;
    if (!source) return;
    const canvas = document.createElement("canvas");
    canvas.width = 1024;
    canvas.height = 1024;
    const context = canvas.getContext("2d");
    if (!context) return;
    context.fillStyle = "#0B1B3B";
    context.fillRect(0, 0, 1024, 1024);
    context.strokeStyle = "#4D7CFF";
    context.lineWidth = 14;
    context.beginPath();
    context.arc(512, 512, 488, 0, Math.PI * 2);
    context.stroke();
    context.save();
    context.beginPath();
    context.arc(512, 512, 450, 0, Math.PI * 2);
    context.clip();
    context.translate(512, 512);
    context.rotate(Math.PI);
    context.scale(-1, 1);
    context.drawImage(source, -450, -450, 900, 900);
    context.restore();
    const texture = new CanvasTexture(canvas);
    texture.colorSpace = SRGBColorSpace;
    texture.anisotropy = Math.min(8, gl.capabilities.getMaxAnisotropy());
    setBack(texture);
    onReady();
    return () => texture.dispose();
  }, [front, gl, onReady]);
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
      <cylinderGeometry args={[1.62, 1.62, 0.25, 128]} />
      <meshPhysicalMaterial color={rimColor} metalness={0.86} roughness={0.2} anisotropy={0.65} clearcoat={0.45} clearcoatRoughness={0.18} />
    </mesh>
    <mesh position={[0, 0, 0.132]}><circleGeometry args={[1.51, 128]} /><meshBasicMaterial map={front} toneMapped={false} /></mesh>
    <mesh position={[0, 0, -0.132]} rotation={[0, Math.PI, 0]}><circleGeometry args={[1.51, 128]} /><meshBasicMaterial map={back} color={back ? "#ffffff" : "#0B1B3B"} toneMapped={false} /></mesh>
    {[0.11, -0.11].map(z => <mesh key={z} position={[0, 0, z]}><torusGeometry args={[1.56, 0.025, 12, 128]} /><meshPhysicalMaterial color={highlightColor} metalness={0.82} roughness={0.18} clearcoat={0.5} /></mesh>)}
  </group>;
}

export default function CoinScene(props: CoinSceneProps) {
  return <Canvas dpr={[1, 2]} camera={{ position: [0, 0, 6.4], fov: 38 }} gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }} onCreated={({ gl }) => {
    gl.domElement.addEventListener("webglcontextlost", props.onSlow, { once: true });
  }}>
    <ambientLight intensity={1.8} />
    <directionalLight position={[3, 4, 5]} intensity={4} />
    <directionalLight position={[-3, -2, 2]} intensity={2} />
    <Model {...props} />
  </Canvas>;
}
