# New Client — Quickstart

Spin up a client room from this master template. Read `CLAUDE.md` + `STRATEGY_ROOM_BLUEPRINT.md`
first (they're authoritative); this is the checklist.

> **Mental model:** this repo is the **engine** (client-agnostic). Each client is a **fork** of it,
> built in its **own Claude session** with the **data MCPs connected to that session**. The Vercel
> project is **static hosting — it needs no APIs.** All data/intelligence happens in the build session.

## 1. Create the client repo (cloud + git)
```bash
gh repo create <client>-room --template <this-master-template> --private
```
This copies the whole engine into the new repo — DNA, `CLAUDE.md`, `.claude/skills/` (auto-triggering), `style.css`,
`gate.js`, the section shells, placeholder `room.config.json`. (Requires this repo be marked a
"Template repository" in GitHub settings — one-time.) Create a Vercel project linked to the new repo.

## 2. New session, scoped to the client repo
Build each client in its **own thread**, pointed at `<client>-room` — not from the template session
(keeps the template-vs-client line clean, §17, and commits land in the right repo).

## 3. Connect the data MCPs to that session's environment
Connect to the **build session** (NOT the Vercel project): **Google Drive** (intake/ImpactRx, proposal,
leads DB), the client **CRM** (HubSpot / Dynamics / …), **ClickUp**, **Gmail**, **HeyReach** (outreach
actuals), **Windsor.ai** (ads/analytics for impact), **Clay** (audience sizing/enrichment),
**WebSearch/Fetch + KB** (competitive research + doctrine).

## 4. Set the knobs + point at the client's Drive
Fill `room.config.json`: `client.name/fullName/logo/accent/password`, `engagement_type`,
`positioning_anchor`, `deploy.vercel_project`, and **`sources.drive_folder`** (the client's Drive
folder ID — how the agent finds the intake/ImpactRx/proposal/leads DB), `sources.crm`,
`sources.leads_db_sheet`. Set `--accent` (style.css), the gate password (gate.js), and the brand
lockup (logo in `/assets/`, `data-client` text).

## 5. Run the skill suite, in order, on real data (don't go shallow)
Run §13's loop: **CATALOG → MAP → ACCESS → SYNTHESIZE.** Catalog Drive/ClickUp from source into
`_context/CLIENT_CONTEXT.md` (copy `_context/CLIENT_CONTEXT.template.md`), read the **actual** intake +
proposal + transcripts + leads DB **from source**, then run the pipeline (§14 order):
`company-recon → competitive-white-space → ecosystem-audit → targeting-worksheet →
messaging-offer-architecture → warm-audience-priority-map → client-onboarding-strategy →
ninety-day-campaign-build`. Read each `SKILL.md` (+ `references/`) and produce its **full** canonical
section spec — reconcile every number against the live source of truth; label estimates; verify pool
sizes in Sales Navigator / Clay.

> **Depth depends on:** (a) the data MCPs being connected, (b) reading the skills + real client data
> fully (not summaries), (c) the §6 strategist checkpoint. It is governed, not autonomous — connect
> the data and hold the agent to the forcing function or runs go shallow.

## 6. Strategist review → deploy → gate
DRAFT → REVIEWED → LOCKED (§6); clear the kickoff checklist. Deploy to the client's Vercel project;
set the room password; confirm `noindex`. `_context/` + `*.md` never deploy (`.vercelignore`).

## 7. Maturity & refresh (the continuous loop)
Same room matures **Strategy → Impact Report → Live Dashboard** (§2) on the same nav/components.
Re-run the affected skills at every **QBR / Impact Report / new channel / quarterly** (§13). Impact
layer (§15): `audience-segment → abm-account → channel-efficiency → marketing-systems →
messaging-creative → impact-report`.

## Toward push-button (the automation goal)
1. **Skill suite installed as auto-triggering Claude Code skills** (`.claude/skills/`, committed) — done
   (blueprint §14 goal state). They now auto-trigger in every Claude Code session in the repo; the
   checklist + forcing function still guarantee they all run, every cycle.
2. **Per-client environment preset** with the data MCPs pre-connected.
3. **Scheduled runs** for the diagnostics + competitor watch (recurring task / cron-triggered session)
   that re-catalog from source and update the room — integrity preserved by §12–§13.
