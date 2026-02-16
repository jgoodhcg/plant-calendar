# Decision: Tech Stack for Plant Calendar Widget

**Status:** proposed
**Date:** 2026-02-15

## Context

We're building an embeddable plant calendar widget - a standalone tool that can be dropped into any page via a single `<script>` tag. It shows calendar and agenda views of when to start, sow, and transplant vegetables based on local frost dates. User config (location, selected plants) persists in localStorage.

The user prefers TypeScript, Bun, and Tailwind. The key tension is between those preferences and the embedding requirement, which benefits heavily from style isolation (shadow DOM / web components).

## Options

### A: Vanilla TS + Bun + Tailwind v4
Exactly what was requested. No framework, manual DOM manipulation, Bun bundler, Tailwind standalone CLI.

- **Pros:** Zero dependencies. Fastest possible build. Smallest possible JS. Full alignment with stated preferences. Simple mental model.
- **Cons:** Manual DOM code is verbose and hard to maintain. Calendar views need lots of DOM manipulation - this is where frameworks exist for a reason. No style isolation; Tailwind utilities will clash if the host page also uses Tailwind. Re-rendering on state change requires manual work.
- **Weighted Score: 65/90**

### B: Preact + Bun + Tailwind v4
Preact (3kb React alternative) with JSX for declarative rendering. Preact Signals for lightweight state management.

- **Pros:** JSX makes view code much more readable and maintainable. Tiny overhead (~4kb). Bun handles JSX transpilation natively. Component model keeps views organized. Signals avoid prop-drilling.
- **Cons:** Same style isolation problem as vanilla. Slightly more build config. Adds a dependency, though a small one.
- **Weighted Score: 62/90**

### C: Lit (Web Components) + Bun + Scoped CSS
Lit framework for native web components with shadow DOM. CSS written in template literals, scoped by default.

- **Pros:** Perfect embedding story - just `<plant-calendar>` as a custom element. Shadow DOM gives complete style isolation. Platform-native solution. No CSS tooling needed.
- **Cons:** Drops Tailwind (shadow DOM blocks external stylesheets). Less AI training data than React/Svelte. Template literal HTML is slightly awkward. Shadow DOM debugging is harder.
- **Weighted Score: 71/90**

### D: Svelte 5 + Vite + Tailwind v4 (Custom Element) ← Highest Score
Svelte 5 compiles to vanilla JS with its `customElement` compiler flag, producing a native web component. Tailwind works inside `.svelte` files and compiles into the component's scoped styles. Vite instead of Bun bundler (no Svelte plugin for Bun exists).

- **Pros:** Compiles to vanilla JS - bundle size comparable to hand-written. Custom element output = perfect embedding. Shadow DOM for style isolation. `.svelte` files are the most natural format for AI to generate (just HTML + JS + CSS). Svelte 5 runes make reactivity dead simple. Tailwind works normally inside components.
- **Cons:** Replaces Bun bundler with Vite. Adds Svelte as a compile-time dependency. More initial config. Deviates from stated preferences.
- **Weighted Score: 78/90**

## Scoring Summary

| Criteria (weight) | A: Vanilla | B: Preact | C: Lit | D: Svelte |
|---|---|---|---|---|
| Bundle Size (3) | 5 | 4 | 4 | 5 |
| Embeddability (4) | 3 | 3 | 5 | 5 |
| AI Iteration Speed (4) | 3 | 4 | 3 | 5 |
| Style Isolation (3) | 2 | 2 | 5 | 5 |
| Build Simplicity (2) | 5 | 4 | 4 | 3 |
| User Pref Alignment (2) | 5 | 4 | 2 | 1 |
| **Weighted Total (/90)** | **65** | **62** | **71** | **78** |

## Analysis

The scores reveal a clear tension: the user's preferred tools (Bun bundler, Tailwind, no framework) score well on simplicity and alignment but poorly on the core embedding requirement. Style isolation is arguably the most important technical constraint for an embeddable widget - if your calendar's CSS breaks the host page or vice versa, nothing else matters.

**Option D (Svelte)** wins decisively because it uniquely combines:
1. Near-zero runtime (compiles away like vanilla TS)
2. Native web component output (single `<plant-calendar>` tag)
3. Shadow DOM style isolation with Tailwind still working
4. The best AI iteration story (`.svelte` = HTML you already know)

**Option C (Lit)** is the runner-up and stays closer to "no framework" philosophy, but loses on AI iteration speed and drops Tailwind.

**Options A and B** are honest about their weakness: without shadow DOM or careful CSS namespacing, Tailwind utilities in your widget will collide with the host page. This is solvable but adds ongoing maintenance burden.

**Note on Bun:** Bun is still used as the package manager and script runner in all options. Only the *bundler* changes for Svelte (Vite), since no Svelte plugin exists for Bun's bundler. `bun install`, `bun run dev`, `bun run build` all still work.

## Decision

Pending user review.

## Consequences

*To be filled after decision.*
