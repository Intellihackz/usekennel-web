# Kennel (`usekennel.lol`) — Design System & Concept

## Phase 0: Brief
- **Subject:** Kennel (`usekennel.lol`), a local control plane, hard USD spend cap, and OS signal leash (`SIGSTOP` / `SIGCONT` / `SIGKILL`) for autonomous AI agents and background bots.
- **Audience:** Indie AI engineers and developers running autonomous coding/research scripts who want hard guardrails and live visibility.
- **Job:** Communicate the value in under 3 seconds, let visitors pull and snap the leash live on the page, and drive usage of `npx usekennel` + `/dashboard`.
- **Stack:** Vite + React + TypeScript + Tailwind CSS v4 + GSAP + Lenis (preserving existing Node/SSE backend in `src/`).

## Phase 1: Concept Card
```
Idea:        Every autonomous agent is tethered to a fixed budget/time anchor; as spend climbs, the leash pulls taut and snaps shut at 100%, cutting power to the PID.
Metaphor:    An industrial kennel tether & signal-interrupt board.
Signature:   Live Tether Tension Stage — a single `tension` driver (0.0 → 1.0) bends an SVG catenary leash line, drives the spend/token telemetry, and snaps on breach or manual SIGKILL.
Emotion:     Sharp, mechanical, slightly mischievous, unmistakably in control.
Motion verb: Taut & snap — elastic pull under load, crisp expo-out snap on lock/kill.
Screenshot:  Giant condensed "PUT YOUR AGENTS ON A LEASH." poster headline above a live tensioned orange tether line and real-time PID spend readout.
```

## Phase 2: Art Direction System
- **Palette:**
  - `ground`: `#0E0F11`
  - `surface`: `#16181C`
  - `ink`: `#F2EFE9`
  - `muted`: `#9699A0`
  - `line`: `rgba(242, 239, 233, 0.12)`
  - `accent`: `#FF4D00`
  - `curtain`: `#FF4D00`
- **Typography:**
  - Display: `Big Shoulders Display` (800/900, uppercase, `-0.03em` tracking, `0.86` line-height)
  - Body/UI: `Host Grotesk` (400/500/600, `16px–18px` body, `1.5` line-height)
  - Telemetry/CLI: `JetBrains Mono` (tabular-nums)
- **Shape & Motion:**
  - Radius: `2px` sharp industrial corners on frames/buttons, `9999px` only on live status dots.
  - Easing: `expo.out` (`cubic-bezier(0.16, 1, 0.3, 1)`) for snaps/reveals, `power3.out` for hovers (250–350ms).
  - Hover signature: Inner label roll / inverted safety-orange flood on primary CTAs; underline draw on nav links; row shift + signal badge on index rows.
- **Composition Plan (varied layout families):**
  1. **Poster Hero (12-col asymmetric)**: Giant stacked display type left, live CLI tether + interactive run stage right.
  2. **The Tether Stage (Interactive Simulator)**: Full-width dark-steel stage with live SVG catenary tether curve that tightens as demo spend approaches cap, plus Pause / Kill / Spawn triggers.
  3. **Capabilities Index (Editorial numbered rows, no SaaS cards)**: 4 full-width hairline rows (`Budget Cap`, `SIGSTOP / SIGCONT`, `Wall-Clock Leash`, `Zero-SDK Wrapper`) with hover row-fill and signal tags.
  4. **Quickstart Band (3-column asymmetric code rail)**: `01 Wrap` / `02 Watch` / `03 Enforce`.
  5. **Monumental Footer**: Full-bleed `USEKENNEL.LOL` display wordmark, real links, local daemon status.
