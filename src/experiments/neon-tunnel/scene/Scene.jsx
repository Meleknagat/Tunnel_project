import { Bloom, EffectComposer, ToneMapping, Vignette } from "@react-three/postprocessing";
import { ToneMappingMode } from "postprocessing";
import { BACKGROUND } from "./curve";
import { CameraRig } from "./CameraRig";
import { TunnelWalls } from "./TunnelWalls";
import { Rings } from "./Rings";
import { Particles } from "./Particles";
import { Portal } from "./Portal";

export function Scene({ reducedMotion = false }) {
  const animate = !reducedMotion;

  return (
    <>
      <color attach="background" args={[BACKGROUND]} />
      <CameraRig parallax={reducedMotion ? 0.3 : 1} />

      <TunnelWalls animate={animate} />
      <Rings animate={animate} />
      <Particles />
      <Portal animate={animate} />

      {/* The Canvas is `flat`, so tone mapping happens once, here, after bloom */}
      <EffectComposer multisampling={4}>
        <Bloom mipmapBlur luminanceThreshold={0.55} luminanceSmoothing={0.2} intensity={1.15} radius={0.72} />
        <ToneMapping mode={ToneMappingMode.NEUTRAL} />
        <Vignette offset={0.28} darkness={0.7} />
      </EffectComposer>
    </>
  );
}
