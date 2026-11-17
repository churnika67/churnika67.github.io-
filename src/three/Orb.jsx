import { useEffect, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Lightformer, Float } from '@react-three/drei'
import * as THREE from 'three'
import { pointer, reduceMotion } from '../lib/scroll'

// A glossy, iridescent twisted ring. Lit only by in-scene "light formers",
// so nothing is downloaded (no HDR files).
function Ring({ spin = 1 }) {
  const ref = useRef()
  const target = useRef(new THREE.Euler())
  useFrame((_, dt) => {
    const m = ref.current
    if (!m) return
    const d = Math.min(dt, 0.05)
    if (!reduceMotion) m.rotation.z += d * 0.35 * spin
    target.current.set(pointer.y * 0.5, pointer.x * 0.7, 0)
    m.rotation.x += (target.current.x + 0.35 - m.rotation.x) * 0.05
    m.rotation.y += (target.current.y - m.rotation.y) * 0.05
  })
  return (
    <Float speed={reduceMotion ? 0 : 1.6} rotationIntensity={0.4} floatIntensity={0.8}>
      <mesh ref={ref}>
        <torusKnotGeometry args={[1, 0.36, 320, 64, 1, 3]} />
        <meshPhysicalMaterial
          color="#ffffff"
          metalness={0.25}
          roughness={0.12}
          clearcoat={1}
          clearcoatRoughness={0.05}
          iridescence={1}
          iridescenceIOR={1.6}
          iridescenceThicknessRange={[180, 820]}
          envMapIntensity={1.6}
        />
      </mesh>
    </Float>
  )
}

function Lights() {
  return (
    <Environment resolution={256} frames={1}>
      <color attach="background" args={['#120a2a']} />
      <Lightformer intensity={4} color="#ff4fd8" position={[-4, 2, 3]} scale={[6, 3, 1]} />
      <Lightformer intensity={5} color="#5b5bff" position={[4, -1, 3]} scale={[5, 5, 1]} />
      <Lightformer intensity={3} color="#9d7bff" position={[0, 4, -2]} scale={[8, 2, 1]} />
      <Lightformer intensity={2.5} color="#ffffff" form="ring" position={[0, 0, 5]} scale={2} />
      <Lightformer intensity={2} color="#ff9ad5" position={[0, -4, 1]} scale={[8, 1, 1]} />
    </Environment>
  )
}

// Only renders while on screen, so two orbs on the page cost nothing when hidden.
export default function Orb({ className = '', spin = 1 }) {
  const wrap = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: '200px' })
    if (wrap.current) io.observe(wrap.current)
    return () => io.disconnect()
  }, [])
  return (
    <div ref={wrap} className={`orb ${className}`} aria-hidden="true">
      <Canvas
        dpr={[1, 1.75]}
        frameloop={visible ? 'always' : 'never'}
        camera={{ position: [0, 0, 6], fov: 38 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.3} />
        <directionalLight position={[3, 4, 5]} intensity={1.2} color="#ffd6f5" />
        <Ring spin={spin} />
        <Lights />
      </Canvas>
    </div>
  )
}
