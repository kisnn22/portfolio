import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Sparkles } from "@react-three/drei";
import { useRef } from "react";

function NeonCore() {
  const group = useRef();

  useFrame((state, delta) => {
    if (group.current) {
      group.current.rotation.y += delta * 0.18;
      group.current.rotation.x += delta * 0.05;
    }
  });

  return (
    <group ref={group}>
      <mesh>
        <icosahedronGeometry args={[1.4, 3]} />
        <meshStandardMaterial
          color="#7c3aed"
          emissive="#7c3aed"
          emissiveIntensity={0.8}
          roughness={0.18}
          metalness={0.9}
          transparent
          opacity={0.94}
        />
      </mesh>

      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.95, 0.04, 16, 120]} />
        <meshStandardMaterial
          color="#22d3ee"
          emissive="#22d3ee"
          emissiveIntensity={0.68}
          roughness={0.12}
          metalness={0.9}
          transparent
          opacity={0.55}
        />
      </mesh>

      <mesh rotation={[0, Math.PI / 3, 0]}>
        <torusGeometry args={[2.25, 0.03, 12, 140]} />
        <meshBasicMaterial color="#a855f7" transparent opacity={0.38} />
      </mesh>
    </group>
  );
}

export default function Canvas3D() {
  return (
    <Canvas camera={{ position: [0, 0, 6.4], fov: 38 }} style={{ width: "100%", height: "100%" }}>
      <ambientLight intensity={0.35} />
      <directionalLight position={[2.4, 3.2, 1.6]} intensity={1.1} color="#8b5cf6" />
      <pointLight position={[-2.2, 1.4, 3.2]} intensity={0.6} color="#22d3ee" />
      <pointLight position={[2.2, -1.6, 2.2]} intensity={0.5} color="#a855f7" />
      <NeonCore />
      <Sparkles count={28} scale={5} size={0.12} speed={0.4} color="#88b0ff" />
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.25} />
    </Canvas>
  );
}
