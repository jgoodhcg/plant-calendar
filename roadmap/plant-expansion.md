---
title: "Plant Database Expansion"
status: draft
description: "Expand bundled plant database beyond current 33 vegetables"
created: 2026-02-15
updated: 2026-02-15
tags: [data, content]
priority: medium
---

# Plant Database Expansion

## Intent

The current database covers 33 common vegetables. Expand coverage to include herbs, flowers, fruits, and more vegetable varieties to serve a wider range of gardeners.

## Specification

- Research and add offset data for herbs (basil, cilantro, dill, parsley, etc.)
- Add common flowers with frost-relative planting dates
- Add berry/fruit entries where applicable
- Maintain the same `PlantData` schema (spring/fall season offsets)
- Consider adding plant categories/tags for filtering in the picker

## Validation

- [ ] New plants have accurate frost-date offsets from reliable sources
- [ ] All new entries conform to `PlantData` interface
- [ ] Plant picker handles larger lists without UX degradation
- [ ] Build passes with expanded dataset

## Scope

- Bundled data only — no API calls
- Does not change the data schema, only adds entries
- Picker UX improvements (search/filter) can be a separate unit

## Context

- Plant data lives in `src/data/plants.ts`
- Source for current data: ufseeds.com crop calculators
