# Master Template — engine bundle

Drop these into the canonical master-template repo. This is the **client-agnostic engine** only —
no client data (see STRATEGY_ROOM_BLUEPRINT.md §17 for the template-vs-client separation rule).

Contents:
- `STRATEGY_ROOM_BLUEPRINT.md` — the DNA (locked rules, doctrine, forcing function, skill suite).
- `CLAUDE.md` — build-agent runbook (read on every session).
- `room.config.json` — PLACEHOLDER per-client knobs. Fill per client; commit no client data to the template.
- `.vercelignore` — excludes `_context/` + `*.md` from deploy.
- `_context/skills/` — the real skill suite (extracted dirs + `.skill` installables). Source of truth for each section spec.
- `_context/CLIENT_CONTEXT.template.md` — empty catalog stub; rename to `CLIENT_CONTEXT.md` per client.

Next client: `gh repo create <client> --template <this-repo>`, fill `room.config.json`,
catalog into `_context/CLIENT_CONTEXT.md`, run the skills, render into the room sections.
