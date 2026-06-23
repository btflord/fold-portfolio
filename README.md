# Fold — Product Design Portfolio

A single-page portfolio for a fictional product-design practice, **Fold**. Six case
studies across SaaS, consumer, and B2B — each built around a *different* interactive
treatment. Every project visual is **drawn in code** (SVG / Canvas / CSS), so nothing
depends on raster assets and everything is animatable.

Subtle, near-monochrome system (warm off-white paper → near-black ink). Colour enters
only one project at a time, as that case study's accent.

## The six projects

| # | Project | Category | Reference | Interaction |
|---|---------|----------|-----------|-------------|
| 01 | **Aperture** | Consumer · AI | Westworld gimbal ring + reaching hands | Pointer-tracked hands reach toward contact; ring + floor reflection react in parallax |
| 02 | **Lumen** | SaaS · Brand | Suspended sculptural hands w/ gold engraving | Scroll draws the filament network; engraved words surface |
| 03 | **Pulse** | B2B · Analytics | The orange "Impact." data card | Live count-up score, animated gauge fill, drag / arrow client switcher |
| 04 | **Stack** | Consumer · Productivity | "Work files" home widgets | Tap to fan files; switch the mood to re-skin the gradient set |
| 05 | **Waypoint** | B2B · Retail systems | тач март suspended signage | Hover to sway the panel; EN / RU toggle reflows the sign |
| 06 | **Halo** | Consumer · Wellbeing | (original) ambient breath | Canvas breathing orb; depth slider slows & deepens the breath |

## Stack

- **React 19 + Vite 8** — fast dev server, single build.
- **@rive-app/react-canvas** — live Rive state-machine runtime (see Motion Lab below).
- No CSS framework — a small token system in `src/index.css` drives everything.
- Custom hooks in `src/hooks.js`: `useInView`, `usePointer`, `useScrollProgress`.

## Run

```bash
npm install
npm run dev      # http://localhost:5173 (or 5174)
npm run build    # production bundle → dist/
```

## Rive — Motion Lab

The Studio section embeds a **live Rive runtime** (`src/components/RiveInteractive.jsx`).
By default it loads Rive's public demo file so the integration is provably running, with
runtime play/pause and hover/click wired to state-machine inputs *if the file exposes them*.

To swap in your own designer-authored animation:

1. Export a `.riv` from the Rive editor.
2. Drop it in `public/rive/<name>.riv`.
3. Pass `src="/rive/<name>.riv"` and the matching `stateMachine` name to `<RiveInteractive />`.

## Structure

```
src/
  data/projects.js           # case-study content + visual mapping
  hooks.js                   # reveal / pointer / scroll hooks
  components/
    Nav, Hero, WorkIndex, ProjectSection, Studio, Contact, Footer, Cursor
    RiveInteractive.jsx      # live Rive runtime sandbox
    visuals/                 # the six code-drawn interactive recreations
      ApertureRing, FilamentHands, ImpactCard, WidgetStack, WayfindingSign, HaloBreath
```

## Notes

- Honours `prefers-reduced-motion` (animations and the breathing canvas settle).
- Custom cursor activates only on fine-pointer devices; touch falls back to native.
- The reference images were recreated as code, not embedded — swap accents/copy in
  `src/data/projects.js` and the per-visual components.
