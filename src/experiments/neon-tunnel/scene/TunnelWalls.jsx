import { useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { BACKGROUND, PALETTE, TUNNEL_RADIUS, curve, curveLength } from "./curve";

const vertexShader = /* glsl */ `
  varying vec2 vUv;
  varying float vDepth;

  void main() {
    vUv = uv;
    vec4 viewPosition = modelViewMatrix * vec4(position, 1.0);
    vDepth = -viewPosition.z;
    gl_Position = projectionMatrix * viewPosition;
  }
`;

const fragmentShader = /* glsl */ `
  uniform float uTime;
  uniform float uLength;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform vec3 uColorC;
  uniform vec3 uBackground;
  uniform float uFogNear;
  uniform float uFogFar;

  varying vec2 vUv;
  varying float vDepth;

  // Anti-aliased line at every integer value of x.
  float gridLine(float x, float width) {
    float distanceToLine = abs(fract(x - 0.5) - 0.5);
    float blur = fwidth(x);
    return 1.0 - smoothstep(width - blur, width + blur, distanceToLine);
  }

  void main() {
    float along = vUv.x;  // 0 at the start of the tube, 1 at the end
    float around = vUv.y; // 0..1 around the circumference

    vec3 tint = along < 0.5
      ? mix(uColorA, uColorB, along * 2.0)
      : mix(uColorB, uColorC, (along - 0.5) * 2.0);

    float distanceAlong = along * uLength;
    float rings = gridLine(distanceAlong * 0.5 - uTime * 0.8, 0.012);
    float seams = gridLine(around * 28.0, 0.01);
    float pulse = pow(0.5 + 0.5 * sin(distanceAlong * 0.12 - uTime * 2.2), 12.0);

    vec3 color = tint * 0.02;
    color += tint * rings * 0.9;
    color += tint * seams * (0.25 + pulse * 2.2);

    float fog = smoothstep(uFogNear, uFogFar, vDepth);
    gl_FragColor = vec4(mix(color, uBackground, fog), 1.0);
  }
`;

export function TunnelWalls({ animate = true }) {
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uLength: { value: curveLength },
      uColorA: { value: new THREE.Color(PALETTE[0]) },
      uColorB: { value: new THREE.Color(PALETTE[1]) },
      uColorC: { value: new THREE.Color(PALETTE[2]) },
      uBackground: { value: new THREE.Color(BACKGROUND) },
      uFogNear: { value: 6 },
      uFogFar: { value: 70 },
    }),
    [],
  );

  useFrame((_, delta) => {
    if (animate) uniforms.uTime.value += delta;
  });

  return (
    <mesh>
      <tubeGeometry args={[curve, 900, TUNNEL_RADIUS, 64, false]} />
      <shaderMaterial
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        side={THREE.BackSide}
      />
    </mesh>
  );
}
