// Generates the local 3D parts of the Channel Tunnel as GLB files, then optimizes them
// (weld, quantize, meshopt) with gltf-transform. Run with:  node scripts/build-assets.mjs
// Output: public/assets/channel-crossing/*.glb — served and precached like any app file,
// so the 3D scene never depends on a remote service (Spline cloud or other).
//
// Units are metres. Every part is modelled at its place in the tunnel cross-section
// (x lateral, y up, tunnel axis along -z), matching src/features/humanity-crossing/scene/constants.js.
import { mkdirSync, statSync } from "node:fs";
import { join } from "node:path";
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { Document, NodeIO } from "@gltf-transform/core";
import { EXTMeshoptCompression, KHRMeshQuantization } from "@gltf-transform/extensions";
import { dedup, meshopt, prune, weld } from "@gltf-transform/functions";
import { MeshoptEncoder } from "meshoptimizer";

const OUT = "public/assets/channel-crossing";
const R = 3.8;
const wallX = (y) => Math.sqrt(Math.max(R * R - y * y, 0));

// ---------------------------------------------------------------- helpers

/** Bake a transform into a geometry and make it non-indexed with uv, so parts merge. */
function part(geometry, { x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0 } = {}) {
  const g = geometry.index ? geometry.toNonIndexed() : geometry;
  if (!g.attributes.uv) g.setAttribute("uv", new THREE.Float32BufferAttribute(new Float32Array((g.attributes.position.count) * 2), 2));
  const m = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new THREE.Vector3(1, 1, 1));
  g.applyMatrix4(m);
  for (const name of Object.keys(g.attributes)) if (!["position", "normal", "uv"].includes(name)) g.deleteAttribute(name);
  return g;
}
const box = (w, h, d, at) => part(new THREE.BoxGeometry(w, h, d), at);
const cyl = (r0, r1, h, seg, at) => part(new THREE.CylinderGeometry(r0, r1, h, seg), at);

/** Material description written into the GLB (the scene maps materials by name). */
const MATERIALS = {
  concrete: { color: [0.55, 0.54, 0.51], roughness: 0.92, metalness: 0 },
  grout: { color: [0.16, 0.155, 0.145], roughness: 1, metalness: 0 },
  railSteel: { color: [0.62, 0.63, 0.64], roughness: 0.3, metalness: 0.95 },
  rustSteel: { color: [0.33, 0.24, 0.18], roughness: 0.8, metalness: 0.5 },
  sleeper: { color: [0.47, 0.46, 0.43], roughness: 0.9, metalness: 0 },
  rubber: { color: [0.06, 0.06, 0.06], roughness: 0.85, metalness: 0 },
  galvanised: { color: [0.55, 0.57, 0.58], roughness: 0.45, metalness: 0.8 },
  housing: { color: [0.2, 0.21, 0.22], roughness: 0.55, metalness: 0.5 },
  diffuser: { color: [1, 0.98, 0.94], roughness: 0.3, metalness: 0, emissive: [1, 0.97, 0.9] },
  cabinet: { color: [0.48, 0.5, 0.5], roughness: 0.5, metalness: 0.55 },
  led: { color: [0.1, 0.9, 0.4], roughness: 0.4, metalness: 0, emissive: [0.15, 1, 0.45] },
  doorSteel: { color: [0.2, 0.25, 0.24], roughness: 0.45, metalness: 0.6 },
  sign: { color: [0.1, 0.55, 0.3], roughness: 0.4, metalness: 0, emissive: [0.12, 0.7, 0.36] },
  plate: { color: [0.92, 0.91, 0.86], roughness: 0.5, metalness: 0.1 },
  hazard: { color: [0.85, 0.66, 0.05], roughness: 0.6, metalness: 0 },
  copper: { color: [0.55, 0.36, 0.2], roughness: 0.35, metalness: 0.9 },
  signalRed: { color: [0.85, 0.18, 0.1], roughness: 0.3, metalness: 0, emissive: [0.9, 0.2, 0.1] },
};

async function writeGLB(file, groups) {
  const doc = new Document();
  const buffer = doc.createBuffer();
  const scene = doc.createScene(file);
  for (const [meshName, byMaterial] of Object.entries(groups)) {
    const mesh = doc.createMesh(meshName);
    for (const [materialName, parts] of Object.entries(byMaterial)) {
      const geometry = mergeGeometries(parts.filter(Boolean), false);
      geometry.computeBoundingBox();
      const def = MATERIALS[materialName];
      const material = doc
        .createMaterial(materialName)
        .setBaseColorFactor([...def.color, 1])
        .setRoughnessFactor(def.roughness)
        .setMetallicFactor(def.metalness);
      if (def.emissive) material.setEmissiveFactor(def.emissive);
      const accessor = (attr, type) => doc.createAccessor().setType(type).setArray(new Float32Array(attr.array)).setBuffer(buffer);
      const prim = doc
        .createPrimitive()
        .setMaterial(material)
        .setAttribute("POSITION", accessor(geometry.attributes.position, "VEC3"))
        .setAttribute("NORMAL", accessor(geometry.attributes.normal, "VEC3"))
        .setAttribute("TEXCOORD_0", accessor(geometry.attributes.uv, "VEC2"));
      mesh.addPrimitive(prim);
    }
    scene.addChild(doc.createNode(meshName).setMesh(mesh));
  }
  await MeshoptEncoder.ready;
  doc.createExtension(EXTMeshoptCompression).setRequired(true);
  doc.createExtension(KHRMeshQuantization).setRequired(true);
  await doc.transform(dedup(), weld(), prune({ keepAttributes: true }), meshopt({ encoder: MeshoptEncoder, level: "medium" }));
  const path = join(OUT, file);
  await new NodeIO().registerExtensions([EXTMeshoptCompression, KHRMeshQuantization]).registerDependencies({ "meshopt.encoder": MeshoptEncoder }).write(path, doc);
  console.log(`${path}  ${(statSync(path).size / 1024).toFixed(1)} KB`);
}

// ---------------------------------------------------------------- 1. lining ring
// One 1.5 m ring of 8 precast segments (7 + key). The inner face sits at R; joints are
// real grooves (chamfered to 3 cm deep) so they catch the light, plus grout-filled
// bolt pockets on each segment.
function liningRing() {
  const RING = 1.5;
  const SEGMENTS = 8;
  const gap = 0.012; // half joint width (rad·R ≈ m)
  const chamfer = 0.028;
  const depth = 0.03;
  const concrete = [];
  const pockets = [];
  const thetaSamples = (a0, a1) => {
    const g = gap / R;
    const c = chamfer / R;
    const inner = [];
    const n = 9;
    for (let i = 0; i <= n; i++) inner.push(a0 + g + c + ((a1 - a0 - 2 * g - 2 * c) * i) / n);
    return [a0, a0 + g, ...inner, a1 - g, a1];
  };
  const zSamples = [0, gap, gap + chamfer, 0.5, 1.0, RING - gap - chamfer, RING - gap, RING];
  const radiusAt = (edgeDistance) => R + depth * THREE.MathUtils.clamp(1 - (edgeDistance - gap) / chamfer, 0, 1);

  // key segment is narrower (like a real keystone), the others share the rest
  const key = (Math.PI * 2) / 20;
  const span = (Math.PI * 2 - key) / (SEGMENTS - 1);
  const start = Math.PI / 2 - key / 2; // key at the crown
  const bounds = [[start, start + key]];
  for (let i = 0; i < SEGMENTS - 1; i++) bounds.push([start + key + i * span, start + key + (i + 1) * span]);

  for (const [a0, a1] of bounds) {
    const ts = thetaSamples(a0, a1);
    const positions = [];
    const uvs = [];
    for (const z of zSamples) {
      for (const a of ts) {
        const edge = Math.min(Math.abs(a - a0) * R, Math.abs(a1 - a) * R, z, RING - z);
        const r = radiusAt(edge);
        positions.push(Math.cos(a) * r, Math.sin(a) * r, -z);
        uvs.push((a / (Math.PI * 2)) * 10, z / RING);
      }
    }
    const indices = [];
    const w = ts.length;
    for (let j = 0; j < zSamples.length - 1; j++) {
      for (let i = 0; i < w - 1; i++) {
        const a = j * w + i;
        const b = a + 1;
        const c = a + w;
        const d = c + 1;
        // faces point inwards (towards the axis)
        indices.push(a, b, c, b, d, c);
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
    g.setIndex(indices);
    g.computeVertexNormals();
    concrete.push(part(g));

    // two bolt pockets per segment near the leading ring joint, grout-filled (slightly recessed)
    for (const f of [0.3, 0.7]) {
      const a = a0 + (a1 - a0) * f;
      const r = R + 0.012;
      pockets.push(box(0.16, 0.12, 0.004, { x: Math.cos(a) * r, y: Math.sin(a) * r, z: -0.11, rz: a + Math.PI / 2, rx: Math.PI / 2 }));
    }
  }
  return writeGLB("lining-ring.glb", { ring: { concrete, grout: pockets } });
}

// ---------------------------------------------------------------- 2. track module
// 0.6 m of track: two UIC 60 rails (exact profile dimensions), a Sonneville LVT twin-block
// sleeper (two concrete blocks in rubber boots, as used in the Channel Tunnel), rail pads
// and fastening clips.
function railProfile() {
  const s = new THREE.Shape();
  // half-profile mirrored; metres
  const pts = [
    [0.075, 0],
    [0.075, 0.0115],
    [0.0175, 0.035],
    [0.00825, 0.06],
    [0.00825, 0.13],
    [0.0255, 0.14],
    [0.036, 0.15],
    [0.036, 0.168],
    [0.03, 0.172],
  ];
  s.moveTo(-pts[0][0], 0);
  for (const [x, y] of pts) s.lineTo(x, y);
  for (const [x, y] of [...pts].reverse()) s.lineTo(-x, y);
  return s;
}

function trackModule() {
  const LEN = 0.6;
  const GAUGE = 1.435;
  const RAIL_BASE = -2.208;
  const rails = [];
  const pads = [];
  const blocks = [];
  const boots = [];
  const clips = [];
  const profile = new THREE.ExtrudeGeometry(railProfile(), { depth: LEN, bevelEnabled: false, curveSegments: 1 });
  for (const side of [-1, 1]) {
    const x = (side * (GAUGE + 0.072)) / 2; // gauge is measured between inner faces of the heads
    rails.push(part(profile.clone(), { x, y: RAIL_BASE, z: -LEN }));
    pads.push(box(0.16, 0.007, 0.18, { x, y: RAIL_BASE - 0.0035, z: -0.3 }));
    blocks.push(box(0.68, 0.16, 0.28, { x, y: RAIL_BASE - 0.007 - 0.08, z: -0.3 }));
    boots.push(box(0.71, 0.03, 0.31, { x, y: RAIL_BASE - 0.007 - 0.145, z: -0.3 }));
    for (const dx of [-0.085, 0.085]) {
      clips.push(box(0.05, 0.022, 0.06, { x: x + dx, y: RAIL_BASE + 0.016, z: -0.3 }));
      clips.push(cyl(0.012, 0.012, 0.05, 8, { x: x + dx * 1.45, y: RAIL_BASE + 0.02, z: -0.3 }));
    }
  }
  // central drainage channel curbs & inspection grate between the rails
  blocks.push(box(0.06, 0.06, LEN, { x: -0.22, y: RAIL_BASE - 0.02, z: -LEN / 2 }));
  blocks.push(box(0.06, 0.06, LEN, { x: 0.22, y: RAIL_BASE - 0.02, z: -LEN / 2 }));
  const grate = [
    box(0.38, 0.016, 0.06, { x: 0, y: RAIL_BASE - 0.012, z: -0.15 }),
    box(0.38, 0.016, 0.06, { x: 0, y: RAIL_BASE - 0.012, z: -0.45 }),
  ];
  return writeGLB("track-module.glb", { track: { railSteel: rails, rubber: [...pads, ...boots], sleeper: blocks, galvanised: [...clips, ...grate] } });
}

// ---------------------------------------------------------------- 3. LED luminaire
function luminaire() {
  const y = 1.7;
  const x = -wallX(y);
  const housing = [
    box(0.13, 0.12, 1.3, { x: x + 0.16, y, z: -0.65 }),
    box(0.03, 0.16, 0.06, { x: x + 0.06, y, z: -0.15 }),
    box(0.03, 0.16, 0.06, { x: x + 0.06, y, z: -1.15 }),
    box(0.12, 0.03, 0.06, { x: x + 0.1, y: y + 0.07, z: -0.15 }),
    box(0.12, 0.03, 0.06, { x: x + 0.1, y: y + 0.07, z: -1.15 }),
  ];
  const diffuser = [box(0.012, 0.075, 1.22, { x: x + 0.23, y, z: -0.65 })];
  return writeGLB("luminaire.glb", { luminaire: { housing, diffuser } });
}

// ---------------------------------------------------------------- 4. equipment cabinet
function cabinet() {
  const y = -0.45;
  const x = wallX(y) - 0.3;
  const body = [box(0.5, 0.9, 0.8, { x, y, z: 0 })];
  const doorLines = [
    box(0.006, 0.86, 0.008, { x: x - 0.252, y, z: 0 }), // split between the two doors
    box(0.006, 0.008, 0.76, { x: x - 0.252, y: y + 0.3, z: 0 }),
    ...[-0.12, -0.08, -0.04].map((dy) => box(0.01, 0.012, 0.3, { x: x - 0.254, y: y + dy - 0.2, z: 0.2 })), // louvres
    ...[-0.12, -0.08, -0.04].map((dy) => box(0.01, 0.012, 0.3, { x: x - 0.254, y: y + dy - 0.2, z: -0.2 })),
  ];
  const handles = [box(0.03, 0.12, 0.02, { x: x - 0.27, y, z: 0.04 }), box(0.03, 0.12, 0.02, { x: x - 0.27, y, z: -0.04 })];
  const plinth = [box(0.52, 0.06, 0.82, { x, y: y - 0.47, z: 0 })];
  const led = [box(0.02, 0.04, 0.04, { x: x - 0.26, y: y + 0.38, z: 0.3 }), box(0.02, 0.04, 0.04, { x: x - 0.26, y: y + 0.38, z: 0.24 })];
  return writeGLB("cabinet.glb", { cabinet: { cabinet: body, grout: doorLines, galvanised: handles, housing: plinth, led } });
}

// ---------------------------------------------------------------- 5. cross-passage door
// Door to the cross-passage (towards the service tunnel), on the walkway side.
function crossPassage() {
  const x = -wallX(-1.45) + 0.02;
  const frame = [
    box(0.16, 2.3, 0.14, { x, y: -0.3, z: 0.73 }),
    box(0.16, 2.3, 0.14, { x, y: -0.3, z: -0.73 }),
    box(0.16, 0.16, 1.6, { x, y: 0.87, z: 0 }),
  ];
  const surround = [box(0.08, 2.7, 2.2, { x: x - 0.05, y: -0.2, z: 0 })];
  const leaf = [box(0.05, 2.0, 1.3, { x: x + 0.05, y: -0.35, z: 0 })];
  const bar = [box(0.04, 0.04, 1.0, { x: x + 0.1, y: -0.45, z: 0 }), box(0.06, 0.06, 0.04, { x: x + 0.09, y: -0.45, z: 0.45 }), box(0.06, 0.06, 0.04, { x: x + 0.09, y: -0.45, z: -0.45 })];
  const hazard = [box(0.17, 0.08, 1.6, { x, y: -1.4, z: 0 })];
  const sign = [box(0.04, 0.24, 0.62, { x: x + 0.1, y: 1.12, z: 0 })];
  const signBox = [box(0.05, 0.28, 0.66, { x: x + 0.07, y: 1.12, z: 0 })];
  const plate = [box(0.02, 0.18, 0.4, { x: x + 0.09, y: 0.45, z: 0 })];
  return writeGLB("cross-passage.glb", {
    door: { concrete: surround, galvanised: frame, doorSteel: leaf, railSteel: bar, hazard, housing: signBox },
    sign: { sign },
    plate: { plate },
  });
}

// ---------------------------------------------------------------- 6. overhead line support + PK marker
function catenarySupport() {
  const top = Math.sqrt(R * R) - 0.02;
  const steel = [
    cyl(0.035, 0.035, top - 3.62, 10, { x: 0.35, y: (top + 3.62) / 2, z: 0 }),
    box(0.32, 0.18, 0.12, { x: 0.35, y: top - 0.05, z: 0 }), // ceiling plate
    cyl(0.025, 0.025, 0.45, 8, { x: 0.15, y: 3.66, z: 0, rz: Math.PI / 2 }), // cantilever arm
    cyl(0.015, 0.015, 0.24, 8, { x: 0.02, y: 3.53, z: 0, rz: 0.4 }), // registration arm
  ];
  const insulators = [];
  for (let i = 0; i < 5; i++) insulators.push(cyl(0.045, 0.045, 0.025, 12, { x: 0.32 - i * 0.04, y: 3.66, z: 0, rz: Math.PI / 2 }));
  const clamp = [box(0.05, 0.04, 0.05, { x: 0, y: 3.62, z: 0 })];
  return writeGLB("catenary-support.glb", { support: { galvanised: steel, rubber: insulators, copper: clamp } });
}

function pkMarker() {
  // kilometre marker plate on the right wall, at eye level
  const y = 1.0;
  const x = wallX(y) - 0.06;
  const back = [box(0.04, 0.42, 0.62, { x, y, z: 0 })];
  const face = [box(0.01, 0.38, 0.58, { x: x - 0.025, y, z: 0 })];
  return writeGLB("pk-marker.glb", { pkBack: { housing: back }, pkFace: { plate: face } });
}

// ---------------------------------------------------------------- 7. open-air catenary portal gantry + railway signal
function portalGantry() {
  const mastX = 3.2;
  const mastH = 7.4;
  const baseY = -2.25;
  const beamY = 4.75;
  const steel = [
    // twin vertical steel masts
    box(0.24, mastH, 0.24, { x: -mastX, y: baseY + mastH / 2, z: 0 }),
    box(0.24, mastH, 0.24, { x: mastX, y: baseY + mastH / 2, z: 0 }),
    // upper and lower truss chords
    box(mastX * 2 + 0.5, 0.14, 0.22, { x: 0, y: beamY, z: 0 }),
    box(mastX * 2 + 0.5, 0.12, 0.22, { x: 0, y: beamY - 0.48, z: 0 }),
    // diagonal truss webs
    ...[-2.4, -1.2, 0, 1.2, 2.4].map((x) => box(0.08, 0.54, 0.14, { x, y: beamY - 0.24, z: 0, rz: 0.55 })),
    // central drop-tube to catenary messenger wire
    cyl(0.035, 0.035, 1.05, 10, { x: 0.28, y: 4.1, z: 0 }),
    cyl(0.022, 0.022, 0.5, 8, { x: 0.12, y: 3.66, z: 0, rz: Math.PI / 2 }),
  ];
  const concrete = [
    box(0.62, 0.35, 0.62, { x: -mastX, y: baseY + 0.15, z: 0 }),
    box(0.62, 0.35, 0.62, { x: mastX, y: baseY + 0.15, z: 0 }),
  ];
  // railway wayside signal mounted on right mast
  const sigX = mastX - 0.45;
  const housing = [
    box(0.32, 0.95, 0.26, { x: sigX, y: 1.65, z: 0.14 }),
    box(0.2, 0.1, 0.12, { x: sigX + 0.22, y: 1.65, z: 0 }),
  ];
  const led = [cyl(0.08, 0.08, 0.04, 14, { x: sigX, y: 1.88, z: 0.28, rx: Math.PI / 2 })];
  const signalRed = [cyl(0.08, 0.08, 0.04, 14, { x: sigX, y: 1.44, z: 0.28, rx: Math.PI / 2 })];
  const insulators = [];
  for (let i = 0; i < 4; i++) insulators.push(cyl(0.045, 0.045, 0.028, 12, { x: 0.25 - i * 0.04, y: 3.66, z: 0, rz: Math.PI / 2 }));
  return writeGLB("portal-gantry.glb", {
    gantry: { galvanised: steel, concrete, housing, rubber: insulators, led, signalRed },
  });
}

// ---------------------------------------------------------------- 8. structural portal collar & cavern arch
function crossoverArch() {
  const SEG = 20;
  const ribs = [];
  const concrete = [];
  const hazard = [];
  const leds = [];
  for (let i = 0; i < SEG; i++) {
    const a = -0.15 + ((Math.PI + 0.3) * i) / (SEG - 1);
    const x = Math.cos(a) * (R - 0.08);
    const y = Math.sin(a) * (R - 0.08);
    if (y < -2.1) continue;
    ribs.push(box(0.24, 0.32, 0.95, { x, y, z: 0, rz: a }));
    if (i % 4 === 0) leds.push(box(0.04, 0.2, 0.5, { x: Math.cos(a) * (R - 0.21), y: Math.sin(a) * (R - 0.21), z: 0, rz: a }));
  }
  concrete.push(box(1.1, 3.8, 1.4, { x: -R - 0.35, y: -0.3, z: 0 }));
  concrete.push(box(1.1, 3.8, 1.4, { x: R + 0.35, y: -0.3, z: 0 }));
  hazard.push(box(0.08, 1.8, 1.42, { x: -R + 0.2, y: -1.1, z: 0 }));
  hazard.push(box(0.08, 1.8, 1.42, { x: R - 0.2, y: -1.1, z: 0 }));
  return writeGLB("crossover-arch.glb", {
    arch: { housing: ribs, concrete, hazard, led: leds },
  });
}

mkdirSync(OUT, { recursive: true });
await liningRing();
await trackModule();
await luminaire();
await cabinet();
await crossPassage();
await catenarySupport();
await pkMarker();
await portalGantry();
await crossoverArch();
