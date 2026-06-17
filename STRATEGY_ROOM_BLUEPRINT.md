# Impactable — Strategy Room Automation Blueprint

**Owner:** Justin R. · **Status:** Draft v0.2 (refined) · **Pilot client:** Industrial Fire TX
**Build approach (decided):** Build Industrial Fire as a **one-off room first**, then extract the
reusable template + per-stage agent prompts from it.
**Purpose:** Turn the manual 11-step onboarding SOP into a semi-automated pipeline that *builds the
strategy directly inside a client Data Intelligence Room* (Vercel), where the strategist reviews,
overrides, and ships — and the same room evolves from **Strategy → Impact Report → Live Dashboard**.

---

## 1. The thesis

Today the SOP produces 8–10 `.docx`/`.html` files that live in Drive and get stitched into a deck.
The work is strong; the *delivery surface* is the weak link — files don't re-sell, don't update, and
don't show the client a confident, living path.

The Data Room is the proven surface (BluWave). The move: make the room the **primary artifact of the
strategy itself**, not an afterthought of reporting. One room per client, created at onboarding, that
matures through three phases **without being rebuilt**:

> **Strategy Room** (onboarding, no data yet) → **Impact Report** (program running) → **Live Dashboard** (steady state)

Same nav, same components, same repo. Strategy moves from "hero" to "archive" as real engagement
data arrives. The room is the re-sell, the alignment doc, and the churn shield in one URL.

---

## 2. Lifecycle of a single room

```
  PHASE 1: STRATEGY ROOM        PHASE 2: IMPACT REPORT         PHASE 3: LIVE DASHBOARD
  (onboarding, no data yet)      (program running)              (steady state)
  ──────────────────────         ──────────────────────         ──────────────────────
  01 Overview (the play)         01 Overview + results          Auto-refreshed KPIs
  02 Business                    02 Results (accounts)          Engagement diffs M/M
  03 White Space                 03 Intent (prospects)          Anomaly / waste watch
  04 Audience                    04 Pipeline                    Account movement
  05 Messaging                   05 Insights                    Channel mix + spend
  06 Strategy (service lines)    06 Next 90 Days                Refresh cadence
  07 90-Day Plan                 07 Strategy (archive)          07 Strategy (archive)
  08 Strategic Assets            08 Strategic Assets            08 Strategic Assets
```

The 8-section IA is fixed (see §10); only the *content* of each section matures
phase to phase — the nav, repo, and components never change.

---

## 2a. Design principles: connected · modular · accountable

The room must *orient the strategist and client to the thinking*, not present a disconnected
result. Three principles make it talk-through-able and pivot-able, and turn it into a continuous system:

1. **Connected reasoning.** A visible **logic chain** runs Evidence → White Space → Messaging →
   Audience → Plan, where each layer is the "therefore" of the one above. The client can follow and
   agree step by step; the strategist can defend each link. (Room page: `07 · Logic & Assumptions`.)
2. **Modular pivot points.** Each movable element (competitor/category read → white-space pillar →
   messaging pillar → audience segment → wave order) is a discrete module that shows what it *drives →*
   and what it's *← because* of. Kill or swap one and the room shows the downstream ripple, so a pivot
   is a small, traceable move — never a rebuild. In-situ `drives →` tags reinforce this at each module.
3. **Accountable assumptions.** An **Assumptions Ledger** states every strategic bet up front with:
   the assumption, why we believe it, the **signal** that will confirm/break it, and the **pivot** if it
   breaks. Status starts as *Assumed* / *Watch*. This ledger is the explicit bridge to the impact report.
4. **Show the work — full deliverables linked.** The room is the executive layer; each summary section
   links to the *real, full deliverable* behind it (Executive Snapshot/Recon, the sourced Competitive
   White-Space report, Targeting Worksheet, Messaging & Offer Architecture, Strategy Document) so the
   strategist and client can dive in and verify the foundation is real, not surface. Full reports live as
   their own room pages (e.g. `/recon`, `/white-space-report`), reachable from their parent section, and
   cite their sources (intake, transcript, CRM, named competitors with URLs).

**Framing by account state** (verify per client):
- **Net-new / pre-launch** (Industrial Fire): fresh getting-started language — "here's what we'll build
  and why," *before* the first send. Don't write as if a program is already running.
- **Takeover of an ongoing account**: the routine is **audit → fix → build** — diagnose what's live,
  surface waste/quick wins, then layer the forward strategy. (Branch to add to the pipeline.)

**The continuous loop:** the assumptions here become the questions the **Impact Report** answers
(what held, what broke, by segment), and the impact report's findings become the **recommendations**
that update the strategy — new competitor intel, message/audience data, pool-size and behavior shifts,
ecosystem rebalancing. Strategy → Impact → Live Dashboard is one thread the room holds end to end.

## 3. Engagement-type branch (the design pivot)

The SOP and BluWave assume **paid-ads ABM** (budget tiers, Campaign Manager, DemandSense/HockeyStack).
The pipeline must detect the client's actual motion and reshape accordingly:

| Branch | Shape | Steps that change |
|--------|-------|-------------------|
| **Paid ABM** (BluWave) | Budget tiers, CM builds, named-fund universe, intent overlay | Full SOP applies |
| **Outbound / connection-request** (Industrial Fire) | HeyReach sequences, segment pools, reply-rate by persona, **no paid spend** | 6 (warm map → segment pools), 8 (90-day build → outbound wave plan), 9–11 (creative/exec → sequence copy + Sales Nav lists) |
| **Hybrid** | Outbound proves segments → paid scales winners | Both, sequenced as an expansion thesis |

The room template carries **conditional sections** so one engine serves all three.
**Industrial Fire = Outbound branch.**

---

## 4. The automated pipeline (SOP step → room section → checkpoint)

Each SOP step becomes a pipeline **stage**: defined inputs, a doctrine lookup, a data pull, an output
that writes a *room section*, and a **strategist checkpoint** before it hardens.

| # | SOP step | Room section | Inputs | Tools / MCP | Doctrine lookup (Impactable KB) | Strategist decides |
|---|----------|--------------|--------|-------------|---------------------------------|--------------------|
| 1 | Executive Snapshot | 02 Business & Ecosystem (recon) | Drive intake, SOW, notes, CRM | Google Drive, HubSpot, ClickUp, Gmail | — | "the one thing that kills the strategy"; kickoff Qs |
| 2 | Ecosystem Audit | 02 Business & Ecosystem (infra) | Website, ad/CRM/signal infra, outbound history | Windsor connectors, HubSpot | "conversion tracking CRM attribution setup" | pixels build vs exist; CRM export; prior data |
| 3 | Competitive White Space | 03 White Space | Web research, named competitors | WebSearch/WebFetch, KB | — | which competitors; ownable vs aspirational |
| 4 | Audience & Targeting | 04 Audience & Targeting | White space, ICP, enrichment | Clay, KB, Sales Nav specs | "LinkedIn funnel structure audience targeting" | personas budget/effort supports; M1 focus; signals |
| 5 | Messaging & Offer | 05 Messaging & Offer | White space, proof assets | KB, Drive | "creative formats audience alignment" | core UVP; documented vs claimed proof; offer |
| 6 | Warm / segment pools | 04 (pools tier) | CRM lists, segment pools, engagers | HubSpot, Klaviyo, HeyReach | — | warm-first viable? pool sizes / match risk |
| 7 | Strategy Synthesis | 01 The Play | all upstream | KB (Maturity Mountain) | "Maturity Mountain stages graduation triggers" | budget/effort reserve; sequencing; channel scope |
| 8 | 90-Day / Wave plan | 06 Channel Plan | strategy + tier/branch | KB | "channel expansion budget allocation multi-channel" | wave count; segment order; exclusions |
| 9–11 | Creative / Project / Execution | internal (ClickUp or behind room) | strategy | ClickUp | — | sequence copy priorities; CM/Sales Nav specs |

**Who runs it:** a Claude session (Code or project) pointed at the client's Drive + ClickUp, with these
MCPs connected. Each stage emits a section HTML file in **DRAFT** state. Strategist reviews in-room,
edits, flips to **REVIEWED → LOCKED**, then deploys.

---

## 5. Room architecture

- **Stack:** mirror BluWave exactly — **hand-built static HTML**, one file per section. Plus Jakarta
  Sans + JetBrains Mono, Chart.js via CDN, dark theme + client accent. No framework, no build step.
- **Deploy:** per-client GitHub repo → Vercel project (as bluwave / logically-dataroom / smarttech247-room).
- **Access:** client-side password gate (BluWave `sessionStorage` pattern), per-client password,
  `x-robots-tag: noindex`. *Note: this is light obfuscation, not real auth — fine for confidential
  client share links; revisit if a room ever needs hard access control.*
- **Nav:** numbered room nav identical to BluWave for cross-room consistency.
- **Template kit (extracted in Phase 3):** `template/` section shells + shared token block + gate
  snippet + Chart.js helpers + `room.config.json` (client, accent, password, engagement_type, sources).

---

## 6. The strategist cockpit (human-in-the-loop)

Automation drafts; the strategist owns the call. Section states (internal-only via a `?review` flag
or separate internal index):

- **DRAFT** — agent-generated, untouched.
- **REVIEWED** — strategist edited/approved; numbers pressure-tested (same period, same definitions).
- **LOCKED** — client-facing.

A **kickoff checklist** (from the SOP "Key Decision Points") must be cleared before any section LOCKs:
budget/effort reserve, warm/segment sequencing, channel scope, competitor selection, conversion offer.
This is also where the **pre-sale ↔ onboarding alignment check** lives (audiences promised vs activated,
scope deltas) so there are "no surprises at kickoff."

---

## 7. PER-CLIENT PILOT SPEC (template)

The blueprint stays **client-agnostic**. The concrete pilot spec for the client being
built — engagement type, positioning anchor, Vercel project, accent, source folder IDs,
the verified pilot numbers, the segment list, and the kickoff checklist — lives in that
client's deploy-excluded **`_context/CLIENT_CONTEXT.md`**, *grounded in source data and
reconciled against the live source of truth* (§§12–13). Nothing client-specific (names,
counts, accept/reply rates, pool sizes) belongs in this DNA file.

**What `_context/CLIENT_CONTEXT.md` must capture for each client (the spec fields):**

- **Engagement type** — Paid ABM / Outbound / Hybrid (§3 branch).
- **Positioning anchor** — the client's own one-line identity + proof asset (verify from intake).
- **Deploy target** — Vercel project name + GitHub repo + `--accent` hex from brand.
- **Sources** — Drive folder ID, ClickUp folder ID, CRM, and every catalogued asset (§12).
- **Verified pilot/launch numbers** — only numbers traced to the live source of truth
  (e.g. the Leads Database), never an in-call estimate or a memory. Label estimates as such.
- **Audience segments / tiers** — pool size (verified in Sales Navigator/Clay), trigger,
  hypothesis, filter spec, sample profiles — per the `targeting-worksheet` + `warm-audience-priority-map` skills.
- **Kickoff checklist** — scope confirmation, segment launch order, conversion offer/CTA,
  room password + share list, and any missing intake to pull before client-facing.

> **Industrial Fire (the pilot)** populated all of the above in `_context/CLIENT_CONTEXT.md`,
> including its **verified** pilot numbers (reconciled against the Leads DB — the earlier
> in-call estimates were superseded). Treat that file as the example fill of this template.

---

## 8. Build roadmap

- **Phase 0 — Plan (this doc).** ← we are here; refined and decision-ready.
- **Phase 1 — Industrial Fire Strategy Room v1 (one-off):** generate sections 01–06 from existing
  Drive data, build room shell + gate, deploy to `industrial-fire-room` Vercel project, share for review (DRAFT).
- **Phase 2 — Strategist pass:** clear the kickoff checklist, edit copy, set accent, LOCK sections.
- **Phase 3 — Extract template:** factor `template/` + `room.config.json` + per-stage agent prompts +
  a runbook out of the Industrial Fire room so the next client is near-instant.
- **Phase 4 — Impact layer:** wire HeyReach (reply/accept stats) + Windsor so the room grows the
  Impact Report sections automatically once outreach runs.
- **Phase 5 — Live dashboard:** scheduled refresh + monthly segment diff + anomaly/waste watch.

---

## 9. Open decisions remaining
- Outbound-only vs model paid-search expansion in the v1 room.
- Industrial Fire accent/brand + room password.
- How much internal (sequence copy / Sales Nav lists / execution) lives in-room vs stays in ClickUp.
- Whether the pipeline runs from a Claude **project** (your current habit) or a Claude **Code** session
  against this repo (better for generating + committing HTML directly).
- Confirm `industrial-fire-room` as the Vercel project name / repo.

---

## 10. Room DNA — locked rules (every room inherits these)

These are not per-client choices; they are the house style. The master template encodes them so
each new room starts compliant.

**Design system — the "asphalt court" look (from the Data Room / reporting lab):**
- One stylesheet built on the shared tokens: asphalt base `#0A0A0C` + signature dot-grid, `#141418`
  concrete panels, `#26262E` lines. Type: **Archivo Black** (uppercase headlines), **Inter** (body),
  **JetBrains Mono** (eyebrows / labels / numbers), **Fraunces** (one editorial lede per page).
- **Blue (`#1B9BD1` / `#5BB8E0`) is the Impactable primary accent.** It is also the two-tone wordmark
  accent — render the mark as `impact<span class="acc">able</span>`.
- **`--accent` is the per-client knob.** Set it from the client's brand (Industrial Fire = fire orange
  `#FF5A1F`). Nothing else changes per client at the CSS level.

**Per-client knobs (the only things that change room to room):**
- `client.logo` → the client's real logo in the header lockup (`client logo × impactable`), with a text
  fallback. `client.name`, `client.accent`, `client.password`. (Codify in `room.config.json`.)
- **`room.config.json` is the single source of truth.** Accent, password, client name/logo, phase, and
  the section list/order are read from config — **never hardcoded per page.** If the config and what
  renders disagree, that is a bug (it shipped once — a room rendered a gold accent while its config said
  `#1A1A1A`, and a password copied into every file). One source; no per-file copies of accent or password.

**Voice — no jargon, ever:**
- **Spell things out.** No `TOFU/MOFU/BOFU` — write "top / middle / bottom of the funnel." Expand
  acronyms on the page (scope of work, master services agreement, ideal-customer profile, cost per
  lead, lifetime value, return on ad spend, account-based outreach). Keep only acronyms the *client's*
  world uses (NFPA, OSHA, etc.).
- **Tone lint is a build step, not a vibe.** Before publish, scan every surface against a banned list —
  no "waste / leak / junk / dead / cut / bleed / off-ICP"; render "Cut" as "Pause," a deferral as a
  "growth lever to unlock"; and **"exposure is not attribution"** — never imply an impression or click is
  a conversion. The lint runs as a gate before the room is called done.

**Numbers — never fabricate:**
- No made-up pool/market sizes. Numbers are either real (pilot actuals, signed terms, sourced
  competitor data) or clearly labeled estimates — and audience/segment sizing is **verified in Sales
  Navigator (or Clay) before it appears as a hard number.** When unverified, say so qualitatively. **One home per number:** every figure has a single source of
record and is reconciled **once** (with explicit DIY-vs-engagement and data-window labels); no figure is
re-derived per page — "deck says 4, room says 5" is a structural failure to design out, not a typo to fix.

**Contacts — never synthesize:**
- Emails and phone numbers are **verified or LinkedIn-only**. A pattern-guessed address
  (`first.last@company.com`) is a fabrication and must never appear in a client-facing artifact — drop to
  the LinkedIn profile, or mark the contact unverified until a real address is enriched.

**Client-facing only:**
- The room is the client surface. No internal working docs (CRM IDs, "what we sold," pricing math,
  candid stakeholder notes, "confirm with the coordinator" asides). Internal intel stays in Drive/ClickUp.

**No AI / meta fingerprints in any deliverable (room pages AND Drive docs):**
- Every output reads as **Impactable's own work** — client-facing or team-facing. **Never expose the
  machinery.** No skill names ("Skill: competitive-white-space"), no "generated/regenerated from the
  skills," no "the room," no prompt/agent/AI references, no "as an AI," no model or tool names, no
  "(skill standard 3–5)" asides. Strip these from headers, footers, and body. State things plainly in
  Impactable's voice. The skills, SOP, and templates are the **back-end engine** (`.claude/skills/` +
  `_context/`, deploy-excluded), drawn from to produce the work — they are **never visible in the
  artifact**, client- or team-facing.

**Name the company, never "the client":**
- All room copy refers to the client **by name** (e.g., "Industrial Fire") — never "the client" or
  "client." It's their room; address it as theirs.

**Label paid channels by platform, with the logo:**
- Name paid channels by their platform — **LinkedIn Ads, Google Ads, Meta Ads** — never generic "Paid
  Ads." In service-line cards and channel banners, show the inline SVG platform logo (LinkedIn blue,
  Google, Meta). Applies to every paid channel, current or future.

**Positive framing for deferrals:**
- Present what we're not doing yet as **"growth levers to unlock"** — each with the signal that unlocks
  it — never "not building / won't do." Discipline is sequencing behind proof, framed as upside ahead.

**Information architecture (8 sections):**
- `01 Overview · 02 Business · 03 White Space · 04 Audience · 05 Messaging · 06 Strategy ·
  07 90-Day Plan · 08 Strategic Assets`. **06 Strategy** is the service-line hub — the *combined*
  synthesis plus a card per managed channel (Outreach · Paid Ads · Paid Search-Phase 2); each service
  line is its own page, the foundation pages (White Space / Audience / Messaging) are shared and feed
  them all. Managed services are a **core section, not an afterthought**, and the Overview "one-liner"
  frames outbound + paid + search as **one connected managed service** inside the client's wider
  ecosystem. **Strategic Assets** is a hub that groups the working layer (Logic & Assumptions, Sources,
  Engagement & Scope) so the strategy pages stay clean. (Hubs over hover-dropdowns: the nav is a
  horizontal-scroll bar that clips overlay menus — hubs are robust on mobile and consistent.)
- **Nav-label budget:** cap each nav label at ~12 characters after the number (full names live in page
  titles only) — longer labels clip once the nav hits 8 items (e.g. "08 · Strategic Assets" → "Strategic Ass").
- **Guard against sprawl:** cap client-facing sub-pages and give an executive entry path; depth lives in
  linked deliverables and the Strategic Assets hub, not in an overwhelming top-level nav.

**Two phase IAs — both locked; don't free-hand them.** The 8 sections above are the **onboarding /
strategy** IA. The **impact phase** has its own locked IA: `Summary · Results · Intent · Pipeline ·
Insights · Next 90 · Strategy · Sources` — a **two-tier** model: ~8 executive sections on top, with the
foundation deliverables (Business, White Space, Audience/Targeting, Messaging & Offer, Ecosystem, Account
Hierarchy, Campaign Build, Logic & Assumptions, Engagement & Scope) **demoted into the Strategy hub**
behind a secondary sub-nav. Pick the phase's IA and build to it exactly — do not invent, rename, or
reorder sections per client. (Both first rooms converged on this two-tier shape independently; the
divergence between them was one room free-handing the set instead of building the locked IA — the
Gold Bond impact room is the reference.)

---

## 11. Room DNA — strategy doctrine (every room inherits these)

Sourced from the Impactable knowledge hub (FireFly/SketchDeck audience frameworks, the LinkedIn
Ads best-practice docs, DemandSense impact reports). Build from these docs — checked for the latest
version at build time — never from memory.

**Insight grammar — one shape for every verdict.** Every diagnostic finding and Command-Center card is
expressed as `{ verdict · severity · evidence · action · owner }`: a verdict (SCALE / REFINE / PAUSE /
WATCH / BUILD), a severity, **evidence that is a number, not an adjective**, the move it implies, and who
owns it. The home-page Command Center is simply the top findings sorted by severity. This grammar makes
findings actionable, comparable across rooms, and forward-compatible with alerting (a severity change
between two snapshots is an alert) — and it enforces client-safe phrasing at the structural level.

**Strategy by service line → combined view.**
- Each managed service line gets its own strategy view (**Outreach**, **Paid Ads**, **Paid Search**…),
  grouped under a `Strategy ▾` menu in the nav. The **Overview** is the *combined* "play in a nutshell";
  the **90-Day Plan** is the *combined* campaign launch. The foundation pages (White Space / Audience /
  Messaging) are shared and feed every service line — they are not duplicated per line.

**Audience priority — warm-first, always.** (Impactable Audience Priority Framework)
- **Tier 1 Warm:** website visitors, ad/page engagers, CRM + outreach-engaged lists.
  **Tier 2 ABM:** known high-fit/named accounts. **Tier 3 Selective Cold:** one ICP-driven cold audience.
- Rule: **budget follows audience readiness, not a predetermined calendar.** Cold earns budget only
  after warm proves efficient. Warm/retargeting converts ~3–5× cold and is the fastest path to ROI.
- **Always look for first-party warm audiences first.** If a client has little/no warm pool yet (thin
  traffic/following), the job in Month 1 is to **build** the warm pools (Insight Tag + audience building
  + a controlled cold layer that mirrors the outreach audience to soften it), **activate** them in
  Month 2, and **compound** month over month.

**LinkedIn build cadence & ramp.**
- Default cadence: **~1 in-feed + 1 dynamic campaign per month** (each ad format in its own campaign per
  LinkedIn's rules) — paces the workload and builds feed "ubiquity." Evergreen creatives; don't over-refresh.
- **Month 1 build/soften → Month 2 activate warm pools → improve efficiency month over month** as the
  pools grow. Bottom-funnel/conversion campaigns don't run until there's a warm audience to convert.

**The outbound ⇄ paid loop (signal-led account activation).**
- Run ads across the *same* audience outreach is targeting, to **soften it ahead of the message** —
  don't wait for prospects to self-engage. Use **LinkedIn Company Hub / DemandSense** to rank accounts by
  exposure/engagement (Aware = 30+ impressions, Engaged = 3+ clicks), then push a weekly **Warm Feed** of
  the hottest accounts to the BD/outreach team so outreach **prioritizes warm over cold** — lifting
  acceptance and reply rates as the warm pool grows.

**Channel best-practice docs — referenced & current.**
- Every channel strategy (LinkedIn Ads, Paid Search, outreach) is built from Impactable's B2B
  best-practice doc for that channel, pulled fresh from the knowledge hub at build time.

---

## 12. Client context — catalog & leverage (every client, every cycle)

The strategy is only as good as the client data we actually read. This is a **locked rule**, not a
per-client nicety — it runs at initial strategy, at every impact report, and on a **quarterly** refresh.

**Catalog the source, from source.**
- At onboarding, **catalog the client's Drive folder (and ClickUp)** into a deploy-excluded
  `_context/CLIENT_CONTEXT.md`: every file/subfolder, its ID, what it is, and whether it's been
  leveraged (✅ / ◐ / ⬜). Read the **ImpactRx intake** and the onboarding/discovery records **from
  source** — never a second-hand summary.

**Leverage the client's own inputs.**
- The client's stated **UVP, guarantees, and proof** (e.g. a named service guarantee) are the
  **starting positioning hypotheses** — then **test them against the competitive white-space findings
  and keep / refine / supplement.** The client's real words usually beat invented copy.
- **Competitors named by the client are mandatory** in the competitive analysis — include every one
  they list, alongside the ones research surfaces.
- Capture and use their **real buying triggers, CRM/tech stack, geo/TAM, brand voice, and channel
  reality** (what is actually *running* vs *aspirational*) — and correct the room wherever it differs
  from assumptions (e.g. "they run Google" when the intake shows no account is a Phase-2 opportunity,
  not a live channel).

**Refresh on a cadence.**
- Re-catalog **quarterly and at every impact report**: diff what changed in the folder, and update the
  strategy. The `_context/` catalog is the back-end **memory**; git history is the refresh **log**. It
  stays excluded from the client deploy (`.vercelignore`).

---

## 13. Cataloging rigor, the living GTM overview & the forcing function

**Rigor is a flow, not a vibe.** Every strategy and refresh runs the same loop, in order:
`CATALOG` (list every source in Drive/ClickUp) → `MAP` (what each is, and **how the pieces connect**) →
`ACCESS` (read the relevant ones **from source** — intake, transcripts, leads DB, reports, proposal) →
`SYNTHESIZE` (reconcile against the room; correct assumptions; resolve number discrepancies against the
live source of truth, e.g. the Leads Database). Never strategize from a second-hand summary; never ship a
number we haven't traced to source.

**Keep a living, non-siloed GTM overview visible.** The room always carries a **go-to-market overview**
that shows the client's *whole* motion — every channel **and player**, not our slice: the client's own
SEO/Google vendor, our LinkedIn outreach + paid layer, trade shows / events, the client CRM + attribution.
Show **how they fit** (demand-gen vs demand-capture; the outbound⇄paid warm loop; who owns what). We
position channels as **one connected system we coordinate**, never as siloed tactics — and when a new
player or channel appears (e.g. an existing Google vendor), the GTM overview is updated to reflect it,
including where we **collaborate vs manage vs hand off.**

**Forcing function — re-catalog & re-consume on triggers, not whim.** Re-run the CATALOG→MAP→ACCESS→
SYNTHESIZE loop and refresh the GTM overview + strategy at: **every QBR / Impact Report**, **whenever a
new channel or player is added** (new Google scope, a new vendor, a new data source like trade-show
lists), and on a **regular interval (quarterly)**. The trigger is mandatory, not optional.

**Toward client-facing, queryable rooms.** Structure `_context` to be **machine-consumable** — these
rooms are heading toward client-facing, Claude-powered surfaces the client can *talk to* about their own
data and strategy. The catalog + the reconciled GTM overview are the grounding that makes that safe and
accurate.

**Channels combine — LinkedIn is the qualification & conversion layer.** Always design channels as one
system, grounded in the KB's channel-combo resources (pull the latest at build time — e.g. *"The B2B Ad
Trifecta," "Integrating Google and LinkedIn for B2B"*). The core mechanic to state in every relevant room:
the **LinkedIn Insight Tag tracks every website visitor regardless of source** (Google paid, SEO, referral,
email), and LinkedIn **retargets only the ICP-fit** (job title / function / seniority / company) to qualify
and convert traffic the client already paid for — a precision no other platform offers, typically ~20–40%
lower CAC and 2–3× conversion vs channels run in isolation. So **even when another vendor runs Google/SEO,
LinkedIn is positioned as the layer that converts their traffic, never a competing silo.**

---

## 14. The strategy skill suite — run every one, fully, every cycle

The room is the *delivery surface* for a suite of **real Claude skills** (each a `SKILL.md` with trigger
phrases + a section spec, producing a branded `.docx`/HTML). The room **mirrors** their canonical sections.
**Every applicable skill runs completely** for every client at onboarding, and re-runs at each QBR / Impact
Report and on the quarterly (sometimes monthly) refresh — never cherry-picked, never half-done.

> **Canonical source:** the skill files live in **`.claude/skills/`** — installed as **auto-triggering
> Claude Code skills** (project-scoped + committed, so every Claude Code session in the repo loads them;
> deploy-excluded via `.vercelignore`). Read the actual `SKILL.md` (and its `references/`) before producing
> the artifact — these are the source of truth, not the summaries below. The skills now auto-trigger off
> their `description` frontmatter; §13's forcing function + this list still guarantee they're all run, every
> cycle. (Raw `.skill` export bundles are archived in `_context/skills/_exports/`.)

**Internal doc-deliverable suite (stored repo-side, drawn from — never client-exposed as machinery).**
Beyond rendering into room sections, the engine produces the standard **Drive documents** the team works
from (Executive Snapshot, Ecosystem Audit, Competitive White-Space, Targeting Worksheet, Messaging & Offer
Architecture, Warm-Audience Priority Map, **Strategy Document**, 90-Day Campaign Build, Creative Direction
Brief, **Project Brief**, **Campaign Execution Playbook**). The pipeline, naming convention
(`[Client]_<Deliverable>`), audiences (client vs internal/CoE), and handoff live in
`_context/skills/references/ONBOARDING_DELIVERABLES_SOP.md`; the project brief (which has no skill) is
templated in `_context/skills/project-brief/TEMPLATE.md`; gold-standard examples are indexed in
`_context/skills/references/EXAMPLE_LIBRARY.md`. These are **repo-side back-end assets** to draw from for
our side — and every produced doc obeys the **no AI/meta fingerprints** rule (§10): it reads as Impactable's
own client- or team-facing work, with no skill names or generation language.

**Pipeline order** (pre-sale → onboarding diagnostics → synthesis):
`company-recon` → `competitive-white-space` → `client-exec-snapshot` (internal) → `ecosystem-audit` →
`targeting-worksheet` → `messaging-offer-architecture` → `warm-audience-priority-map` →
`client-onboarding-strategy` (the strategy doc) → `90-day-campaign-build`.

| Skill | Stored? | Canonical sections → room page |
|-------|---------|--------------------------------|
| **company-recon** | ✅ | URL-only fast read; 8 sects incl. ICP, channels, **Messaging by Buying Stage (Unaware/Aware/Engaged)**, Competitive Landscape (3-5), Strategic Observations. Pre-sale step 1. |
| **client-exec-snapshot** | ✅ | INTERNAL 13-sect snapshot from files/Gmail/ClickUp/Drive (commercial, risk, sentiment, attribution gaps). → `_context`, not client-facing. |
| **competitive-white-space** | ✅ | 9 sects: Competitor Profiles, Comparison Matrix, **Messaging Saturation Map**, **White Space Analysis**, **UVP Direction**, **Pain Points Uniquely Solvable**, **Targeting Priorities (ICP matrix)**, **Messaging Hooks by Buying Stage**, Key Takeaways. Skill floor is 3-5 competitors; **always include every client-named competitor** (§12) on top of research-surfaced ones. → 03 White Space (regenerated to the full 9-section spec). |
| **ecosystem-audit** | ✅ | First client-shareable. 7 traffic-light areas: Website/Conversion, Ad Accounts, Organic, CRM/Attribution, Signal Infra, **Warm Audience Inventory**, Outbound/Sales Alignment + action items. → 02 Business. |
| **warm-audience-priority-map** | ✅ | Warm inventory (size · match-rate risk · upload path · activation), Priority Tiers (Day-1 / build-M1 / mature-M2-3), **Viability (is warm-first viable? match rates)**, Upload Prep. → 04 Audience ladder. |
| **targeting-worksheet** | ✅ | 3 sects: LinkedIn audience architecture by efficiency ladder (T1 warm retargeting w/ ICP filters · T2 ABM · T3 selective cold w/ full filter table) + 6-10 3rd-party fit/intent signals (technographic, hiring, funding, event, intent, pain, maturity; SIC/NAICS) + 10-15 Google keyword themes by intent + 5-8 negatives + budget allocation (warm 60/25/15, cold 40/35/25). → 04 Audience / Targeting. |
| **messaging-offer-architecture** | ✅ | 7 sects: Positioning Foundation, Messaging Pillars (3-5, each w/ cold+warm hook + proof), **Persona Message Map** (owns · worries · earns attention · earns trust · earns the click · lead pillar), **Funnel-Stage Map** (Unaware→Aware / Aware→Engaged / Engaged→Converting / In-Pipeline), Proof Asset Inventory, Conversion Offer Design, Summary. → 05 Messaging. |
| **ninety-day-campaign-build** | ✅ | Two views (by month + by funnel stage); warm-first Day 1, **LGF Month 3 only**, ~1 in-feed + 1 dynamic/mo, 5% reserve, budget mix M1≈70-80% TOF → M3 adds BOF; ecosystem grid, Impact Report diagnostics, graduation + "not building yet." → 07 90-Day Plan. |
| **marketing-systems-diagnostic** | ✅ | QUARTERLY (Layer 3, before Impact Report): funnel-stage channel-efficiency map (each channel judged by its job), warm-pool saturation, budget rec + Now/Next/Later roadmap; feeds Impact Report Acts 4-6. → impact layer. |
| **campaign-execution-playbook** | ✅ | INTERNAL build doc — Campaign Manager + Google specs, audience builds, naming, UTMs, budget mix, DemandSense config. Back-end, not client-facing. |
| **client-onboarding-strategy** | ✅ | Synthesis doc: **The Play** (who · message · funnel · offer · track) + 7 sections incl. **Marketing Maturity Mountain** placement + graduation triggers + engagement summary. Pulls from all upstream. → 06 Strategy (Overview = The Play). |
| supporting | ⬜ | `creative-direction-brief`, `impact-report`, `impactable-brand`, `docx`, `ads-audit`, `cro-audit`, `pre-sale-strategic-advisory`. |

**Reconciliation flags (room vs the real skills):** (a) competitive-white-space wants **3-5 competitors** and
adds **Targeting Priorities + Messaging Hooks by Buying Stage + Key Takeaways** sections the room is missing;
(b) ecosystem-audit is a fuller **7-area traffic-light audit** than the current Business page; (c) the warm
map adds **match-rate risk + viability** the Audience ladder should fold in. Reconcile once the full skill set
(with `references/`) is stored.

**The forcing function (§13) governs the suite:** at onboarding (all applicable), and at every QBR / Impact
Report / new-channel / quarterly-or-monthly refresh — re-catalog the data (§12), then re-run the affected
skills so the room reflects current reality, not the launch snapshot.

---

## 15. Impact Report & quarterly diagnostic layer (the room's Phase 2 → 3)

The room matures **Strategy → Impact Report → Live Dashboard** (§2) on the **same suite, re-run with new
data**. Before each Impact Report / QBR, run the quarterly diagnostic stack, then synthesize:

| Skill | Stored? | Layer / role (data in → room/IR out) |
|-------|---------|--------------------------------------|
| **audience-segment-diagnostic** | ✅ | L1 — who engages, segment efficiency, which personas convert (DemandSense Rate data). |
| **abm-account-report** | ✅ | L2 — account funnel (Reached→Opportunity), hot-account leaderboard, pipeline + named contacts, cross-channel signals (rate-accounts CSV + pipeline). |
| **channel-efficiency-diagnostic** | ✅ | L3 — spend vs pipeline/revenue, cost per deal, budget allocation (Windsor.ai + HubSpot deals). |
| **marketing-systems-diagnostic** | ✅ | L3 — funnel-stage channel-by-its-job, warm saturation, Now/Next/Later roadmap. |
| **messaging-creative-diagnostic** | ✅ | L4 — which angles/headlines/creative + search terms convert (Campaign Manager + Google + Search Console). |
| **impact-report** | ✅ | Synthesis — the 15-slide QBR/retention deck (Gamma or .docx); pulls Acts from L1-L4 + re-runs competitive white-space. |

**Re-run / refresh rule (the "encoded + re-usable" guarantee):** every cadence (quarterly QBR / 60-day
Impact Report), §12 re-catalogs the **fresh data**, the diagnostics consume it the **same way every time**,
and the room's Phase-2/3 sections update from Strategy snapshot → live results. Same skills, new data,
consistent output.

**Impact Report from an existing client (no prior room) — grab-or-build the foundation.** Most clients
reaching their first Impact Report did onboarding elsewhere (shared Claude projects), so the strategy and
research already exist — usually in the client's Drive (`/Strategy`, `/Audience CoE`), occasionally only
in the originating Claude project. The impact path runs **Inventory → Import → Reconstruct-only-the-gaps**
before diagnostics: catalog the Drive (§12), inventory the onboarding set (Exec Snapshot · White-Space ·
Targeting · Messaging & Offer · Strategy · Ecosystem · Warm-Audience), **import** each that exists (read
from source, reconcile its numbers, carry it into the Strategy hub), and reconstruct only the genuinely
missing ones. **Grab what exists; never rebuild it.**

**Refresh the volatile layer as a three-state delta.** The time-sensitive foundation re-runs against
current reality, graduating the Assumptions Ledger (§2a) from *Assumed / Watch* to *Confirmed / Broke /
Refined*: re-run competitive-white-space (commenting on movement and new entrants) → ripple to targeting
(audience size & priority shifts) → ripple to messaging & offer (now informed by real campaign data).
Every refreshed module and every diagnostic is stated as **starting assumption → what the data says →
where we go**, so the report is a narrative of what held vs broke, not a fresh snapshot.

**Longitudinal snapshot store — trends, account movement, the live-dashboard tier.** Each cycle writes its
normalized datasets (accounts, segments, KPIs, pipeline — the SPEC §(C) input shapes) to a versioned,
deploy-excluded `_context/data/<period>/`. The room reads the **current** snapshot for state and **diffs
the prior** for deltas — account stage movement, segment-efficiency trend, KPI trajectory. This store is
the spine the Phase-3 Live Dashboard rides: clients who pay for it get a higher snapshot cadence
(weekly/monthly) off the same engine, no rebuild.

---

## 16. Honest status — regenerated from the real skills

The Industrial Fire room has been **regenerated from the real stored skills (§14–15) against the
cataloged source data (§12)** — White Space (`competitive-white-space`), Business
(`ecosystem-audit`), Audience (`targeting-worksheet` + `warm-audience-priority-map`), Messaging
(`messaging-offer-architecture`), Strategy (`client-onboarding-strategy`), and the 90-Day Plan
(`ninety-day-campaign-build`) each now mirror their skill's canonical section spec, with numbers
reconciled against the live source of truth. The room is the **delivery surface**, not the strategy
itself — the skills + `_context` are the engine.

**What runs on data, not yet:** the Phase-2/3 Impact-Report & quarterly diagnostic layer (§15) is
stored and specced but executes at the 60-day / QBR cadence on **live** engagement data — it can't
be pre-rendered. The forcing function (§13) re-runs the affected skills at every QBR / Impact Report
/ new-channel / quarterly refresh, so the room reflects current reality, not a launch snapshot.

This same engine — DNA + skills + `_context` pattern — is what every **next client** room is built from.

---

## 17. Template repo vs per-client repo — the separation rule

There are two kinds of repo, and the line between them is **locked**:

**The master template repo** (the engine, client-agnostic):
- `STRATEGY_ROOM_BLUEPRINT.md` (this DNA), `CLAUDE.md` (build runbook), `.claude/skills/` (the real
  skill suite, auto-triggering), shared `style.css` / `gate.js` / `vercel.json` / `.vercelignore`, the section-page
  shells, and a **placeholder `room.config.json`** (empty/example values).
- It contains **no client data**: no names, numbers, pool sizes, accent, password, logo, Drive IDs.
  `_context/CLIENT_CONTEXT.md` does **not** ship in the template — it starts empty per client.

**A per-client repo** (one room, created from the template):
- Created with `gh repo create <client> --template <master-template>` (or a clone), then:
  fill `room.config.json` with the client's knobs; create an **empty** `_context/CLIENT_CONTEXT.md`
  and catalog from source (§12); run the skills on the real data (§14) and render into the sections.
- All client-specific content lives in that repo only — never back-propagated into the template.

**Promotion rule (template ← client):** only *generic engine improvements* flow back to the master
template — a better section shell, a sharper skill spec, a new locked rule, a doctrine refinement.
**Client specifics never flow back.** When a build surfaces a reusable lesson, encode the *pattern*
in the DNA/skills, not the example. Skills live in **`.claude/skills/`** (committed) so they auto-trigger in
every Claude Code session — in both the template and each client repo; raw `.skill` exports are archived in
`_context/skills/_exports/`.
