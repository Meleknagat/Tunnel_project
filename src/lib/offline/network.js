// Connection monitor: online / degraded / offline / reconnecting.
// navigator.onLine alone is not trusted; a tiny uncached probe (/ping.txt, 3 bytes)
// confirms the network on reconnection and once a minute while the page is visible.
const PROBE_URL = "/ping.txt";
const SLOW_MS = 2500;
const TIMEOUT_MS = 5000;
const HEALTHY_MS = 30000; // one 3-byte request every 30 s while all is well
const RETRY_MS = [4000, 8000, 15000, 30000]; // backoff while degraded or offline

export function startNetworkMonitor(onChange) {
  let state = navigator.onLine ? "online" : "offline";
  let timer;
  let failures = 0;
  let stopped = false;
  const set = (next) => {
    if (next !== state) {
      const previous = state;
      state = next;
      onChange(next, previous);
    }
  };

  const schedule = () => {
    clearTimeout(timer);
    if (stopped) return;
    const wait = state === "online" ? HEALTHY_MS : RETRY_MS[Math.min(failures, RETRY_MS.length - 1)];
    timer = setTimeout(() => (document.visibilityState === "visible" ? probe() : schedule()), wait);
  };

  async function probe() {
    if (!navigator.onLine) {
      set("offline");
      return schedule();
    }
    const controller = new AbortController();
    const abort = setTimeout(() => controller.abort(), TIMEOUT_MS);
    const started = performance.now();
    try {
      const response = await fetch(`${PROBE_URL}?t=${Date.now()}`, { cache: "no-store", signal: controller.signal });
      if (!response.ok) throw new Error(String(response.status));
      const wasDown = state === "offline" || state === "degraded";
      failures = 0;
      if (wasDown) {
        set("reconnecting");
        setTimeout(() => set("online"), 1500);
      } else {
        set(performance.now() - started > SLOW_MS ? "degraded" : "online");
      }
    } catch {
      failures += 1;
      set(failures >= 2 || !navigator.onLine ? "offline" : "degraded");
    } finally {
      clearTimeout(abort);
      schedule();
    }
  }

  const onOffline = () => {
    set("offline");
    schedule();
  };
  const onOnline = () => {
    set("reconnecting");
    clearTimeout(timer);
    timer = setTimeout(probe, 1200);
  };
  const onVisible = () => document.visibilityState === "visible" && probe();

  window.addEventListener("offline", onOffline);
  window.addEventListener("online", onOnline);
  document.addEventListener("visibilitychange", onVisible);
  onChange(state, null);
  probe();

  return {
    probe,
    stop() {
      stopped = true;
      clearTimeout(timer);
      window.removeEventListener("offline", onOffline);
      window.removeEventListener("online", onOnline);
      document.removeEventListener("visibilitychange", onVisible);
    },
  };
}
