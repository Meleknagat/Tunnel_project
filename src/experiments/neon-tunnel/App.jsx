import { useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Scene } from "./scene/Scene";
import { curve } from "./scene/curve";
import { trackScroll } from "./scroll";

const START = curve.getPointAt(0).toArray();

const SECTIONS = [
  {
    kicker: "01 · Path",
    title: "One curve drives everything",
    body: "The walls, rings, particles and camera all follow a single spline. Edit the points in src/scene/curve.js and the whole tunnel reshapes.",
    align: "left",
  },
  {
    kicker: "02 · Light",
    title: "Neon from bloom, not textures",
    body: "Rings and wall lines render brighter than white. The bloom pass turns that extra energy into glow.",
    align: "right",
  },
  {
    kicker: "03 · Surface",
    title: "A shader paints the walls",
    body: "Grid lines, the color gradient and the depth fade come from one small fragment shader in TunnelWalls.jsx.",
    align: "left",
  },
];

function useReducedMotion() {
  const [reduced, setReduced] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setReduced(query.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);
  return reduced;
}

// Fades each section in as it scrolls into view.
function useReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.target.classList.toggle("is-visible", entry.isIntersecting)),
      { threshold: 0.35 },
    );
    document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);
}

export default function App() {
  const reducedMotion = useReducedMotion();
  const barRef = useRef();
  useReveal();

  useEffect(
    () =>
      trackScroll((progress) => {
        if (barRef.current) barRef.current.style.transform = `scaleY(${progress})`;
      }),
    [],
  );

  return (
    <>
      <div className="stage" aria-hidden="true">
        <Canvas
          flat
          dpr={[1, 2]}
          gl={{ antialias: false, powerPreference: "high-performance" }}
          camera={{ fov: 60, near: 0.1, far: 220, position: START }}
          eventSource={document.getElementById("root")}
          eventPrefix="client"
        >
          <Scene reducedMotion={reducedMotion} />
        </Canvas>
      </div>

      <main className="content">
        <section className="section section--center">
          <div className="hero reveal">
            <p className="pill">Scroll-driven 3D · React Three Fiber</p>
            <h1 className="title">Tunnel</h1>
            <p className="lead">Scroll to fly through. Move your mouse to look around.</p>
          </div>
          <div className="cue" aria-hidden="true">
            <span />
          </div>
        </section>

        {SECTIONS.map((section) => (
          <section key={section.kicker} className={`section section--${section.align}`}>
            <article className="card reveal">
              <p className="kicker">{section.kicker}</p>
              <h2>{section.title}</h2>
              <p>{section.body}</p>
            </article>
          </section>
        ))}

        <section className="section section--center">
          <article className="card card--end reveal">
            <p className="kicker">04 · Arrival</p>
            <h2>Light at the end</h2>
            <p>Swap this object for your own model or a Spline scene in Portal.jsx.</p>
            <button type="button" className="button" onClick={() => window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" })}>
              Back to the start
            </button>
          </article>
        </section>
      </main>

      <div className="progress" aria-hidden="true">
        <span ref={barRef} />
      </div>
    </>
  );
}
