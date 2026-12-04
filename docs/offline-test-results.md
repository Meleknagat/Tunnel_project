# Offline test results

## Run 3 — 2026-12-04, latest production build

`npm run build` + `npm run preview` on a fresh origin, tested in Chromium with its network
emulation. Build passed; Vite still reports the existing large lazy 3D chunk warning.

| Scenario | Steps | Result |
|---|---|---|
| A — cache readiness | Open online and wait for the service worker | ✅ worker active; app 13/13, 3D 6/6, models 9/9, games 2/2, icons 2/2; "Prêt hors connexion" |
| B — network lost | Enable browser offline mode | ✅ network indicator changed to "Hors ligne"; app and cache status remained available |
| B — offline reload and 3D | Reload offline, open Family Center and Treasure Hunt | ✅ cached shell loaded; 3D treasure canvas rendered from cached assets |
| D — reconnection | Restore browser network | ✅ "Hors ligne" → "Reconnexion" → "En ligne" without reloading |
| Family games offline | On the previous production build (game code unchanged by this run's GSAP guard), play through each game | ✅ quiz result after six questions; Build Crossing level 1 complete and level 2 available; Memory 6/6 pairs; Treasure Hunt 8/8 |

The latest build also includes a guard to skip the GSAP card animation on game-detail screens,
where the game cards are not rendered.

## Run 2 — 2026-12-04, after the "Carnet de traversée" redesign

Production build (`npm run build` + `npm run preview`) in the desktop app's built-in Chromium.
Tested on `http://[::1]:4173` (a fresh origin: `localhost:4173` had an IndexedDB connection held by
another session's tab). Offline = preview server stopped (`preview_stop`), as in run 1.

| Scenario | Steps | Result |
|---|---|---|
| A — first visit online | Clean origin, open, wait | ✅ worker active; readiness panel: app 11/11, scene 1/1, **models 7/7 (71 KB GLB)**, games 2/2, icons 2/2, IndexedDB available → "Prêt hors connexion" |
| B — connection lost mid-journey | 3D demo running → server stopped | ✅ "Instable" after ~6 s, "Hors ligne" after ~15 s; journey kept moving; Event 1 fired offline |
| B — inspect offline | Inspection prompt → discovery card | ✅ discovery added (1/8) |
| B — reload offline | Reload with server down | ✅ app + 3D scene + GLB models from cache; English, dark theme, 48 %, 1/8 restored; paused with "Progression restaurée" |
| B — all events offline | Resume to the end | ✅ discs 1–5 all fired offline (plus portal/Folkestone markers); language back to FR at Event 4; arrival sheet shows 5/5 "vécu" |
| B — games offline | From the arrival sheet | ✅ quiz answered with explanation; treasure hunt 2/8; build level 1 completed; memory pair counted |
| D — reconnection | Server restarted in a separate terminal tab, page left open | ✅ title block "Hors ligne" → "Reconnexion" → "En ligne", no reload (same `performance.timeOrigin`) |
| E — 2D at phone size | 375 × 812, 2D view | ✅ bore drawing + longitudinal profile with km ticks; HUD re-laid out for phones (fixed during this run) |
| F — reduced motion | Settings → Animations: Réduites, jump to Event 1 | ✅ no shake class; bulletin adds "(Animation désactivée : mouvement réduit.)" |
| App update | Rebuild with a CSS change, reload | ✅ new worker installed, previous version's cache kept, page served the new CSS |

Bugs found and fixed in this run:

1. **App stayed blank when IndexedDB was blocked** (another tab holding the database during a
   delete/upgrade): `hydrate()` waited forever. It now gives up after 2.5 s and runs without saving
   (settings show "not saved"). `db.js` also closes its connection on `versionchange`, so this app's
   own tabs never block each other.
2. Phone HUD: the kilometric ruler and readout were cramped at 375 px; now on their own row.

Environment note (not an app bug): the browser pane only lets a **service worker** reach servers it
started itself (`preview_start`). With a server started from a terminal, page requests work but the
worker's own fetches fail, so it keeps serving its cached shell — exactly its offline behaviour. All
results above that involve the worker were taken with a pane-managed server.

---

## Run 1 — 2026-12-03 (before the redesign)

Environment: production build (`npm run build` + `npm run preview`, port 4173) in the Claude desktop
app's built-in Chromium browser.

**How "offline" was produced:** the browser pane has no DevTools network toggle, so the connection was
cut by **stopping the preview server**. Every request to the site then fails exactly as with no network
("Failed to fetch"), but `navigator.onLine` stays `true`. Detection therefore relied on the app's own
probe, which first reports "Instable" and then "Hors ligne". With a real network loss (or DevTools →
Offline) the browser fires `offline` and the switch is immediate.

| Scenario (spec §13) | Steps | Result |
|---|---|---|
| A — first visit online | Open, wait for the worker | ✅ worker installed and controlling; all 9 build files + manifest cached; readiness panel reads the cache |
| B — connection lost during the journey | Journey running → server stopped | ✅ "Vous êtes hors ligne. La traversée continue." within ~10 s; journey kept running; Event 1 fired offline |
| B — refresh while offline | Reload with the server down | ✅ app loaded from the cache, 3D canvas rendered, progress/language/theme/discoveries restored from IndexedDB, "Progression restaurée" shown |
| B — events and games offline | Event 4 via timeline; Family Center; quiz, treasure hunt, memory | ✅ all worked; the Family Center chunk came from the cache |
| C — degraded network | Not run (no throttling tool) | 🟡 code path: a probe slower than 2.5 s → "Connexion instable"; failures back off 4→30 s |
| D — reconnection | Server restarted, page left open | ✅ "Hors ligne" → "Reconnexion" → "En ligne" on the same page, no reload, progress kept |
| E — no WebGL | 2D view forced in settings, phone size (375 × 812) | ✅ 2D tunnel + route schematic; same events, prompt and games |
| F — language & accessibility | FR → EN → FR mid-quiz; reduced motion | ✅ no state loss; reduced motion: no shake, static message |
| App update | Rebuild while a page was open | ✅ new worker installs; previous version's cache kept so an open page can still load its chunks; older caches deleted |

## Bugs found and fixed during testing

1. Offline reload showed a blank page: module scripts are requested with an `Origin` header and the
   cache lookup honoured `Vary`, so cached files did not match. Fixed with `ignoreVary` + path fallback.
2. A failed lazy load (Family Center) unmounted the whole app. Added error boundaries with retry.
3. Rebuilding while a page was open left it requesting deleted chunks. The worker now keeps the
   previous version's cache, and every build stamps its version into `sw.js`.
4. Journey progress was only saved at events (a debounce that never settled). Now throttled to 800 ms.
5. Connection loss could take up to 2 min to show. Now 30 s while healthy, 4→30 s backoff when not.
6. The paused 3D view could be black; memory timer showed "-1 s"; overlapping mobile elements.

## Known limitations

- A first visit must be online (as with any website). The readiness panel says when it is safe to go offline.
- In the dev server (`npm run dev`) there is no service worker; offline only works in the built app.
- No screen-reader walkthrough was done; semantics (labels, live regions, dialogs) are in place but untested with NVDA/VoiceOver.
- The 3D chunk is 289 KB gzipped (three.js); it is lazy-loaded and the 2D mode avoids it entirely.
