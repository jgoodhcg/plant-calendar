---
title: "Dark Mode"
status: draft
description: "Add dark mode support with system preference detection and manual toggle"
created: 2026-02-15
updated: 2026-02-15
tags: [ui, accessibility]
priority: medium
---

# Dark Mode

## Intent

Support dark mode for comfortable use in low-light environments. Many embedding sites use dark themes — the widget should adapt.

## Specification

- Add dark color palette for all widget styles (~50+ color declarations)
- Detect system preference via `prefers-color-scheme: dark`
- Optional manual toggle in the config bar
- Persist preference to localStorage

## Validation

- [ ] All components render correctly in dark mode
- [ ] System preference detection works
- [ ] E2E screenshots for both light and dark
- [ ] No color contrast issues (WCAG AA minimum)

## Scope

- Widget styles only — does not affect the embedding page
- No theming API for embedders (future work)

## Context

- All styles live in `src/styles/widget.css`, scoped under `#plant-calendar`
- Color-coded dots (start/sow/transplant) need to remain distinguishable in dark mode
