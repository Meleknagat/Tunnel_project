# Design direction — "Carnet de traversée"

Decided 2026-12-03 for the redesign of The Humanity Crossing.
Goal: a look with real character that belongs to a Channel Tunnel engineering crossing and to the
HUMANITY 2046 museum, and that does **not** read as generic AI UI (no dark glass cards, no cyan/amber
glow, no rounded pills, no gradient hero text, no emoji as icons).

## Three directions considered

| | Idea | Why it fits | Why not (alone) |
|---|---|---|---|
| A. **Railway signage** | Enamel plates, kilometric posts, signal discs, condensed grotesk | The visitor is on a railway; signage is about instant understanding (a challenge criterion) | On its own it gets loud; long texts (games, facts) need a calmer surface |
| B. **Engineering drawing** | Tracing paper, ink hairlines, title blocks (cartouches), section views, dimension lines | The tunnel *is* an engineering drawing: 3 bores, cross-passages, chalk marl strata | Can feel cold; weak hierarchy for calls to action |
| C. **Museum editorial print** | Big serif numerals, wall-label captions, exhibit numbering | HUMANITY 2046 is a museum | Too quiet for a moving journey with 5 interrupting events |

**Chosen: B + A — "Carnet de traversée"** (crossing logbook). The interface is an engineer's drawing
sheet (B) and everything that must be understood in one glance — events, connection state, actions —
is a railway sign printed on it (A). Museum captions (C) are used only for the discovery facts.

## Typography (bundled locally, precached — no font CDN)

- **Barlow Condensed 600/700** — signage: titles, buttons, event plates, numbers. Uppercase with
  +0.04em tracking for labels; sentence case for big titles. (Barlow was drawn after highway and rail
  signage — legible at distance.)
- **Barlow 400/500** — body text, facts, quiz answers.
- **IBM Plex Mono 400/500** — technical data: PK (kilometric point), percentages, counts, the
  readiness checklist, timestamps. Always tabular.
- Scale (rem): 0.75 · 0.875 · 1 · 1.25 · 1.75 · 2.5 · 4 (display, condensed, tight leading 0.95).

## Palette

Light theme — **"Surface" (calque / tracing paper)**

| Token | Value | Use |
|---|---|---|
| `--paper` | `#ece8de` | page |
| `--sheet` | `#f6f3ec` | drawing sheets (panels) |
| `--ink` | `#1c1b18` | text, rules, primary plates |
| `--graphite` | `#5d5a52` | secondary text |
| `--rule` | `rgba(28,27,24,.22)` | hairlines, grid |
| `--signal` | `#c8361b` | signal vermilion: primary action, event plates, the route line |
| `--marl` | `#b39a6b` | chalk marl ochre: geology, progress fill |
| `--exit` | `#1f6b48` | emergency-exit green: online, success, "safe" |
| `--caution` | `#e2b400` + ink hatching | degraded connection only (as a hatched band, never a glow) |

Dark theme — **"Sous la mer" (blueprint at night shift)**, triggered by Event 2

| Token | Value |
|---|---|
| `--paper` | `#121615` (wet slate) |
| `--sheet` | `#1a1f1d` |
| `--ink` | `#e9e4d6` (chalk) |
| `--graphite` | `#a7a291` |
| `--signal` | `#ff5a36` |
| `--marl` | `#c7ad78` |
| `--exit` | `#3fb07a` |

Contrast: body text ≥ 7:1 on both sheets; signal on paper ≥ 4.5:1 for text ≥ 18px.

## Surfaces and components

- **Sheet**: square corners, 1.5px ink border, a millimetre grid (CSS gradients, 8px / 40px) faintly
  visible on the page. No blur, no translucency, no drop-shadow glow. Depth comes from a single
  hard 4px offset "sheet below" only on dialogs.
- **Cartouche (title block)**: panels open with a ruled header row of small labelled cells:
  `FIG. 03 · ÉCH. 1:500 · PK 18.4` — the HUD, intro and arrival all use it.
- **Buttons = sign plates**: rectangular, condensed uppercase.
  - primary: ink plate, paper text, a vermilion end-cap with a chevron `›`
  - secondary: 1.5px outlined plate
  - hover: plate shifts 2px (mechanical), focus: 3px vermilion outline offset 2px
- **Toggles**: points/switch-style segmented control — a single plate with a sliding ink block.
- **Event plates**: numbered **signal discs** (circle, ink ring, number in condensed) — the five
  official events are always shown as `1`–`5` discs, matching the challenge's numbering.
- **Toasts = bulletins**: a sheet with a vermilion left band, a disc with the event number, a
  perforated bottom edge, and a stamped `ÉVÉNEMENT 1/5`.
- **Connection state**: a small signal-post plate: dot aspect + word (EN LIGNE / INSTABLE /
  HORS LIGNE / RECONNEXION). Degraded = yellow/ink hatched band; offline = ink plate. Never colour alone.
- **Progress**: a kilometric ruler (PK 0 → PK 50 → PK 0) with tick marks every 5 km and the 5 discs
  sitting on it; the fill is chalk-marl ochre, the current position a vermilion cursor.
- **Pictograms instead of emoji**: one hand-drawn SVG pictogram set (1.75px stroke, square caps) in
  the style of ISO 7001 / railway pictograms for discoveries, memory cards, game components.

## 3D scene

- Real engineering, not sci-fi: precast concrete segments with real joints and bolt pockets,
  UIC-profile rails on twin-block sleepers, catenary with droppers, cooling pipes, cable trays,
  cross-passage doors with green exit signage, kilometric marker plates, a portal collar.
- Detailed parts are **local GLB files** in `public/assets/channel-crossing/` (meshopt-compressed,
  quantized), instanced in R3F.
- Lighting: cool-white LED luminaires (real tunnels are not orange), slight warm bounce from the
  concrete, dark green/blue fog. Signal vermilion appears only on the inspection beacons, so they
  read as "the things you can touch" — same colour as interactive things in the UI.
- Grading: filmic, a little grain, mild vignette. No neon bloom; bloom threshold high so only the
  luminaires and exit signs glow.

## Motion rules

- Mechanical, not floaty: `cubic-bezier(.2,.0,.0,1)` 160–240 ms, or `steps()` for counters
  (departure-board feel on numbers).
- Panels slide in like a sheet drawn from a plan chest (translate only, no scale, no fade-blur).
- The shake (Event 1) is the only large movement. Reduced motion: no transforms at all, instant state
  changes, the 3D camera does not sway.

## What we never use

Glassmorphism, neon glow, cyan/teal accents, gradient text, rounded pills, emoji as UI icons,
floating blobs, soft 24px card radii, "AI sparkle" iconography.
