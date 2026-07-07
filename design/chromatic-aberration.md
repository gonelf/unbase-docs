# Design decision: chromatic aberration as an interaction signal

**Status:** Accepted · **Date:** 2026-07-07 · **Scope:** unbase UI (buttons first)

## Context

The unbase logo carries a chromatic aberration (RGB split) signature. We want to
extend it into the product UI **without** undermining the image unbase needs to
project as a backend-as-a-service: **security and reliability**. A loud, looping
"glitch" aesthetic works against that. The effect has to read as *precision*, not
spectacle.

## Decision

Use the aberration as an **interaction signal on controls**, built on one idea:

> **A split that always resolves to sharp.** Misalignment settling into perfect
> registration reads as "the system received your command / state is under control."

Applied to buttons:

- **Hover** — the button's **edges** hold a steady, subtle chromatic split
  (red fringe left, cyan fringe right). The **label text stays sharp.** This is
  the "armed" state, and it eases back to sharp when the pointer leaves.
- **Click** — **both the edges and the label** split wide for one beat, then
  **lock back to registration** (sharp). This is the confirmation.

The split never loops, never jitters, and never sits on the data.

## Token system

Two registered custom properties keep the two splits independent so they never
interfere:

| Token       | Drives                    | Behavior                              |
|-------------|---------------------------|---------------------------------------|
| `--ca`      | edge split (`box-shadow`) | held on hover **and** driven on click |
| `--tca`     | text split (`text-shadow`)| `0` at rest and on hover; **click only** |
| `--ca-peak` | split amplitude           | one value scales hover + click        |

Colors:

| Token       | Value      | Role                                   |
|-------------|------------|----------------------------------------|
| `--ca-r`    | `#e0415a`  | red / magenta channel                  |
| `--ca-c`    | `#2ec5d6`  | cyan channel                           |
| `--accent`  | `#c58a3d`  | primary action + focus — see note      |

`@property` registration (on `--ca` / `--tca`) is what lets the split animate as a
single length value rather than jumping.

## Rationale — why this fits a security/reliability product

- **Resolves to sharp.** Every interaction ends aligned. Drift → registration is
  the trust signal.
- **Off the data.** Numbers, status, logs, and body copy never move. Only the
  control the user is acting on responds.
- **Off the label at rest.** Hover splits the edges only; the text you read stays
  crisp. The label splits solely on the deliberate click.
- **One token, one motion.** The same amplitude everywhere reads as an engineered
  system, not scattered decoration.

## Guardrails

**Do**
- Keep `--ca-peak` at ~2–3px. Past ~4px a held edge split reads as a rendering fault.
- Reserve the effect for the wordmark and interactive controls.
- Use additive red/cyan on dark grounds so the fringe stays crisp.
- Honor `prefers-reduced-motion` — no click animation, no transitions.

**Don't**
- Never on body text, numbers, status, or small UI labels.
- No looping, flicker, or ambient glitch — that reads as instability.
- Don't mix multiple offset scales; one token drives everything.
- Don't split a control's label except on the click.

## Accessibility

- `prefers-reduced-motion: reduce` disables the click animation and the hover
  transition.
- Focus is always visible: `:focus-visible` keeps the edge split **and** adds an
  accent ring.
- The effect is decorative; it never encodes information a user must read, so
  screen-reader and keyboard flows are unaffected.

## Color note — the primary accent is provisional

`--accent: #c58a3d` (tungsten/brass — "vault, keys, precision") is a deliberate
placeholder chosen to avoid the generic AI-default blue-violet. **It should be
replaced by unbase's real brand color**, read from the logo. The logo has not yet
been integrated: `unbase.dev` is blocked from the authoring environment's network
policy, so the SVG could not be fetched. Next step is to drop in the real
`logo.svg` and reset `--accent` to the true brand color.

## Implementation

Drop-in files live alongside this doc:

- [`aberration-buttons.css`](./aberration-buttons.css) — tokens, `.btn`, hover,
  focus, and the click keyframe.
- [`aberration-buttons.js`](./aberration-buttons.js) — re-arms the click animation
  on each press so rapid repeat-clicks always complete.

Minimal usage:

```html
<link rel="stylesheet" href="aberration-buttons.css">
<button class="btn" data-fire>View logs</button>
<button class="btn primary" data-fire>Deploy</button>
<script src="aberration-buttons.js"></script>
```

Reference/playground: the interactive specimen this was tuned in is captured in
the accepted design review.
