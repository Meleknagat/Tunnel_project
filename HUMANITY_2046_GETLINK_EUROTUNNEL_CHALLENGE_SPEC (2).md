# HUMANITY 2046 — GETLINK / EUROTUNNEL CHALLENGE ADDENDUM
## Mission sous la Manche · 3D Tunnel Experience · Offline-First Resilience

**Document type:** Product + UX + Technical implementation brief for the AI development agent  
**Parent product:** HUMANITY 2046 — The Living Museum of Humanity's Achievements  
**Competition:** Nuit de l'Info 2026  
**Challenge partner:** Getlink / Eurotunnel  
**Challenge theme:** Resilience and User Experience  
**Challenge URL:** https://nuitdelinfo.com/defis/01a212bd-b506-78ad-bfbb-aefd13f4b66c  
**Specification date:** 3 December 2026  
**Status:** Implementation addendum — must be used together with `HUMANITY_2046_Complete_Project_Specification_v2.md`

---

# 1. Purpose of this addendum

Implement the Getlink / Eurotunnel challenge as a polished, integrated experience inside the existing HUMANITY 2046 website.

This is **not a new standalone website** and must not replace the main HUMANITY 2046 museum. It is a challenge-specific experience that demonstrates that the existing platform remains useful, understandable, accessible and enjoyable when the visitor's connection becomes unstable or unavailable.

The signature experience is a cinematic, interactive **3D tunnel journey inspired by the Channel Tunnel crossing**. The tunnel is the visual and narrative container for the challenge. The engineering achievement is not the 3D scene alone: the application must genuinely continue working offline or under degraded connectivity.

The experience should feel like a premium interactive digital product: spatial, atmospheric, responsive, playful, polished and fast. Visual quality must support the challenge rather than hide incomplete offline functionality.

## Non-negotiable product rule

**The 3D tunnel must remain an optional presentation layer. The core experience must still work if WebGL, the 3D assets, Spline, audio, or the network are unavailable.**

---

# 2. Official challenge requirements — source of truth

The official challenge describes a Shuttle journey lasting approximately 35 minutes, during which connectivity may be unstable. For a period of the journey, the user must continue using the application despite a lost or heavily degraded connection.

The application must react to these journey events:

1. **🌊 Remous sous la Manche:** the screen shakes slightly.
2. **🌑 Passage dans le tunnel:** the interface switches to dark mode.
3. **🇬🇧 Contrôle britannique:** the interface switches to English.
4. **🇫🇷 Retour côté français:** the interface returns to French.
5. **🎲 Pause en famille:** the application offers an offline activity such as a quiz, mini-game, treasure hunt or bilingual challenge.

The official evaluation criteria are:

- Originality and playful quality.
- Quality of offline or degraded-network operation.
- Value of the family activity.
- Clarity of messages.
- How quickly users understand what is happening.
- Coherent integration into the main project.

Expected elements include offline/degraded operation, preservation of essential main-product functionality, reactions to multiple crossing events, clear state messages, coherent integration, and a family-friendly experience that is ideally French/English bilingual.

**Treat the official challenge page as authoritative if any wording in this document differs from it.** Do not invent extra mandatory requirements and do not claim compliance without testing.

---

# 3. Product concept: “THE HUMANITY CROSSING”

## 3.1 Narrative

The visitor enters a special passage inside the HUMANITY 2046 museum: a monumental digital tunnel connecting two sides of the Channel.

The tunnel represents more than a physical crossing. It becomes a metaphor for connection, resilience, cooperation and the continuity of human knowledge when external conditions change.

Suggested narrative:

> “A journey should not stop when the signal disappears. Humanity keeps moving, learning and connecting.”

The visitor begins on the French side, boards a stylized Shuttle, enters the tunnel, experiences the five official challenge events, completes an offline family activity and reaches the British side.

## 3.2 Integration with HUMANITY 2046

Add a new destination to the existing museum navigation:

- Label: **Mission sous la Manche**
- English label: **The Channel Crossing**
- Suggested route: `/experience/channel-crossing`
- Suggested internal feature folder: `src/features/channel-crossing/`

Entry points:

- A new portal or transport gateway in the 3D central atrium.
- A challenge card in the museum's 2D navigation.
- A contextual link from the museum's Digital Sobriety Observatory, if appropriate.

The challenge experience must reuse the existing site's:

- Typography, design tokens and visual identity.
- Global navigation and language conventions.
- Accessibility controls.
- Visitor preferences where applicable.
- Shared UI components.
- Existing routing and state architecture.

Do not create a second header, second design system or disconnected microsite.

## 3.3 Relationship with the museum's 2006–2046 timeline

The museum's core timeline remains unchanged: **2006–2046 inclusive**.

The tunnel is a special interactive journey within the museum, not a replacement for the timeline or the ten thematic galleries. It may use the themes of engineering, transport, cooperation and human innovation as contextual content, but do not fabricate historical claims about Eurotunnel or Getlink.

---

# 4. Experience design and visual direction

## 4.1 Art direction

Create a premium, cinematic, futuristic-but-believable environment.

**Visual keywords:**

- Monumental underground architecture.
- Deep perspective and strong spatial depth.
- Repeating tunnel rings and structural ribs.
- Directional lights guiding the visitor forward.
- Subtle reflections on the floor and metallic surfaces.
- Controlled atmospheric haze.
- Elegant interface overlays.
- Restrained motion and purposeful micro-interactions.
- A clear sense of travel and progression.

Suggested palette:

- Deep graphite / midnight navy for the tunnel.
- Cool steel and concrete tones for architecture.
- Restrained cyan or ice blue for navigation and connectivity.
- Warm amber for important events and discoveries.
- French and British identity represented subtly, not as oversized flags.
- High-contrast text panels for readability.

Avoid generic cyberpunk overload: no constant neon, excessive particles, random holograms, noisy HUD panels or motion without purpose. The result should feel like a high-end interactive museum/product experience, not a game template.

## 4.2 Visual references and 2026 design directions

Use the following design directions as inspiration, not as a checklist to copy:

- **Immersive 3D:** spatial environments, depth, interactive objects and controlled camera movement.
- **Experimental navigation:** navigation that feels like exploration while preserving clear conventional controls.
- **Purposeful motion design:** transitions that explain state changes and guide attention.
- **Gamified interaction:** short, meaningful challenges with feedback and progression.
- **Scrollytelling / cinematic sequencing:** use sparingly for the introduction and transitions, never as the only way to navigate.
- **Functional glass / translucent UI:** use only where contrast and readability remain strong.
- **Sustainable web design:** visual richness with a strict performance budget.

Do not blindly follow trends. The design must remain useful, accessible and fast.

## 4.3 Main experience screens

### A. Crossing introduction — French terminal

- A polished introduction panel inside the existing HUMANITY 2046 design system.
- Show the journey concept and estimated real-world crossing context.
- Primary CTA: **Start the crossing / Commencer la traversée**.
- A clear **Prepare for offline use / Préparer le mode hors connexion** action.
- Display an honest offline-readiness checklist.
- Offer 3D / lightweight 2D mode before entering.
- Do not require account creation.

Before the user starts, preload the minimum assets and data required for the crossing. Show real preparation progress, not a fake progress animation.

### B. Boarding transition

- A short, elegant transition from the museum portal to the Shuttle environment.
- The visitor should understand that the journey has started.
- Provide a visible exit/back-to-museum action.
- Do not force a long cinematic intro.

### C. Main 3D tunnel

The tunnel is the signature visual scene.

Suggested elements:

- A long tunnel with repeating structural rings.
- A central travel path and a subtle sense of forward movement.
- A stylized Shuttle interior or front-facing travel viewpoint.
- Lighting zones and environmental changes.
- Subtle movement in lights, reflections and background.
- Progress indicator showing journey stage, not a fake real-time train tracker.
- Event notifications in a clean 2D overlay.
- A persistent connection state indicator.

The user should be able to interact with the journey without needing a keyboard or game controller.

### D. Event moments

Each official event must have a recognizable visual reaction, a short explanation and a non-blocking interaction.

### E. Family activity area

A dedicated pause space that opens instantly and works completely offline.

### F. Arrival — British side

- Transition from tunnel lighting to an arrival atmosphere.
- Switch to English when the official British-control event occurs.
- Show a short completion summary.
- Preserve local game progress and discoveries.
- Offer return to the museum.

---

# 5. Official event system and expected behaviour

Build a deterministic, testable event/state system. Do not implement these events as unrelated visual hacks.

## 5.1 Event 1 — “Remous sous la Manche”

**Trigger:** crossing event emitted by the journey controller.

**Expected behaviour:**

- Very subtle camera/UI shake for a short duration.
- A short message such as: “A little movement beneath the Channel.”
- The scene must remain comfortable and readable.
- Respect `prefers-reduced-motion`; when enabled, replace shake with a static icon/message.
- Never use intense camera shake, flashing or nausea-inducing motion.

## 5.2 Event 2 — “Passage dans le tunnel”

**Expected behaviour:**

- Smooth transition to the tunnel's dark visual state.
- Update the interface theme, not just the 3D scene.
- Maintain readable contrast and visible controls.
- Show a short message explaining the transition.
- The dark state must work offline and remain consistent after refresh.

## 5.3 Event 3 — “Contrôle britannique”

**Expected behaviour:**

- Switch all challenge UI copy to English.
- Update language state globally for this experience.
- Do not translate by calling a remote translation API.
- Use local, preloaded translation dictionaries.
- Show a small, understandable language-change notification.
- Keep the language switch reversible through a visible manual control.

## 5.4 Event 4 — “Retour côté français”

**Expected behaviour:**

- Switch the challenge UI back to French.
- Use local translations.
- Preserve the user's current activity, score and progress.
- Do not reset the journey.

## 5.5 Event 5 — “Pause en famille”

**Expected behaviour:**

- Open the offline family activity module.
- It must work without any network request.
- Include at least one complete, polished mini-game in the MVP.
- Offer a simple way to return to the tunnel.
- Persist progress locally.

## 5.6 Event timing and demo mode

The official context mentions a crossing of approximately 35 minutes. Do not force a hackathon jury or visitor to wait 35 minutes.

Implement two modes:

- **Experience mode:** a short, configurable journey that feels natural.
- **Demo mode:** a compressed sequence that allows a reviewer to trigger all five events in under two minutes.

The journey duration is a simulation for the experience, not a claim about actual train operations.

Provide a developer-only event panel or query parameter for deterministic testing. It must not look like a production user control. The production UI should also allow a visitor to replay the journey events through a clearly labelled demo/help mode if useful.

---

# 6. Offline-first architecture — core technical requirement

Offline functionality is the most important engineering part of this challenge.

A visual “offline” badge is not sufficient. The application must genuinely continue to work after network requests fail.

## 6.1 Offline readiness before the crossing

Before the crossing starts:

1. Register and activate the service worker where supported.
2. Precache the application shell and offline route.
3. Cache the challenge's required JavaScript, CSS, fonts and icons.
4. Cache the tunnel's lightweight 3D assets.
5. Cache the local bilingual text dictionaries.
6. Cache the mini-game content, questions, answers and illustrations.
7. Cache the essential HUMANITY 2046 content needed by this route.
8. Store local state and game progress in IndexedDB.
9. Verify that required resources are available.
10. Display a clear readiness result.

Readiness states:

- **Ready for offline:** all required resources are available.
- **Partially ready:** the experience can continue in lightweight mode; explain what is unavailable.
- **Not ready:** explain what must be loaded before starting.

Do not tell the user they are ready if a required asset failed to cache.

## 6.2 Offline functionality requirements

When the connection disappears:

- The current route must remain usable.
- The tunnel scene must continue if its assets are already loaded.
- The 2D fallback must remain usable.
- Event transitions must work.
- Language switching must work.
- The mini-game must work.
- Local progress, score and saved discoveries must persist.
- Navigation between already cached essential pages must work.
- No essential interaction may depend on a remote API.
- The user must receive clear connection-state feedback.

If a non-essential remote feature is unavailable, show a graceful fallback rather than a broken component.

## 6.3 Recommended web technologies

Use browser-native technologies and a small, maintainable architecture:

- **Service Worker:** intercept requests and provide offline responses.
- **Cache Storage API:** cache static assets, app shell and selected responses.
- **IndexedDB:** structured local data, mini-game progress, session state and queued actions.
- **Web App Manifest:** installable PWA metadata where supported.
- **Network Information API:** optional enhancement only; do not depend on it because browser support varies.
- **`navigator.onLine` + actual request failure handling:** combine as signals; do not treat `navigator.onLine` as proof that the internet works.
- **Workbox:** optional helper for precaching and runtime caching if it fits the existing project. Do not add it if a working service-worker setup already exists.

Use versioned caches and a deliberate update strategy. Old cache versions must be cleaned safely after activation.

## 6.4 Cache strategy

Define explicit caching rules:

| Resource | Recommended strategy | Reason |
|---|---|---|
| App shell / route assets | Precache | Required to open the experience offline |
| JS/CSS bundles | Precache | Required application code |
| Fonts and icons | Precache | Stable presentation |
| Tunnel GLB / textures | Precache selected optimized assets | 3D must survive loss of network |
| Local translations | Precache | Language events must work offline |
| Mini-game data | Precache / IndexedDB | Game must be fully offline |
| Museum exhibit JSON needed by the route | Precache | Preserve essential product content |
| Optional external media | Network-first or do not load | Never block the core experience |
| Analytics / remote telemetry | Queue or disable offline | Never block user interactions |

Do not attempt to cache the entire museum if that would create a huge initial download. Precache the challenge route and a small, useful subset of museum content. Provide a separate optional “download more for offline use” capability only if time and storage budgets allow.

## 6.5 Offline writes and synchronization

- Save user progress locally first.
- Use IndexedDB for structured records.
- If the app later needs server synchronization, queue changes with timestamps and stable IDs.
- Retry synchronization when a connection is available.
- Handle duplicate submissions idempotently.
- Never erase local progress because synchronization failed.
- Do not make Background Sync a hard dependency; support varies by browser.
- Show whether progress is saved locally or synchronized.

No login or backend should be required for the core challenge MVP.

## 6.6 Network degradation

Support more than a binary online/offline state.

Suggested connection states:

- `online`
- `degraded`
- `offline`
- `reconnecting`

A lightweight network monitor may detect failed requests, high latency or repeated timeouts. Do not constantly ping the server or waste bandwidth.

When degraded:

- Stop optional heavy requests.
- Avoid starting new high-resolution 3D downloads.
- Keep cached content and interactions active.
- Prefer lightweight visuals.
- Display a calm status message.
- Retry carefully with backoff.

When offline:

- Stop unnecessary network retries.
- Use cached/local resources.
- Keep the experience interactive.

When reconnected:

- Show a small recovery notification.
- Synchronize queued data only if needed.
- Do not reload the page or reset the journey automatically.

---

# 7. Offline mini-games — family-friendly and bilingual

The mini-games must be understandable in seconds, playable by families and fully independent of remote services.

## 7.1 MVP game: “Tunnel Treasure Hunt”

**Concept:** Visitors discover hidden symbols and objects along the tunnel journey.

Gameplay:

1. The game presents a short mission.
2. The visitor explores a small scene or illustrated map.
3. The visitor finds a set of hidden objects.
4. Each object reveals a short fact, question or clue.
5. The visitor completes the mission and receives a local result.

Requirements:

- Touch-first controls.
- Keyboard support.
- Clear visual feedback.
- No network calls.
- Local progress persistence.
- French and English content.
- No account.
- No real-money rewards, manipulative loops or competitive pressure.

The game may use a simplified 2D map when 3D is disabled or unavailable.

## 7.2 Additional game ideas — prioritize only if time permits

### A. Bilingual Quick Quiz

Short questions in French and English, with explanations after each answer. Questions should be preloaded and factual claims sourced.

### B. Signal Rescue

A simple puzzle where the player connects broken communication nodes to restore a route. This reinforces the resilience theme.

### C. Find the Innovation

A short object-discovery activity linking the journey to HUMANITY 2046 themes such as engineering, cooperation, transport and sustainable mobility.

### D. Family Challenge Cards

A collection of quick offline prompts: observation, memory, language, logic and collaboration.

## 7.3 Game design principles

- A single round should take approximately 1–3 minutes.
- Explain the goal in one sentence.
- Use generous touch targets.
- Provide immediate feedback.
- Do not require sound.
- Include text alternatives for visual clues.
- Avoid timers as a default; if a timed mode exists, make it optional.
- Avoid storing personal or sensitive information.
- Keep the game fun without distracting from the main challenge.

---

# 8. 3D implementation strategy

## 8.1 Recommended stack

First inspect the existing repository and reuse its current stack. If the project follows the parent specification, the preferred stack is:

- Next.js
- React
- TypeScript
- Tailwind CSS
- Three.js
- React Three Fiber
- Drei
- GSAP or the existing motion library
- Zustand or the existing state manager
- Service Worker / Workbox
- IndexedDB

Do not introduce duplicate libraries if equivalent tools are already installed.

## 8.2 Spline MCP usage

Spline may be used as a visual authoring tool to prototype or create the tunnel environment, lighting, objects and animation ideas.

Important offline constraint:

**Do not make the final offline journey depend on a remotely hosted Spline embed or a Spline cloud request.** A remote scene may fail when the connection is lost.

Preferred workflow:

1. Inspect which Spline MCP tools are actually available in the connected agent environment.
2. Use Spline MCP only for capabilities exposed by the installed MCP server.
3. Create or refine the tunnel scene.
4. Export supported assets to a local format, preferably optimized GLB/glTF, if the current Spline plan and tool capabilities allow it.
5. Place exported assets inside the project's local `public/assets/channel-crossing/` directory.
6. Load them locally through React Three Fiber / Three.js.
7. Verify the scene after disconnecting the network.

If Spline export or MCP capabilities are limited, create the scene directly with Three.js / React Three Fiber. Do not block implementation waiting for a paid feature.

Do not assume that MCP can create every object, animation or export. Inspect tool schemas and report limitations.

## 8.3 3D scene components

Suggested reusable components:

- `TunnelScene`
- `TunnelStructure`
- `TunnelLighting`
- `ShuttleInterior` or `ShuttleView`
- `TunnelEnvironment`
- `JourneyCamera`
- `JourneyProgress`
- `TunnelEventEffects`
- `OfflineSceneFallback`

Keep interface text and controls in normal semantic HTML, not embedded as 3D text.

## 8.4 3D performance

- Use optimized GLB/glTF assets.
- Prefer low- or medium-poly reusable geometry.
- Compress geometry and textures where practical.
- Use KTX2/Basis textures if the existing loader pipeline supports them.
- Use instancing for repeated tunnel rings/lights.
- Avoid expensive real-time shadows when baked lighting is sufficient.
- Lazy-load the 3D route.
- Load only the tunnel assets required for this experience.
- Avoid huge textures and uncompressed videos.
- Cap device pixel ratio on weaker devices.
- Pause or reduce rendering when the tab is hidden.
- Respect reduced-motion preferences.
- Detect WebGL failure and switch to 2D.

Set and measure a realistic asset budget. Do not claim performance improvements without measurements.

## 8.5 Camera and controls

Desktop:

- Optional WASD / arrow-key movement.
- Mouse look only if comfortable and bounded.
- Clear on-screen controls.
- A simple guided camera mode as the default.

Mobile:

- Touch-friendly interaction.
- Avoid requiring precise first-person camera control.
- Prefer guided forward movement and tap interactions.
- Provide a visible 2D alternative.

The visitor must never become stuck in the 3D scene.

---

# 9. User interface and interaction details

## 9.1 Persistent journey HUD

Keep the HUD minimal and readable.

Suggested elements:

- Journey stage / progress.
- Connection state.
- Current language.
- Sound toggle, if sound exists.
- Accessibility / reduced-motion access.
- Exit to museum.

Do not cover the tunnel with a large dashboard.

## 9.2 Connection status messaging

Use plain, calm messages:

**Online**
- FR: `Connexion stable`
- EN: `Connection stable`

**Degraded**
- FR: `Connexion instable — le contenu essentiel reste disponible.`
- EN: `Unstable connection — essential content is still available.`

**Offline**
- FR: `Vous êtes hors ligne. La traversée continue.`
- EN: `You're offline. The journey continues.`

**Reconnecting**
- FR: `Connexion retrouvée. Synchronisation en cours…`
- EN: `Connection restored. Syncing…`

Avoid alarming red error screens for a normal tunnel connection loss.

## 9.3 Language behaviour

- Default to French on the French side.
- Switch to English on the British-control event.
- Return to French on the return-to-France event.
- Keep a manual language selector available.
- Store translations locally.
- Do not use a remote translation service.
- Preserve game and journey state when the language changes.

## 9.4 Theme behaviour

- The tunnel event activates the dark experience theme.
- Keep text contrast accessible.
- Theme preference should be stored locally.
- If the user has explicitly selected a theme, do not silently override it without a clear event explanation or a way to switch back.

---

# 10. Technical architecture and state model

## 10.1 Suggested feature structure

Adapt this to the actual repository; do not reorganize the whole project unnecessarily.

```text
src/
├── app/
│   └── experience/
│       └── channel-crossing/
│           └── page.tsx
├── features/
│   └── channel-crossing/
│       ├── components/
│       │   ├── CrossingIntro.tsx
│       │   ├── CrossingHUD.tsx
│       │   ├── ConnectionStatus.tsx
│       │   ├── JourneyEventToast.tsx
│       │   ├── FamilyPause.tsx
│       │   └── ArrivalSummary.tsx
│       ├── scene/
│       │   ├── TunnelScene.tsx
│       │   ├── TunnelStructure.tsx
│       │   ├── TunnelLighting.tsx
│       │   ├── JourneyCamera.tsx
│       │   └── OfflineSceneFallback.tsx
│       ├── games/
│       │   ├── TunnelTreasureHunt.tsx
│       │   ├── QuizGame.tsx
│       │   └── game-data.ts
│       ├── hooks/
│       │   ├── useConnectionState.ts
│       │   ├── useJourneyController.ts
│       │   └── useOfflineReadiness.ts
│       ├── state/
│       │   └── crossing-store.ts
│       ├── data/
│       │   ├── events.ts
│       │   ├── translations.ts
│       │   └── content.ts
│       └── utils/
│           ├── cache-readiness.ts
│           └── persistence.ts
├── lib/
│   └── offline/
│       ├── service-worker-registration.ts
│       ├── cache-policy.ts
│       └── offline-db.ts
└── public/
    └── assets/
        └── channel-crossing/
            ├── models/
            ├── textures/
            ├── images/
            └── audio/
```

If the project already has a service-worker or PWA structure, extend it instead of adding a second service worker.

## 10.2 Journey state

Use an explicit state model, for example:

```ts
type ConnectionState =
  | "online"
  | "degraded"
  | "offline"
  | "reconnecting";

type CrossingLanguage = "fr" | "en";

type CrossingStage =
  | "intro"
  | "boarding"
  | "tunnel"
  | "family-pause"
  | "arrival"
  | "completed";

type CrossingEvent =
  | "turbulence"
  | "tunnel-dark"
  | "uk-control"
  | "france-return"
  | "family-pause";
```

Keep separate state for:

- Journey stage.
- Connection state.
- Language.
- Theme.
- Current event.
- Game progress.
- Offline readiness.
- Accessibility preferences.

Do not put all application state into one unstructured object.

## 10.3 Event controller

Create a single journey controller that emits events and updates state.

The controller must:

- Be deterministic in demo mode.
- Avoid duplicate event execution.
- Preserve progress across route refresh where appropriate.
- Support manual event testing in development.
- Keep UI state synchronized with the 3D scene.
- Work without network access.

---

# 11. Integration with the main HUMANITY 2046 product

The challenge must preserve the parent product's principles.

- The main museum remains the primary product.
- The crossing is a coherent challenge module.
- Visitors can return to the atrium at any time.
- No account is required.
- Local visitor preferences remain optional.
- No profile photo is required.
- Existing timeline and galleries must not be broken.
- The parent 2D navigation remains available.
- The existing source/evidence policy remains in force for factual museum content.
- The crossing must not invent facts about Getlink, Eurotunnel, the Shuttle or transport operations.

If the tunnel experience contains educational facts about the Channel Tunnel, use reliable and directly relevant sources. Distinguish official operator information from general contextual research.

---

# 12. Accessibility, safety and inclusive experience

Minimum requirements:

- Semantic HTML for all essential controls and text.
- Full keyboard access.
- Visible focus indicators.
- Touch-friendly controls.
- High-contrast text and status messages.
- No essential information conveyed only through colour.
- Reduced-motion mode.
- No flashing effects.
- No intense camera shake.
- Captions/transcripts for audio.
- Mute control if sound is used.
- 2D fallback with equivalent functionality.
- No mandatory audio, 3D movement or time pressure.
- French and English translations for all challenge UI.
- Clear error and recovery messages.

The 3D experience must not make the challenge inaccessible to people using screen readers or low-powered devices.

---

# 13. Testing plan — prove that offline works

Testing must be performed in a real browser, not only by toggling a visual badge.

## 13.1 Required test scenarios

### Scenario A — First visit online

1. Open the website in a clean browser profile.
2. Enter the crossing introduction.
3. Prepare offline resources.
4. Confirm readiness.
5. Start the journey.

Expected: all required resources are downloaded and readiness is reported accurately.

### Scenario B — Connection lost during the journey

1. Start the journey online.
2. Wait until the tunnel scene and required assets are loaded.
3. Disable network access through browser DevTools or the test environment.
4. Trigger all five journey events.
5. Open and complete the mini-game.
6. Navigate to the cached essential content.
7. Refresh the route if the test scenario requires it.

Expected: the experience continues; no essential feature fails because of a network request.

### Scenario C — Degraded connection

1. Simulate slow network and request failures.
2. Start the journey.
3. Trigger the events and mini-game.

Expected: optional requests are reduced, cached content remains available and status messages are clear.

### Scenario D — Reconnection

1. Complete actions while offline.
2. Restore the network.
3. Confirm local progress is preserved.
4. Confirm optional synchronization does not duplicate or erase data.

Expected: graceful recovery without reload or lost progress.

### Scenario E — No WebGL / low-power device

1. Disable WebGL or force the fallback.
2. Open the crossing.

Expected: 2D mode offers the same essential events and mini-game.

### Scenario F — Language and accessibility

1. Switch FR → EN → FR.
2. Enable reduced motion.
3. Use keyboard-only navigation.
4. Test mobile touch targets.

Expected: no state loss, no forced animation and no inaccessible controls.

## 13.2 Evidence for the jury

Prepare a short reproducible demonstration:

- Offline readiness screen.
- Browser network set to Offline.
- Tunnel still running.
- All five official events working.
- Offline mini-game completed.
- Local progress retained.
- Reconnection handled gracefully.
- 2D fallback available.

Do not fake offline status. The demo should use actual browser network disconnection.

---

# 14. MVP scope and priorities

The competition is time-constrained. Build a polished complete path before adding advanced features.

## P0 — Must work

1. Integrated route inside HUMANITY 2046.
2. Crossing intro and offline preparation.
3. Real service-worker-based offline support.
4. Local bilingual translations.
5. All five official events.
6. One complete offline mini-game.
7. Local persistence of game and journey state.
8. Connection state messages.
9. 3D tunnel scene OR a convincing lightweight 3D scene with a working 2D fallback.
10. Exit/return to museum.
11. Demo mode to trigger events quickly.
12. Real offline test evidence.

## P1 — Strong improvements

- More polished tunnel architecture and lighting.
- A second family mini-game.
- Better journey transitions.
- Optional soundscape with mute control.
- Offline content readiness details.
- A compact arrival summary.
- Optional installable PWA experience.

## P2 — Only after P0 is stable

- More elaborate 3D interactions.
- Additional collectibles.
- More mini-games.
- Advanced avatar/character features.
- Multiplayer or shared scores.
- AI-generated activities.

Do not implement multiplayer, remote AI or online leaderboards before the offline MVP is complete. They introduce network dependencies and do not help prove the core challenge.

---

# 15. Suggested implementation phases

## Phase 1 — Repository inspection

- Inspect the existing HUMANITY 2046 repository.
- Identify framework, routes, design system, state management and PWA/service-worker setup.
- Identify existing 3D scene components and asset-loading strategy.
- Check Spline MCP availability and its actual tools.
- Do not overwrite existing working code.
- Return a concise implementation plan before major changes.

## Phase 2 — Product integration

- Add the crossing route and museum entry point.
- Reuse existing layout and design tokens.
- Implement the intro and offline preparation UI.
- Add the journey state model and event controller.

## Phase 3 — Offline foundation

- Implement or extend the service worker.
- Define versioned cache policies.
- Precache the app shell, challenge assets, translations and game data.
- Add IndexedDB persistence.
- Add offline readiness verification.
- Test the route with the browser fully offline before building advanced 3D.

## Phase 4 — 3D tunnel

- Build the tunnel scene.
- Add optimized local assets.
- Add camera movement and visual transitions.
- Connect event state to the scene.
- Add 2D fallback.
- Verify the scene offline.

## Phase 5 — Family mini-game

- Implement Tunnel Treasure Hunt.
- Add French and English content.
- Persist progress locally.
- Verify every action without network access.

## Phase 6 — Polish and evaluation

- Improve visual hierarchy, typography, transitions and micro-interactions.
- Test desktop and mobile.
- Test keyboard and reduced motion.
- Run all offline scenarios.
- Measure asset size and loading performance.
- Prepare a concise jury demonstration.

---

# 16. Definition of done / acceptance criteria

The challenge implementation is complete only when all of the following are true.

## Product integration

- [ ] The crossing is accessible from the HUMANITY 2046 museum.
- [ ] It uses the existing design system.
- [ ] It does not replace the main museum or its timeline.
- [ ] Visitors can return to the museum at any time.

## Official event behaviour

- [ ] Turbulence triggers a subtle shake or reduced-motion alternative.
- [ ] Tunnel entry switches the experience to dark mode.
- [ ] British control switches to English.
- [ ] Return to France switches to French.
- [ ] Family pause opens an offline activity.
- [ ] Every event has a clear message.

## Offline and degraded operation

- [ ] The user can prepare required resources before the journey.
- [ ] Offline readiness is verified, not assumed.
- [ ] The application route opens after the network is disconnected.
- [ ] The 3D scene works offline if it was prepared and loaded.
- [ ] The 2D fallback works without WebGL.
- [ ] All five events work offline.
- [ ] The mini-game works offline.
- [ ] Progress persists locally.
- [ ] Reconnection does not reset the journey.
- [ ] Degraded mode avoids unnecessary heavy requests.

## UX and accessibility

- [ ] A first-time user understands the journey quickly.
- [ ] Controls work with keyboard and touch.
- [ ] Reduced motion is respected.
- [ ] Text remains readable in dark mode.
- [ ] French and English content is available locally.
- [ ] Sound is optional.
- [ ] Essential content is not locked behind 3D.

## Quality

- [ ] No console-breaking errors in the main flow.
- [ ] No essential remote request is required after offline readiness.
- [ ] Assets are optimized and loaded progressively.
- [ ] The demo mode is reproducible.
- [ ] Real offline testing has been recorded.
- [ ] No unsupported claims about performance or challenge compliance are made.

---

# 17. Instructions to the AI development agent

You are the senior product engineer, 3D web developer and UX engineer implementing this challenge inside HUMANITY 2046.

Follow these rules:

1. Read the parent `HUMANITY_2046_Complete_Project_Specification_v2.md` and this addendum together.
2. Inspect the current repository before changing files.
3. Preserve the existing product architecture and working features.
4. Treat the official Getlink / Eurotunnel challenge wording as the source of truth for mandatory requirements.
5. Build one integrated website, not a disconnected microsite.
6. Prioritize genuine offline resilience over decorative offline UI.
7. Do not rely on remote Spline embeds, remote fonts, remote images, remote translation APIs or remote AI during the offline journey.
8. Use Spline MCP only after inspecting the available MCP tools and their actual capabilities.
9. Prefer local optimized GLB/glTF assets for the final offline 3D scene.
10. Keep a working 2D fallback.
11. Keep all essential translations and mini-game content local.
12. Do not use a remote API for any core event or mini-game action.
13. Do not add dependencies without checking the existing stack.
14. Do not add a second service worker if one already exists.
15. Do not fabricate measurements, historical facts or operator claims.
16. Do not claim offline support until the browser has been tested with its network actually disabled.
17. Work in small, testable stages.
18. After each phase, report files changed, features working, tests performed, remaining work and blockers.
19. If a requirement is ambiguous, state the assumption and choose the simplest reliable implementation.
20. Do not stop after producing a design mockup. Deliver working interactions and verify them.

## Required first response from the agent

Before coding, report:

- Current repository framework and structure.
- Existing routes and design system.
- Existing PWA/service-worker/offline support, if any.
- Existing 3D implementation and asset pipeline, if any.
- Whether Spline MCP is connected and which relevant tools are available.
- A prioritized implementation plan.
- Main risks, especially offline caching and 3D asset size.

Then start with the P0 implementation.

---

# 18. Research and implementation references

The following sources informed this addendum. They are implementation references, not a substitute for the official challenge wording.

## Official challenge

- Getlink / Eurotunnel — Mission sous la Manche:  
  https://nuitdelinfo.com/defis/01a212bd-b506-78ad-bfbb-aefd13f4b66c

## 2026 design direction

- Figma — Top Web Design Trends for 2026 (3D/immersive elements, experimental navigation, motion design, gamified design, sustainable web design):  
  https://www.figma.com/resource-library/web-design-trends/
- IONOS — Web Design Trends 2026 (immersive 3D, accessibility, performance, WebXR, micro-interactions):  
  https://www.ionos.com/digitalguide/websites/web-design/webdesign-trends/

## Offline-first / PWA engineering

- MDN — Offline and background operation:  
  https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Offline_and_background_operation
- MDN — Service Worker API:  
  https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API
- MDN — Client-side storage (Cache API and IndexedDB):  
  https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Client-side_APIs/Client-side_storage
- Chrome Developers — Workbox recipes:  
  https://developer.chrome.com/docs/workbox/modules/workbox-recipes

## Parent product specification

- `HUMANITY_2046_Complete_Project_Specification_v2.md` — primary product vision, museum information architecture, 3D experience, accessibility, performance, content governance and agent instructions.

---

# 19. Final product vision

**HUMANITY 2046 — THE HUMANITY CROSSING**

A visitor enters a beautiful digital tunnel. The connection fades. The interface adapts. The journey continues. The visitor switches languages, explores, plays and learns — without losing access to the experience.

The challenge should demonstrate a simple but powerful idea:

> **A resilient digital experience does not ask the user to wait for the network. It keeps serving the user when the network cannot.**

The 3D tunnel makes the journey memorable. The offline-first engineering makes it credible. The family activity makes it enjoyable. The integration with HUMANITY 2046 makes it one coherent product.
