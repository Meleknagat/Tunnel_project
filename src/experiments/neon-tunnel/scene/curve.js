import * as THREE from "three";

// Everything in the scene follows this one path: walls, rings, particles, camera.
// Change the point formula to reshape the whole tunnel.
const POINT_COUNT = 16;
const STEP = 28; // distance between control points along -z

function buildCurve() {
  const points = [];
  for (let i = 0; i < POINT_COUNT; i++) {
    points.push(new THREE.Vector3(Math.sin(i * 0.8) * 18, Math.cos(i * 0.55) * 9, -i * STEP));
  }
  return new THREE.CatmullRomCurve3(points, false, "centripetal");
}

export const curve = buildCurve();
export const curveLength = curve.getLength();

export const TUNNEL_RADIUS = 3;
export const BACKGROUND = "#05060f";

// Gradient along the tunnel: start → middle → end.
export const PALETTE = ["#7c5cff", "#22d3ee", "#ff5fa2"];
const paletteColors = PALETTE.map((hex) => new THREE.Color(hex));

export function gradientAt(t, target = new THREE.Color()) {
  const [a, b, c] = paletteColors;
  return t < 0.5 ? target.copy(a).lerp(b, t * 2) : target.copy(b).lerp(c, (t - 0.5) * 2);
}
