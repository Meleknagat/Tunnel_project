import { createHash } from "node:crypto";
import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// After a production build, list every emitted file in dist/precache-manifest.json.
// The service worker precaches exactly this list, and the offline-readiness check
// verifies it entry by entry, so "ready for offline" is never a guess.
function precacheManifest() {
  let outDir = "dist";
  return {
    name: "humanity-crossing-precache-manifest",
    apply: "build",
    configResolved(config) {
      outDir = config.build.outDir;
    },
    closeBundle() {
      const skip = new Set(["sw.js", "precache-manifest.json", "ping.txt"]);
      const walk = (dir) =>
        readdirSync(dir).flatMap((name) => {
          const path = join(dir, name);
          return statSync(path).isDirectory() ? walk(path) : [path];
        });

      const hash = createHash("sha256");
      const files = walk(outDir)
        .map((path) => ({ path, url: "/" + relative(outDir, path).split(sep).join("/") }))
        .filter(({ url }) => !skip.has(url.slice(1)) && !url.endsWith(".map"))
        .sort((a, b) => a.url.localeCompare(b.url))
        .map(({ path, url }) => {
          const content = readFileSync(path);
          hash.update(url).update(content);
          return { url, bytes: content.length, group: groupOf(url) };
        });

      files.unshift({ url: "/", bytes: 0, group: "app" });
      const version = hash.digest("hex").slice(0, 12);
      writeFileSync(join(outDir, "precache-manifest.json"), JSON.stringify({ version, files }, null, 2));
      // Stamp the version into sw.js: browsers only install a new worker when its
      // bytes change, so every release must change it.
      const swPath = join(outDir, "sw.js");
      writeFileSync(swPath, `// build ${version}\n` + readFileSync(swPath, "utf8"));
    },
  };
}

function groupOf(url) {
  if (url.startsWith("/assets/channel-crossing/")) return "models"; // local GLB tunnel parts
  if (/\/assets\/(TunnelScene|Scene3D|IntroDiorama3D|MapIntro3D|SpecimenViewer3D|TreasureHunt3D|BuildCrossing3D|three-)/i.test(url)) return "scene3d";
  if (/\/assets\/FamilyCenter-/i.test(url)) return "games";
  if (url.startsWith("/icons/") || url.endsWith(".webmanifest")) return "icons";
  return "app";
}

export default defineConfig({
  plugins: [react(), precacheManifest()],
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: "Scene3D",
              test: /node_modules[\\/](three|@react-three|postprocessing|three-stdlib|maath|troika|suspend-react|camera-controls|meshline|detect-gpu)/,
              priority: 20,
            },
          ],
        },
      },
    },
  },
  server: { port: 5173, strictPort: true },
  preview: { port: 4173, strictPort: true },
});
