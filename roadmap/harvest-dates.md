---
title: "Harvest Dates"
status: draft
description: "Add estimated harvest date ranges to the calendar and agenda"
created: 2026-02-15
updated: 2026-02-15
tags: [feature, data]
priority: medium
---

# Harvest Dates

## Intent

Gardeners want to know not just when to plant, but when to expect harvests. Adding harvest date estimates completes the growing season picture.

## Specification

- Extend `PlantData` with `daysToHarvest` range (min/max days from transplant or sow date)
- Calculate estimated harvest windows based on planting dates
- Show harvest periods on the calendar grid (new color/indicator)
- Show harvest entries in the agenda view
- Add harvest to the legend

## Validation

- [ ] Harvest data added for all bundled plants
- [ ] Calendar shows harvest indicators on expected date ranges
- [ ] Agenda lists harvest windows
- [ ] Legend updated with harvest color
- [ ] Type-checks pass with schema changes

## Scope

- Estimates only — not succession planting or multi-harvest crops (future work)
- Does not account for regional climate variations beyond frost dates

## Context

- Plant data schema in `src/data/plants.ts` — will need a schema addition
- Calendar rendering in `src/components/Calendar.tsx`
- Agenda rendering in `src/components/Agenda.tsx`

## Open Questions (draft only)

- Best data source for days-to-harvest per crop?
- Show as a range (e.g., "60-80 days") or single midpoint estimate?
