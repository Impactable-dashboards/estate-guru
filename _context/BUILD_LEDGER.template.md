# Build Ledger — <CLIENT>

> Proof-of-work for this room's build/refresh, maintained by the `client-room-pipeline` skill.
> Internal + deploy-excluded; the client-facing render is the room's **Sources & Process** surface.
> The build is **NOT done** until every Definition-of-Done box below is checked. Copy this file to
> `_context/BUILD_LEDGER.md` at the start of a build and fill it as you pass each gate.

**Client:** <name>  ·  **Phase:** <onboarding | impact | dashboard>  ·  **Data-through:** <date>
**Drive root:** <folder id / link>  ·  **Build/refresh date:** <date>  ·  **Operator:** <session>

---

## Gate 0 — Drive Map (complete file-level inventory)
| Folder (recurse all) | # files | Key contents | Read? |
|---|---|---|---|
|  |  |  |  |
**☐ Gate 0 complete** — every subfolder and file inventoried into `CLIENT_CONTEXT.md`.

## Gate 1–2 — Foundation Inventory (read, mapped, gaps closed)
| Foundation doc | Status | Source / output path | Skill (if built) |
|---|---|---|---|
| Executive Snapshot | IMPORTED / REFRESH / MISSING→BUILT |  | client-exec-snapshot |
| Competitive White-Space |  |  | competitive-white-space |
| Targeting Worksheet |  |  | targeting-worksheet |
| Messaging & Offer Architecture |  |  | messaging-offer-architecture |
| Ecosystem Audit |  |  | ecosystem-audit |
| Warm-Audience Priority Map |  |  | warm-audience-priority-map |
| Onboarding / Engagement Strategy |  |  | client-onboarding-strategy |
**☐ Gate 1–2 complete** — zero MISSING remaining; every doc IMPORTED or freshly BUILT.

## Gate 3 — Diagnostics Run (in full — real outputs only)
| Skill | Run? | Output path / link | Notes (or why skipped) |
|---|---|---|---|
| audience-segment-diagnostic |  |  |  |
| messaging-creative-diagnostic |  |  |  |
| channel-efficiency-diagnostic |  |  |  |
| marketing-systems-diagnostic |  |  |  |
| linkedin-system-inspection |  |  |  |
| abm-account-report |  |  |  |
| account-hierarchy |  |  |  |
| impact-report (synthesis) |  |  |  |
**☐ Gate 3 complete** — every applicable skill invoked; outputs saved.

## Gate 4–5 — Surfaced + Room Built
- ☐ **Strategist Brief** (`_context/STRATEGIST_BRIEF.md`) produced — internal catch-up
- ☐ Outputs rendered into **Strategic Assets** + **Sources & Process** surface
- ☐ Room renders the **real outputs** (not summaries)
- ☐ Every number reconciled to source (one home per figure); blueprint locks honored
- ☐ Built the locked phase IA exactly; config (`room.config.json`) = source of truth (accent/password/IA)
- ☐ Tone lint passed; every insight in `{verdict·severity·evidence·action·owner}` grammar

---

## Definition of Done
☐ Gate 0  ·  ☐ Gate 1–2 (zero MISSING)  ·  ☐ Gate 3 (all applicable run)  ·  ☐ Gate 4–5
**Strategist sign-off:** ____________________   **Date:** __________
