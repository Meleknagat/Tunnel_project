// Page scroll progress (0 at the top, 1 at the bottom), read every frame by the camera.
// Kept outside React so scrolling never triggers a re-render.
export const scroll = { progress: 0 };

export function trackScroll(onChange) {
  const update = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    scroll.progress = max > 0 ? Math.min(Math.max(window.scrollY / max, 0), 1) : 0;
    onChange?.(scroll.progress);
  };

  update();
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  return () => {
    window.removeEventListener("scroll", update);
    window.removeEventListener("resize", update);
  };
}
