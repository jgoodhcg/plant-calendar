---
title: "Custom Plants"
status: draft
description: "Allow users to add their own plants with custom frost-date offsets"
created: 2026-02-15
updated: 2026-02-15
tags: [feature, ux]
priority: medium
---

# Custom Plants

## Intent

Not every gardener grows the same crops. Let users define their own plants with custom offsets so the calendar works for any crop, not just the bundled list.

## Specification

- UI form to add a custom plant: name + spring/fall offsets for start/sow/transplant
- Custom plants stored in localStorage alongside frost dates
- Custom plants appear in the plant picker alongside bundled ones (visually distinguished)
- Edit and delete support for custom entries
- Custom plants feed into the same `schedule` computed signal

## Validation

- [ ] Can add a custom plant and see it on the calendar/agenda
- [ ] Custom plants persist across page reloads
- [ ] Can edit and delete custom plants
- [ ] Custom plants don't collide with bundled plant names

## Scope

- No import/export of custom plants (future work)
- No sharing or syncing across devices
- Does not modify the bundled `plantingData` object

## Context

- Store signals in `src/lib/store.ts`
- Plant data interface in `src/data/plants.ts`

## Open Questions (draft only)

- Where does the "add custom plant" UI live — config bar, separate modal, or inline in the picker?
