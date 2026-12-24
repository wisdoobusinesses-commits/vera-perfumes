import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, Lightformer, ContactShadows } from '@react-three/drei';
import { VeraBottle } from './VeraBottle';

interface SceneProps { size?: '50' | '100'; fragranceLabel?: string; className?: string; interactive?: boolean }

export function BottleScene({ size = '100', className, interactive = true }: SceneProps) {
  return (
    <div className={className}>
      <Canvas shadows dpr={[1, 1.75]} camera={{ position: [0, 0.6, 5.4], fov: 36 }} fallback={<img src="/logo.png" alt="VERA" />}>
        <Suspense fallback={null}>
          <ambientLight intensity={0.6} />
          <directionalLight position={[3, 5, 4]} intensity={1.5} color="#fff1dc" castShadow />
          <group position={[0, -0.2, 0]}>
            <VeraBottle size={size} />
            <ContactShadows position={[0, size === '100' ? -1.06 : -0.85, 0]} opacity={0.4} scale={6} blur={2.4} color="#42101d" />
          </group>
          <Environment resolution={256}>
            <color attach="background" args={['#d9c6ae']} />
            <Lightformer position={[-4, 2, 3]} scale={[2, 6, 1]} intensity={3} />
            <Lightformer position={[4, 1, 2]} scale={[1, 5, 1]} intensity={2} color="#ffe7c7" />
            <Lightformer position={[0, 5, -3]} scale={[6, 2, 1]} intensity={2} />
          </Environment>
        </Suspense>
        <OrbitControls enablePan={false} minDistance={3} maxDistance={8} autoRotate={interactive} autoRotateSpeed={0.8} />
      </Canvas>
    </div>
  );
}
