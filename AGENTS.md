# AGENTS

Follows `AGENT_BLUEPRINT.md` (version: 1.3.1)

## Project Overview

Plant Calendar is an embeddable web widget that generates planting schedules based on local frost dates. Users input their location (frost dates) and select vegetables; the tool calculates when to start seeds indoors, direct sow, and transplant based on offset data relative to frost dates. Displays as calendar grid and agenda views. Designed to embed on any page via a single script tag.

## Stack

- TypeScript
- Preact + Preact Signals (JSX rendering + state)
- Vanilla CSS (scoped by ID prefix)
- Bun (package manager, bundler, dev server)
- Static deployment (Digital Ocean Spaces or any static host)

## Commit Trailer Template

```text
Co-authored-by: [AI_PRODUCT_NAME] <[AI_PRODUCT_EMAIL]>
AI-Provider: [AI_PROVIDER]
AI-Product: [AI_PRODUCT_LINE]
AI-Model: [AI_MODEL]
```

Template rules:
- `AI_PRODUCT_LINE` must be one of: `codex|claude|gemini|opencode`.
- Determine `AI_PRODUCT_LINE` from current session:
  - Codex or ChatGPT coding agent -> `codex`
  - Claude -> `claude`
  - Gemini -> `gemini`
  - OpenCode -> `opencode` (regardless underlying provider/model, including z.ai)
- Determine `AI_PROVIDER` and `AI_MODEL` from runtime model metadata.
- `AI_PRODUCT_EMAIL` must follow the provider's TLD or established address:
  - `codex` -> `codex@openai.com`
  - `claude` -> `noreply@anthropic.com`
  - `gemini` -> `gemini@google.com`
  - `opencode` -> `[product]@[provider-tld]` (e.g., `glm@z.ai`)
- Fill this template at commit time; do not persist filled values in `AGENTS.md`.

## Validation Commands

| Level | Command | When |
|-------|---------|------|
| 1 | `bun run lint` | After every change |
| 2 | `bun run build` | After code changes |
| 3 | `bun run test` | Before completing work |
| 4 | `bun run test:e2e` | After UI changes — takes screenshots for AI assessment |

## Allowed Commands

- `bun install` — install dependencies
- `bun run dev` — start dev server
- `bun run build` — production build
- `bun run lint` — run linter
- `bun run test` — run tests
- `tailwindcss` — compile CSS (standalone binary)

## Require Confirmation

- `bun publish` — publishing to registry
- Any deployment commands

## Never Run

- `rm -rf` on project root
- Force push to main

## Project-Specific Rules

- All planting data uses frost-date-relative offsets (days). Negative = before frost, positive = after.
- The widget must work when embedded on arbitrary pages — style isolation is critical.
- Plant database ships bundled; no runtime API calls required for core functionality.
- User configuration persists to localStorage.

## Decision Artifacts

- For high-impact or irreversible decisions, record a decision matrix in `.decisions/[name].json`.
- Use `matrix-reloaded` format for structured comparison.
- Do not run `matrix-reloaded` CLI commands from agent sessions; use project-provided matrix instructions/schema.
- Optional: add `.decisions/[name].md` for human-readable narrative context.
- Treat the JSON decision matrix as the authoritative record.

### matrix-reloaded JSON Schema

Run `matrix-reloaded --instructions` for the canonical schema. Summary:

```json
{
  "decision": {
    "statement": "Question being decided (required)",
    "description": "Context and constraints (required)"
  },
  "options": [
    { "label": "Option A (required — used as key in criteria.cells)", "description": "Details" }
  ],
  "criteria": [
    {
      "name": "Criteria Name (required — NOT 'label')",
      "cells": {
        "<exact option label>": { "text": "Assessment text", "color": "green|yellow|red or omit" }
      }
    }
  ]
}
```

Key rules:
- **Only 3 top-level keys:** `decision`, `options`, `criteria`. No `title`, `status`, `date`, `context`, `weighted_totals`.
- **Cells use `text` + `color`**, not `score` + `note`. There are no numeric scores or weights.
- **Colors are qualitative:** `green` (notable benefit), `yellow` (notably negative), `red` (blocker/eliminates option), or omit for neutral. Use sparingly.
- **Cell keys must exactly match option labels** — any mismatch causes a runtime error.
- **Criterion field is `name`, not `label`.** Options use `label`.

## References

- For planting data format, see `../playground/src/garden/planting.clj` and `../playground/src/garden/db.clj`
- For decision records, see `.decisions/`
- For work units, see `roadmap/`

## Key Files

- `AGENT_BLUEPRINT.md` — immutable agent behavior reference
- `.decisions/tech-stack.md` — tech stack decision (pending)
- `roadmap/index.md` — project roadmap and work units
