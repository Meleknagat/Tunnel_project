import { useLayoutEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { TUNNEL_RADIUS, curve, curveLength, gradientAt } from "./curve";

const Z_AXIS = new THREE.Vector3(0, 0, 1);

// Glowing partial rings spaced along the path, each spinning around the tunnel axis.
export function Rings({ spacing = 11, glow = 4, animate = true }) {
  const meshRef = useRef();

  const rings = useMemo(() => {
    const count = Math.floor(curveLength / spacing);
    return Array.from({ length: count - 1 }, (_, index) => {
      const t = (index + 1) / count;
      return {
        position: curve.getPointAt(t),
        base: new THREE.Quaternion().setFromUnitVectors(Z_AXIS, curve.getTangentAt(t)),
        angle: Math.random() * Math.PI * 2,
        speed: (Math.random() < 0.5 ? -1 : 1) * (0.15 + Math.random() * 0.35),
        color: gradientAt(t).multiplyScalar(glow),
      };
    });
  }, [spacing, glow]);

  const scratch = useMemo(
    () => ({ matrix: new THREE.Matrix4(), spin: new THREE.Quaternion(), rotation: new THREE.Quaternion(), scale: new THREE.Vector3(1, 1, 1) }),
    [],
  );

  const writeMatrices = (elapsed) => {
    const mesh = meshRef.current;
    rings.forEach((ring, index) => {
      scratch.spin.setFromAxisAngle(Z_AXIS, ring.angle + elapsed * ring.speed);
      scratch.rotation.multiplyQuaternions(ring.base, scratch.spin);
      scratch.matrix.compose(ring.position, scratch.rotation, scratch.scale);
      mesh.setMatrixAt(index, scratch.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  };

  useLayoutEffect(() => {
    const mesh = meshRef.current;
    rings.forEach((ring, index) => mesh.setColorAt(index, ring.color));
    mesh.instanceColor.needsUpdate = true;
    writeMatrices(0);
  }, [rings]);

  useFrame((state) => {
    if (animate) writeMatrices(state.clock.elapsedTime);
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, rings.length]} frustumCulled={false}>
      <torusGeometry args={[TUNNEL_RADIUS * 0.86, 0.022, 8, 160, Math.PI * 1.35]} />
      <meshBasicMaterial toneMapped={false} />
    </instancedMesh>
  );
}
