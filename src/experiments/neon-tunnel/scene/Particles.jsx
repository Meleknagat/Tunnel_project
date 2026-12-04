import { useMemo } from "react";
import * as THREE from "three";
import { TUNNEL_RADIUS, curve } from "./curve";

// Dust floating inside the tunnel; gives a sense of speed as the camera moves.
export function Particles({ count = 1800 }) {
  const positions = useMemo(() => {
    const array = new Float32Array(count * 3);
    const point = new THREE.Vector3();
    for (let i = 0; i < count; i++) {
      curve.getPointAt(Math.random(), point);
      const radius = Math.sqrt(Math.random()) * TUNNEL_RADIUS * 0.8;
      const angle = Math.random() * Math.PI * 2;
      array[i * 3] = point.x + Math.cos(angle) * radius;
      array[i * 3 + 1] = point.y + Math.sin(angle) * radius;
      array[i * 3 + 2] = point.z;
    }
    return array;
  }, [count]);

  return (
    <points frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.045}
        color="#d6ecff"
        transparent
        opacity={0.85}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        toneMapped={false}
      />
    </points>
  );
}
