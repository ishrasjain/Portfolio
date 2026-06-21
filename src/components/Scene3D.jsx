import { Canvas } from '@react-three/fiber'
import { MeshDistortMaterial, Sphere, Float } from '@react-three/drei'

function Scene3D() {
  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
      <ambientLight intensity={0.5} />
      <directionalLight position={[2, 2, 2]} intensity={1} />

      <Float speed={1.5} rotationIntensity={1} floatIntensity={1.5}>
        <Sphere args={[1.4, 100, 200]} scale={1}>
          <MeshDistortMaterial
            color="#6366f1"
            attach="material"
            distort={0.45}
            speed={1.8}
            roughness={0.2}
            metalness={0.6}
          />
        </Sphere>
      </Float>
    </Canvas>
  )
}

export default Scene3D