import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial, Environment, ContactShadows, OrbitControls, Sparkles } from '@react-three/drei'
import { useRef } from 'react'

function Core() {
  const mesh = useRef()
  useFrame((state, delta) => {
    if (mesh.current) {
      mesh.current.rotation.x += delta * 0.12
      mesh.current.rotation.y += delta * 0.2
    }
  })
  return (
    <Float speed={1.3} rotationIntensity={0.5} floatIntensity={0.8}>
      <mesh ref={mesh}>
        <icosahedronGeometry args={[1.25, 12]} />
        <MeshDistortMaterial color="#39d98a" emissive="#0b5b38" emissiveIntensity={0.5} roughness={0.2} metalness={0.72} distort={0.24} speed={1.7} />
      </mesh>
      <mesh scale={1.55}>
        <icosahedronGeometry args={[1, 1]} />
        <meshBasicMaterial color="#6fffc0" wireframe transparent opacity={0.28} />
      </mesh>
    </Float>
  )
}

export default function Scene3D() {
  return (
    <div className="scene-shell" aria-label="Interactive rotating emerald 3D object">
      <Canvas camera={{ position: [0, 0, 4.8], fov: 42 }} dpr={[1, 1.6]}>
        <ambientLight intensity={0.8} />
        <pointLight position={[4, 4, 4]} intensity={35} color="#8dffd0" />
        <pointLight position={[-4, -2, 1]} intensity={18} color="#0b9d65" />
        <Core />
        <Sparkles count={65} scale={5} size={2} speed={0.3} color="#7dffc2" />
        <ContactShadows position={[0, -1.8, 0]} opacity={0.35} scale={5} blur={2.5} />
        <Environment preset="city" />
        <OrbitControls enableZoom={false} enablePan={false} rotateSpeed={0.65} />
      </Canvas>
      <span className="scene-hint">DRAG TO INTERACT</span>
    </div>
  )
}
