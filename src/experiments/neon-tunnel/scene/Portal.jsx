import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Environment, Float, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import { PALETTE, curve } from "./curve";

const Z_AXIS = new THREE.Vector3(0, 0, 1);

// The glossy object waiting at the end of the tunnel, plus the bright exit behind it.
// Swap the torus knot for your own model (useGLTF) or a Spline export.
export function Portal({ animate = true }) {
  const knotRef = useRef();

  const { position, facing, exitPosition } = useMemo(() => {
    const end = curve.getPointAt(1);
    const tangent = curve.getTangentAt(1);
    return {
      position: end,
      facing: new THREE.Quaternion().setFromUnitVectors(Z_AXIS, tangent.clone().negate()),
      exitPosition: end.clone().addScaledVector(tangent, 9),
    };
  }, []);

  useFrame((_, delta) => {
    if (!animate) return;
    knotRef.current.rotation.x += delta * 0.18;
    knotRef.current.rotation.y += delta * 0.26;
  });

  return (
    <>
      {/* Colored light cards, baked once into reflections for the glossy material */}
      <Environment resolution={256} frames={1}>
        <Lightformer form="ring" color={PALETTE[0]} intensity={5} position={[0, 0, -6]} scale={8} />
        <Lightformer form="rect" color={PALETTE[1]} intensity={4} position={[6, 3, 2]} rotation-y={-Math.PI / 2} scale={[8, 3, 1]} />
        <Lightformer form="rect" color={PALETTE[2]} intensity={4} position={[-6, -2, 2]} rotation-y={Math.PI / 2} scale={[8, 3, 1]} />
        <Lightformer form="circle" color="#ffffff" intensity={2} position={[0, 6, 4]} scale={3} />
      </Environment>

      <group position={position}>
        <Float speed={animate ? 1.6 : 0} rotationIntensity={0.4} floatIntensity={0.6}>
          <mesh ref={knotRef}>
            <torusKnotGeometry args={[1.05, 0.34, 256, 32]} />
            <meshPhysicalMaterial
              color="#ffffff"
              metalness={0.55}
              roughness={0.12}
              clearcoat={1}
              clearcoatRoughness={0.08}
              iridescence={1}
              iridescenceIOR={1.35}
              iridescenceThicknessRange={[120, 480]}
            />
          </mesh>
        </Float>
        <pointLight color={PALETTE[2]} intensity={30} distance={18} />
      </group>

      <mesh position={exitPosition} quaternion={facing}>
        <circleGeometry args={[3.2, 64]} />
        <meshBasicMaterial color={new THREE.Color(PALETTE[2]).multiplyScalar(2.2)} toneMapped={false} />
      </mesh>
    </>
  );
}
