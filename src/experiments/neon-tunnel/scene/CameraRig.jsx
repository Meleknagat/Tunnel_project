import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { curve } from "./curve";
import { scroll } from "../scroll";

const { damp } = THREE.MathUtils;
const END = 0.985; // stop just short of the object at the end
const LOOK_AHEAD = 0.02;

// Flies the camera along the curve from page scroll, with a little mouse parallax.
export function CameraRig({ parallax = 1 }) {
  const smoothed = useRef({ progress: scroll.progress, x: 0, y: 0 });
  const v = useMemo(
    () => ({
      position: new THREE.Vector3(),
      target: new THREE.Vector3(),
      forward: new THREE.Vector3(),
      right: new THREE.Vector3(),
      up: new THREE.Vector3(),
      worldUp: new THREE.Vector3(0, 1, 0),
    }),
    [],
  );

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.1);
    const s = smoothed.current;
    s.progress = damp(s.progress, scroll.progress, 3.2, delta);
    s.x = damp(s.x, state.pointer.x, 2.5, delta);
    s.y = damp(s.y, state.pointer.y, 2.5, delta);

    const t = s.progress * END;
    curve.getPointAt(t, v.position);
    curve.getPointAt(Math.min(t + LOOK_AHEAD, 1), v.target);

    v.forward.subVectors(v.target, v.position).normalize();
    v.right.crossVectors(v.forward, v.worldUp).normalize();
    v.up.crossVectors(v.right, v.forward);

    state.camera.position
      .copy(v.position)
      .addScaledVector(v.right, s.x * 0.9 * parallax)
      .addScaledVector(v.up, s.y * 0.6 * parallax);
    state.camera.lookAt(v.target);
  });

  return null;
}
