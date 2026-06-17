# Strategy Room — build agent runbook

This repo is a **client Data Intelligence Room**: a hand-built static HTML site (one file per
section) deployed to Vercel behind a client-side password gate. It is built and refreshed by a
Claude session from a reusable engine. Read this before touching the room.

## Build contract — non-negotiable (read before any client work)

The #1 failure mode is producing a shallow room from surface knowledge without engaging the skills or the
foundation. **Do not.** Every client build or refresh runs through the **`client-room-pipeline`** skill,
which gates the work: **Drive fully mapped → foundation read & status-mapped → gaps closed by *running
their skills* → every applicable diagnostic skill run *in full* → outputs surfaced → only then build the
room from real outputs.**

- **No shallow runs.** Each strategic/diagnostic deliverable is produced by *running its skill*, fully,
  against real cataloged data — never summarized from memory, never faked. Can't run it (missing
  data/access)? STOP and flag it in the ledger; don't paper over it. Every number reconciles to source.
- **Accountability is required.** Maintain `_context/BUILD_LEDGER.md` (copy from
  `_context/BUILD_LEDGER.template.md`) — the Drive map, the foundation status table, and a log of every
  skill run with output links — and render it as the room's client-facing **Sources & Process** surface.
  The build is **not done** until the ledger's Definition of Done is fully checked.

## The engine (read these first, in order)

1. **`STRATEGY_ROOM_BLUEPRINT.md`** — the DNA. Locked rules (design system, voice, IA, no-fabrication),
   strategy doctrine, the catalog-and-leverage forcing function, and the skill suite. **Authoritative.**
2. **`room.config.json`** — the only per-client knobs (name, logo, `--accent`, password, engagement
   type, source folder IDs, service lines). Change these per client; nothing else changes at the config level.
3. **`_context/`** (deploy-excluded) — the back-end memory:
   - `CLIENT_CONTEXT.md` — the cataloged Drive/ClickUp/CRM sources, reconciled numbers, leverage findings, refresh log.
   - `skills/_exports/` — raw `.skill` export bundles (archive of the Team-account versions, for re-import/sharing). Not read at build time.
   - `skills/references/` + `skills/project-brief/` — the internal doc-deliverable layer (onboarding SOP, gold-standard example library, project-brief template) the team's Drive docs are produced from (§14). Back-end; never client-exposed.
4. **`.claude/skills/`** — the real Claude skills (`SKILL.md` + `references/`), installed as **auto-triggering Claude Code skills** (project-scoped + committed → the whole team gets them in any Claude Code session in this repo; deploy-excluded). These are the **source of truth** for each section's spec — read the actual skill before producing/regenerating a deliverable, never the summaries.

## The IA (8 sections, fixed — see blueprint §10)

`01 Overview · 02 Business · 03 White Space · 04 Audience · 05 Messaging · 06 Strategy · 07 90-Day Plan · 08 Strategic Assets`

`/index.html` `/business.html` `/white-space.html` `/audience.html` `/messaging.html` `/strategy.html`
`/plan.html` `/strategic-assets.html` (+ service-line & full-deliverable child pages). Shared `style.css`,
`gate.js` (password from `room.config.json`), `vercel.json` (cleanUrls), `.vercelignore` (excludes
`_context/`, `.claude/`, `impact-template/` + `*.md`).

**Phase 2 (Impact Report)** renders from the `impact-template/` kit — a **config/data SPA**: `shell.js`
(never-edited renderer) + `shell.css` + `room.config.json` + presence-driven `data/*.json` + `SPEC.md`,
its own impact IA (Summary · Results · Intent · Pipeline · Insights · Next 90
Days · Strategy hub · Sources). Deploy-excluded engine IP; a client room instantiates these pages from
the kit when it matures past onboarding (blueprint §2/§15). The onboarding/strategy phase is the section
shells in the repo root.

## Non-negotiables (full list in blueprint §10–§13)

- **No fabricated numbers.** Real, sourced, or labeled estimate — audience sizes verified in Sales Nav/Clay.
- **No synthesized contact details.** Emails/phones are verified or LinkedIn-only — a pattern-guessed email (`first.last@co.com`) is a fabrication and never ships in a client-facing artifact.
- **Client-facing only.** No internal docs, CRM IDs, pricing math, or candid notes in the room.
- **No AI/meta fingerprints** (§10). Every deliverable — room pages *and* Drive docs — reads as Impactable's own work: no skill names, no "generated from skills," no "the room"/agent/AI/model references. The engine (`.claude/skills/` + `_context/`) is back-end, never visible in the artifact.
- **Name the company**, never "the client."
- **Label paid channels by platform** (LinkedIn Ads / Google Ads / Meta Ads) with the inline SVG logo — never generic "Paid Ads."
- **Positive deferrals** — "growth levers to unlock," not "not building yet."
- **Catalog from source first** (§12–13): CATALOG → MAP → ACCESS → SYNTHESIZE, reconciled against the live source of truth. Re-run at every QBR / Impact Report / new channel / quarterly.
- **Preflight every connector** (§12): confirm the connected CRM portal, Search Console property, and ad account belong to the **client**, not the agency, before reading them or promising any join. No closed-loop attribution claim until the company/email key exists in the data.
- **Config is the source of truth.** Accent, password, client name/logo, phase, and the section list are read from `room.config.json` — never hardcoded per page. Config-vs-rendered disagreement is a bug.
- **Lock the phase IA.** Build the onboarding IA or the impact IA (`Summary · Results · Intent · Pipeline · Insights · Next 90 · Strategy · Sources`, two-tier) exactly — never invent or reorder sections per client.
- **Run every applicable skill, fully** (§14), rendering output into the room.

## Build / refresh loop

1. Set `room.config.json` for the client. Catalog sources into `_context/CLIENT_CONTEXT.md` (§12).
2. Run the skills (§14 pipeline order) on the cataloged data; reconcile numbers to source.
3. Render each skill's output into its room section (the room is the delivery surface, not the strategy).
4. Strategist reviews in-room (DRAFT → REVIEWED → LOCKED, §6), then deploy.
5. On every QBR / Impact Report / new-channel / quarterly trigger: re-catalog, re-run affected skills, update the room. Git history is the refresh log.

## Spinning up a client room (new repo + session)

A client room is **its own repo, created from this template** (blueprint §17) — never built inside the
template. To start one (e.g. an Impact Report for an existing client):

1. **Create `<client>-room` from this template.** It inherits the whole engine — this `CLAUDE.md`, the DNA,
   the auto-triggering `.claude/skills/`, the `_context/skills/` doc layer, the section shells, and the
   `impact-template/` kit — because all of it is committed here.
2. **Open a Claude Code session on the new repo.** `CLAUDE.md` loads as the runbook and the skills
   auto-trigger; the blueprint + impact `SPEC.md` are in-repo.
3. **Brief it** with the master kickoff prompt (`_context/MASTER_KICKOFF.md`), filling client name, Drive folder id, engagement type, data-through date. It then runs the impact
   pipeline (§15): catalog the Drive (§12) → grab-or-build the foundation → pull live data → diagnostic
   cascade → synthesize → build the impact room from the kit → baseline the snapshot store.

**Spin-up pre-flight (verify before building):** ① a dedicated repo for *this client only* — no other
client's content on it; archive-branch any stray content before resetting the default branch · ② Vercel
project wired to this repo + production branch, protection **public** · ③ `room.config.json` set · ④ full
`.claude/skills/` present · ⑤ connectors preflighted to the client's own accounts.

> Anything you want a client session to inherit must be committed to this template **first** — the new
> session only sees what's in its repo.

## Deploy

Static — no build step. Vercel project per `room.config.json`. `_context/` and `*.md` never deploy.

**Pre-wire the per-client Vercel project before building** (this caused the most rework on the first two rooms):
- **Dedicated project ↔ this repo ↔ production branch.** One Vercel project per client repo. Set the
  **Production Branch to the branch you deploy** — pushes to the wrong branch land as *preview*, not production.
- **Deploy via `git push`.** The `deploy_to_vercel` MCP tool only returns CLI instructions and the sandbox
  can't reach `api.vercel.com`; there's no promote/alias tool and no `VERCEL_TOKEN` by default. So pushing
  to the production branch *is* the deploy; a trivial trigger commit confirms the integration is live.
- **Deployment Protection = public on production.** The room is gated by its own `gate.js` password — leave
  Vercel Authentication / SSO **off** for production, or the client hits a Vercel 401 login wall on every
  sub-page (only the edge-cached home page would load). Provide a `VERCEL_TOKEN` to the session or document
  the manual Promote-to-Production step if CLI deploys are ever needed.
