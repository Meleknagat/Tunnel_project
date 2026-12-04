# The Humanity Crossing — HUMANITY 2046

Getlink / Eurotunnel challenge, Nuit de l'Info 2026: **Mission sous la Manche**.
A Channel Tunnel crossing that keeps working when the network disappears.

```powershell
npm install
npm run build
npm run preview
```

`npm run assets` regenerates the GLB tunnel parts (`scripts/build-assets.mjs`: three.js geometry →
gltf-transform → meshopt + quantization). The output is committed in `public/`, so a normal build does
not need it.

Open http://localhost:4173. Offline mode (service worker) only runs in this production build.
`npm run dev` (port 5173) is for development; add `?dev` to the URL for the event test panel.

## What it does

- **Intro** at the French terminal: offline readiness checklist (read from the real cache), demo (≈ 2 min) or full mode, 3D or 2D.
- **Geography intro**: map of the Strait of Dover → route → cutaway under the seabed → descent. Skippable.
- **Realistic 3D tunnel** (React Three Fiber + local GLB parts in `public/assets/channel-crossing/`, no remote assets) or a light **2D view**.
- **Visual identity "Carnet de traversée"**: an engineer's drawing sheet with railway signage — see `docs/design-direction.md`.
- **The five official events**, numbered as in the challenge: 1 shake · 2 dark mode · 3 English · 4 French · 5 family break.
- **Family Center**, four offline games: treasure hunt (linked to the red beacons in the tunnel), France vs UK quiz, Build the crossing, Memory.
- **Offline-first**: service worker + versioned Cache Storage, IndexedDB for progress, live connection state (online / unstable / offline / reconnecting).

## Structure

```text
src/
├── main.jsx                          restore saved state, register the worker, render
├── lib/
│   ├── offline/                      db.js (IndexedDB) · readiness.js · network.js · sw-register.js
│   ├── sound.js                      optional Web Audio sounds
│   └── webgl.js
├── features/humanity-crossing/       self-contained feature, ready to mount at /experiences/humanity-crossing
│   ├── HumanityCrossing.jsx          root: theme, language, shake, network monitor
│   ├── state/                        store.js (slices + persistence) · journey.js (event controller)
│   ├── data/                         events · i18n (FR/EN) · discoveries · quiz · build · memory
│   ├── components/                   Intro, MapIntro, JourneyView, Hud, Toasts, SettingsPanel, Tunnel2D, Arrival…
│   ├── scene/                        TunnelScene (lazy), parts (GLB loader/instancing), TunnelStructure, TunnelLighting, Beacons, JourneyCamera
│   ├── fonts/                        Barlow, Barlow Condensed, IBM Plex Mono (latin woff2, OFL)
│   └── family/                       FamilyCenter (lazy) + 4 games
└── experiments/neon-tunnel/          earlier neon demo, kept for reference (not bundled)
public/sw.js                          service worker; vite.config.js writes dist/precache-manifest.json
public/assets/channel-crossing/       GLB tunnel parts (precache group "models")
scripts/build-assets.mjs              generates and compresses those GLB files
```

## Docs

- `docs/requirements-mapping.md` — requirement → implementation → status
- `docs/offline-test-results.md` — what was tested, how, and what was fixed
- `docs/sources.md` — sources for every fact in the games
- `docs/design-direction.md` — art direction, tokens, components, motion rules
