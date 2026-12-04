import { Suspense, lazy, useEffect, useMemo, useRef, useState } from "react";
import { getState, setState, update, useStore } from "./state/store";
import { pushToast, startLoop } from "./state/journey";
import { startNetworkMonitor } from "../../lib/offline/network";
import { setRumble } from "../../lib/sound";
import { useReducedMotion } from "./hooks/useReducedMotion";
import { useT } from "./hooks/useT";
import { Intro } from "./components/Intro";
import { MapIntro } from "./components/MapIntro";
import { JourneyView } from "./components/JourneyView";
import { Arrival } from "./components/Arrival";
import { Toasts } from "./components/Toasts";
import { DiscoveryCard } from "./components/DiscoveryCard";
import { DevPanel } from "./components/DevPanel";
import { ErrorBoundary } from "./components/ErrorBoundary";
import { closeFamily } from "./state/journey";
import "./crossing.css";
import "./premium.css";

const SHAKE_MS = 900;

/**
 * THE HUMANITY CROSSING — Getlink / Eurotunnel challenge experience.
 * Self-contained feature module: mount it at /experiences/humanity-crossing
 * inside the HUMANITY 2046 museum, or on its own (as in this repository).
 */
export default function HumanityCrossing() {
  const t = useT();
  const lang = useStore((s) => s.lang);
  const theme = useStore((s) => s.theme);
  const screen = useStore((s) => s.journey.screen);
  const status = useStore((s) => s.journey.status);
  const family = useStore((s) => s.ui.family);
  const inspecting = useStore((s) => s.ui.inspecting);
  const shakeAt = useStore((s) => s.ui.shakeAt);
  const sound = useStore((s) => s.prefs.sound);
  const reducedMotion = useReducedMotion();
  const [shaking, setShaking] = useState(false);
  // a failed lazy import stays failed inside React.lazy, so "retry" builds a new one
  const [familyAttempt, setFamilyAttempt] = useState(0);
  const FamilyCenter = useMemo(() => lazy(() => import("./family/FamilyCenter")), [familyAttempt]);
  const dev = useRef(new URLSearchParams(window.location.search).has("dev")).current;

  // theme + language on <html>, so the whole document (and the browser UI) follows
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#121615" : "#ece8de");
  }, [theme]);
  useEffect(() => {
    document.documentElement.dataset.motion = reducedMotion ? "reduce" : "full";
  }, [reducedMotion]);

  // Event 1 — "Remous sous la Manche": a short, subtle shake of the interface
  useEffect(() => {
    if (!shakeAt || reducedMotion || Date.now() - shakeAt > SHAKE_MS) return;
    setShaking(true);
    const timer = setTimeout(() => setShaking(false), SHAKE_MS);
    return () => clearTimeout(timer);
  }, [shakeAt, reducedMotion]);

  useEffect(() => {
    startLoop();
    // A journey that was running before a refresh resumes paused, with a message.
    const s = getState();
    if (s.journey.status === "running") {
      update("journey", { status: "paused" });
      pushToast({ kind: "info", title: "toast.restored.title", message: "toast.restored.message", icon: "check" });
    }
    const monitor = startNetworkMonitor((next, previous) => {
      setState({ net: next });
      if (previous === null) return;
      if (next === "offline") pushToast({ kind: "net", net: "offline" });
      if (next === "degraded") pushToast({ kind: "net", net: "degraded" });
      if (next === "reconnecting") pushToast({ kind: "net", net: "reconnecting", duration: 3000 });
      if (next === "online" && previous !== "online") pushToast({ kind: "net", net: "online", duration: 4000 });
    });
    return () => monitor.stop();
  }, []);

  const running = status === "running" && screen === "journey" && !family && !inspecting;
  useEffect(() => {
    if (!sound) {
      setRumble(false);
      return;
    }
    setRumble(running);
  }, [sound, running]);

  return (
    <div className={`hc${shaking ? " is-shaking" : ""}`}>
      <a className="skip-link" href="#main">
        {t("a11y.skip")}
      </a>
      {screen === "intro" && <Intro />}
      {screen === "map" && <MapIntro />}
      {screen === "journey" && <JourneyView />}
      {screen === "arrival" && <Arrival />}

      {family && (
        <ErrorBoundary inline onRetry={() => setFamilyAttempt((n) => n + 1)} onClose={closeFamily}>
          <Suspense fallback={<div className="overlay-loading">{t("family.loading")}</div>}>
            <FamilyCenter />
          </Suspense>
        </ErrorBoundary>
      )}
      {inspecting && <DiscoveryCard />}
      <Toasts />
      {dev && <DevPanel />}
    </div>
  );
}
