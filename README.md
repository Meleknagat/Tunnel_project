# The Humanity Crossing — HUMANITY 2046

Getlink / Eurotunnel challenge, Nuit de l'Info 2026: **Mission sous la Manche**.
A Channel Tunnel crossing that keeps working when the network is unavailable or too slow.

> **Jury :** commencez par [JURY-START-HERE.md](./JURY-START-HERE.md) pour les liens de démo, les instructions hors ligne, le dépôt et la vidéo.

```powershell
npm install
npm run build
npm run preview
```

`npm run assets` regenerates the GLB tunnel parts (`scripts/build-assets.mjs`: three.js geometry →
gltf-transform → meshopt + quantization). The output is committed in `public/`, so a normal build does
not need it.

Open http://localhost:4173. Offline mode (service worker) only runs in this production build.
When integrated, keep `HumanityCrossing` mounted while the host site is online: this module renders
nothing on a healthy connection, takes over for offline or degraded connectivity, and returns to
the host after the connection is stable again.

`npm run dev` (port 5173) is for development. Use `?offlinePreview` or `?degradedPreview` to
simulate the local crossing; add `&dev` to either URL to show the event test panel. These previews
test the UI state, not actual network throttling.

## What it does

- **Host-friendly fallback**: the module stays visually absent on a healthy connection, then presents the guided crossing when offline or degraded; it returns to the host after connectivity is stable.
- **Geography intro**: interactive map of the Strait of Dover → route → cutaway under the seabed → descent.
- **Realistic 3D tunnel** (React Three Fiber + local GLB parts in `public/assets/channel-crossing/`, no remote assets) or a light **2D view**.
- **Visual identity "Carnet de traversée"**: an engineer's drawing sheet with railway signage — see `docs/design-direction.md`.
- **The five official events**, numbered as in the challenge: 1 shake · 2 dark mode · 3 English · 4 French · 5 family break.
- **Family Center**, seven bilingual offline activities: treasure hunt (linked to the red beacons in the tunnel), France vs UK quiz, Build the crossing, Memory, Emergency Protocol, Train Control, and Tunnel Survey.
- **Living museum**, an optional arrival experience connecting the tunnel's engineering to cooperation, mobility and shared human achievement; includes progress reflection and interpretive discovery cards.
- **The Journey to 2046**, an independent bilingual timeline from 2006 to 2046, with cited historical milestones, clearly labelled future scenarios, and an optional locally saved visitor idea.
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
│   ├── components/                   Intro, MapIntro, JourneyView, Hud, Arrival, HumanityMuseum, discovery cards…
│   ├── scene/                        TunnelScene (lazy), parts (GLB loader/instancing), TunnelStructure, TunnelLighting, Beacons, JourneyCamera
│   ├── fonts/                        Barlow, Barlow Condensed, IBM Plex Mono (latin woff2, OFL)
│   └── family/                       FamilyCenter (lazy) + 7 activities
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
- `docs/presentation-jury.md` — slide content, speaker notes, offline architecture, demo flow, and verified limitations
