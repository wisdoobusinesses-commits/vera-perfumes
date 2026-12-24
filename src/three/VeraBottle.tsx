import { useEffect, useMemo, useState } from 'react';
import * as THREE from 'three';

const profile = (p: number[][]) => p.map(([x, y]) => new THREE.Vector2(x, y));
const BODY = profile([[0,-1.05],[.55,-1.05],[.63,-1],[.65,-.9],[.65,.52],[.62,.68],[.52,.79],[.36,.85],[.29,.9],[.28,1.06],[.37,1.08],[.38,1.15],[.35,1.18],[0,1.18]]);

function canvasTexture(w: number, h: number, draw: (c: CanvasRenderingContext2D) => void) {
  const el = document.createElement('canvas'); el.width = w; el.height = h;
  draw(el.getContext('2d')!);
  const t = new THREE.CanvasTexture(el); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
}

export function VeraBottle({ size = '100' }: { size?: '50' | '100'; fragranceLabel?: string }) {
  const wood = useMemo(() => canvasTexture(512, 256, (c) => {
    c.fillStyle = '#b88554'; c.fillRect(0, 0, 512, 256);
    for (let i = 0; i < 170; i++) {
      c.strokeStyle = `rgba(95,55,25,${0.08 + (i % 7) * 0.04})`; c.lineWidth = 0.5 + (i % 4);
      c.beginPath();
      for (let x = 0; x <= 512; x += 16) c.lineTo(x, i * 1.6 + Math.sin((x / 512) * Math.PI * 4 + i * 0.13) * 6);
      c.stroke();
    }
  }), []);
  const [label, setLabel] = useState<THREE.Texture | null>(null);
  useEffect(() => {
    const img = new Image();
    img.onload = () => setLabel(canvasTexture(1024, 620, (c) => {
      const h = (800 * img.height) / img.width;
      c.drawImage(img, 112, 40, 800, h);
      c.fillStyle = '#4a0f1c'; c.font = '80px Jost, sans-serif'; c.textAlign = 'center';
      c.fillText(`${size} ml`, 512, h + 160);
    }));
    img.src = '/logo-mark.png';
  }, [size]);

  return (
    <group scale={size === '100' ? 1 : 0.8}>
      <mesh castShadow>
        <latheGeometry args={[BODY, 96]} />
        <meshPhysicalMaterial color="#fbf7f1" transmission={0.82} thickness={0.6} roughness={0.42} ior={1.47} clearcoat={0.5} clearcoatRoughness={0.25} />
      </mesh>
      <mesh position={[0, 1.55, 0]} castShadow>
        <sphereGeometry args={[0.39, 64, 48]} />
        <meshPhysicalMaterial map={wood} roughness={0.45} clearcoat={0.35} />
      </mesh>
      {label && (
        <mesh position={[0, -0.12, 0]} renderOrder={2}>
          <cylinderGeometry args={[0.653, 0.653, 0.66, 64, 1, true, -0.72, 1.44]} />
          <meshStandardMaterial map={label} transparent depthWrite={false} roughness={0.5} />
        </mesh>
      )}
    </group>
  );
}
