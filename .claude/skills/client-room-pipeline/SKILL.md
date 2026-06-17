---
name: client-room-pipeline
description: >
  The MANDATORY master pipeline for building or refreshing a client Data Intelligence Room or Impact
  Report. Run this FIRST and in full whenever asked to "build the room/impact report for [client],"
  "set up [client]," "run the pipeline," "build [client]'s room," "refresh the room," "QBR for [client],"
  or when a new client repo is opened from the template. It enforces a gated sequence — full Drive catalog
  → foundation inventory & gap-close → run every applicable diagnostic/strategy skill IN FULL → synthesize
  → build the room from real outputs → accountability ledger — and invokes the individual deliverable
  skills as its steps. Do NOT free-write a room, summarize from memory, or run individual skills ad hoc
  before this pipeline's gates pass. Use this instead of producing surface-level work.
---

# Client Room Pipeline — the mandatory build/refresh orchestrator

This runs **first and in full** for any client room build or refresh. It exists because the #1 failure
mode is producing a shallow room from surface knowledge without engaging the skills or the foundation.
This skill makes the process **enforced, not optional.**

## The one rule: no shallow runs

Every strategic and diagnostic deliverable is produced by **running its skill, fully, against real
cataloged data** — never summarized from memory, never approximated, never faked. If a skill cannot be
run (missing data or access), you **STOP and flag it in the ledger** with what's needed; you do not paper
over the gap with plausible-sounding prose. Every number is reconciled to its source.

## Build discipline (hard-won from live builds)

- **Lock the IA up front.** Fix the target section list from the blueprint (§2/§15 + impact SPEC) before
  building — build to it; don't discover sections through review cycles.
- **Reconcile numbers once, centrally,** before writing any section — with explicit **DIY-vs-engagement**
  (pre- vs post-engagement) labels and the data window stated, so every page cites the same figure.
- **Render via data, don't relocate.** An impact room renders from `data/*.json` (the contracts in
  `impact-template/SPEC.md`), not hand-built pages — emit each diagnostic's output as its data file and the
  shell composes it. Ignore any `/mnt/...` output path in a skill (that assumes a standalone deliverable).
  The renderer (`shell.js` / `shell.css`) and the IA are never edited per client.
- **Never synthesize contact details.** Emails/phones are verified or LinkedIn-only; a pattern-guessed
  email (`first.last@co.com`) is a fabrication and must not ship.
- **Sub-agents must emit, not wait.** If you fan diagnostics out to sub-agents, end each prompt with:
  *work independently and always output your full structured findings in your final message — never wait
  on another batch.*
- **Nav-label budget.** Cap nav labels at ~12 characters after the number (keep full names in page titles
  only) — long labels clip once the nav hits 8 items.
- **Guard against sprawl.** Cap client-facing sub-pages and give an executive entry path; depth lives in
  linked deliverables, not in an overwhelming top-level nav.
- **Build the locked phase IA exactly.** Onboarding IA or the impact IA (`Summary · Results · Intent ·
  Pipeline · Insights · Next 90 · Strategy · Sources`, two-tier with foundations in the Strategy hub) —
  pick the phase and build that set; never invent, rename, or reorder sections per client.
- **Config is the source of truth.** Read accent, password, client name, phase, and the section
  list/order from `room.config.json` — never hardcode them per page; config and rendered output must agree.
- **Insight grammar.** Express every diagnostic finding and Command-Center card as
  `{ verdict · severity · evidence · action · owner }` (evidence is a number, not an adjective); the home
  Command Center is the top findings sorted by severity.
- **Tone lint before publish.** Scan every surface against the banned list (no waste / leak / junk / dead /
  cut / bleed / off-ICP; "Cut"→"Pause"; deferrals as growth levers; exposure ≠ attribution) — a gate, not a vibe.

## The gates — do them in order; do not pass a gate until its exit criteria are met

### Gate 0 — Map the Drive, preflight connectors, pull the data
- Recurse the client's entire Drive folder and inventory **every subfolder and file** (name, type, owner,
  modified date). Write the full inventory into `_context/CLIENT_CONTEXT.md` (catalog section) and seed the
  **Drive Map** in `_context/BUILD_LEDGER.md` (create it from `_context/BUILD_LEDGER.template.md`).
- **Preflight every connector before reading it:** confirm the connected CRM portal, Search Console
  property, and ad account belong to the **client**, not the agency. Wrong-entity data is worse than no
  data. Do not promise any CRM/attribution join until the company/email key actually exists in the export.
- **Batch-pull the full data up front, while connectors are live** — windowed reach / penetration /
  frequency (7 / 30 / 90-day), the conversion / MQL export (require columns: Company · Email/Domain ·
  lifecycle date · deal stage · amount), and parse the source `.docx` / PDF deliverables. **Persist every
  raw pull to `_context/data/<period>/` immediately** so a mid-session connector disconnect never blocks
  the build.
- **Exit:** a complete file-level map exists, connectors are confirmed client-owned, and the raw data is
  cached locally. If the Drive can't be read or a connector is wrong-entity → STOP and flag; do not proceed.

### Gate 1 — Read & map the foundation
Locate and read each foundation deliverable from the catalog and record its status in the ledger's
**Foundation Table**:
`client-exec-snapshot` · `competitive-white-space` · `targeting-worksheet` ·
`messaging-offer-architecture` · `ecosystem-audit` · `warm-audience-priority-map` ·
`client-onboarding-strategy` (`company-recon` precedes white-space when the company isn't yet profiled).
- Status per doc: **IMPORTED** (exists, current) / **REFRESH** (exists, stale) / **MISSING**.
- **Exit:** every foundation doc has a status + a source/output link. None unassessed.

### Gate 2 — Close the gaps (grab-or-build)
- **IMPORTED** → reconcile its numbers to source and carry it into the Strategy hub. Never rebuild what
  already exists.
- **REFRESH / MISSING** → **run the official skill** to (re)build it. Save the output; log its path in
  the ledger. Never skip, never fake.
- **Exit:** zero foundation docs remain MISSING — all are IMPORTED or freshly BUILT, each with a path.

### Gate 3 — Run the diagnostics in full
Run **every applicable** intelligence skill against the cataloged + live data, saving each output and
logging it in the ledger's **Diagnostics** table:
`audience-segment-diagnostic` · `messaging-creative-diagnostic` · `channel-efficiency-diagnostic` ·
`marketing-systems-diagnostic` · `linkedin-system-inspection` · `abm-account-report` ·
`account-hierarchy` (as data allows) → then `impact-report` to synthesize.
- Each entry must reflect a **real skill invocation** with a real output. "Applicable" is decided by the
  data available (see each skill's own data-tiers); a skill skipped for lack of data is logged as such.
- **Exit:** every applicable skill shows a real output in the ledger.

### Gate 4 — Surface the outputs (client + internal)
- Render the real outputs into the room's **Strategic Assets** and a client-facing **Sources & Process**
  surface (the impact room's *Sources* page) — accountability the client can see.
- Keep the full internal set in `_context/`.
- Produce the internal **Strategist Brief** (`_context/STRATEGIST_BRIEF.md`, from the template) — the
  strategist catch-up that synthesizes *who they are · what they bought · ecosystem · what the data shows
  · next steps · expansion* from the gate outputs (synthesized, never re-derived from memory).
- **Exit:** the room links to actual deliverables; the Strategist Brief exists; `BUILD_LEDGER.md` is complete.

### Gate 5 — Build / refresh the room
- **Impact phase:** instantiate the `impact-template/` config/data SPA — set `room.config.json` (client,
  accent, SHA-256 gate, `modules.order` + labels, Strategy-hub cards) and drop the Gate-3 outputs as
  `data/*.json` per `impact-template/SPEC.md`. The shell renders it; never hand-build pages or edit the
  shell. **Onboarding phase:** build the section shells to the locked onboarding IA.
- Either way: render the **real outputs** (not summaries), and honor all blueprint locks — no fabrication,
  config = source of truth, label paid channels, name the company, no AI/meta fingerprints.

## Definition of Done — verify before claiming complete
- [ ] Gate 0: Drive fully cataloged in `CLIENT_CONTEXT.md` + ledger Drive Map
- [ ] Gate 1: Foundation Table complete — every doc assessed
- [ ] Gate 2: zero MISSING — each gap built by running its skill (paths in ledger)
- [ ] Gate 3: every applicable diagnostic skill run in full (outputs in ledger)
- [ ] Gate 4: Strategist Brief produced; `BUILD_LEDGER.md` complete + Sources & Process surface live
- [ ] Gate 5: room renders real outputs; every number reconciled to source

If any box is unchecked, the build is **not done** — return to that gate. The ledger is the proof of work
for both client accountability and internal QA.
