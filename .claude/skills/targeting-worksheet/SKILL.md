---
name: targeting-worksheet
description: >
  Create a multi-channel targeting worksheet mapping LinkedIn audience architecture,
  third-party enrichment signals, and paid search keywords to competitive white-space
  findings. Produces BOTH a dark-themed HTML visual AND a branded Impactable DOCX.
  This is Step 2 of the onboarding diagnostic sequence, built AFTER the ecosystem audit
  and competitive white space analysis.
  Trigger on: 'targeting worksheet,' 'audience worksheet,' 'build the targeting,' 'audience
  architecture,' 'who should we target,' 'LinkedIn targeting plan,' 'targeting strategy,'
  'build the audiences,' 'keyword map,' or any request combining LinkedIn audience planning
  with third-party signals and search keywords. Also trigger after competitive white-space
  or company recon when user says 'now build the targeting,' 'who do we go after,' 'map
  the audiences,' or 'do the targeting piece.'
---

# Targeting Worksheet Skill

## What This Produces

Two deliverables:
1. **Dark-themed HTML visual** (`[ClientName]_Targeting_Worksheet.html`) — screenshot-ready
2. **Branded Impactable DOCX** (`[ClientName]_Targeting_Worksheet.docx`) — shareable

Both saved to `/mnt/user-data/outputs/`.

This is the "who do we target and why" document. The second onboarding diagnostic that
the client validates before the strategy doc is built.

## Position in Onboarding Sequence

```
Ecosystem Audit (Step 1) → THIS SKILL (Step 2) → Messaging Architecture (Step 3) → Strategy Doc
```

## Prerequisites

**Required:** Competitive White Space — white space gaps anchor cold audience rationale.

**Recommended:** Ecosystem Audit — warm audience inventory determines warm vs. cold start
and tier allocation. Company Recon — ICP, verticals, buyer profiles.

**If no white space exists:** Skill still works but cold audience rationale will be based
on general research rather than competitive positioning.

## What the Strategy Doc Pulls from This

- The Play → "Who we target" (top personas, tier priorities, rationale)
- Section 4 → audience pocket tables, Google keyword architecture
- Section 5 → campaign table audience references, budget allocation by tier
- Warm vs. cold start determination → drives entire campaign sequencing

## Input Requirements

Pull from conversation context if available. Confirm gaps:
1. Client name and URL
2. What they sell (one-liner)
3. Primary verticals
4. Target buyer personas (roles, seniority, functions)
5. Monthly ad budget range
6. Competitive landscape (who, where the white space is)
7. Warm audience inventory (from ecosystem audit: CRM lists, email lists, retargeting pools)

## Runtime Doctrine Lookups

Query `Impactable Agent:search_impactable_knowledgebase` before building:
- "audience targeting LinkedIn filters job title seniority matched audiences"
- "third-party targeting technographic intent signals custom audiences"
- "Google Ads keyword strategy B2B high intent"

Key defaults:
- Audience efficiency ladder: CRM retargeting → website visitors → ABM → selective cold
- Budget allocation (warm start): 60% warm, 25% ABM, 15% cold test
- Budget allocation (cold start): 40% warm (builds fast), 35% ABM, 25% cold
- Minimum cold audience size: ~45K-50K for efficiency
- Under $3K/month: single channel, single cold audience. Do not split.
- Always disable Audience Expansion
- Filter retargeting pools by ICP (seniority, function, industry)

## Document Structure

### Section 1: LinkedIn Native Filters and Signals

Organized by Impactable's audience efficiency ladder:

**Tier 1: Warm Audience Retargeting (Highest Priority)**
- Website visitors (Insight Tag) — filtered by ICP
- LinkedIn ad engagers
- Video viewers (50%+)
- Company page visitors/followers
- CRM / event contact uploads (Matched Audiences)
- For each: specify ICP layer filters (seniority, function, industry)
- Note sizes from ecosystem audit if available

**Tier 2: ABM Target Accounts**
- Named company list (tiered: primary, secondary)
- Person-level filters layered on company list (title keywords, seniority, function)
- Estimated audience size
- Source of list (CRM, DemandSense, Sales Nav, client-provided)

**Tier 3: Selective Cold Audiences (one at a time)**
For each cold persona (rank by priority, typically 2-4):

| Filter | Setting |
|--------|---------|
| Job Title Keywords | [Specific titles] |
| Seniority | [Director, VP, CXO, etc.] |
| Function | [Marketing, IT, Finance, etc.] |
| Industry | [Specific industries] |
| Company Size | [Range] |
| Member Skills | [High-signal enrichment] |
| Member Groups | [High-signal enrichment] |
| Geography | [Specific regions] |
| Exclusions | [Competitors, existing customers, non-ICP] |
| Estimated Size | [Range, e.g. ~30K-50K] |
| Why this persona | [Connect to white space gap] |

**Budget Framework Callout:**
State the allocation based on warm audience inventory from ecosystem audit.
Warm start: 60/25/15. Cold start: 40/35/25. Adjust per actual pool sizes.

### Section 2: Third-Party Fit and Intent Signals

Map 6-10 enrichment signals:

- **Technographic:** What tech stack indicates fit or pain?
- **Hiring:** What job postings indicate active investment in the problem?
- **Funding:** Recent raises indicating buying capacity
- **Event:** Conferences and webinars concentrating buyers
- **Intent:** Bombora/6sense/G2 topic surges relevant to client category
- **Pain:** Industry-specific triggers creating urgency
- **Maturity:** Platform migrations or org changes opening vendor selection

For each: what it indicates, why it matters, source for obtaining it.

**Enrichment Workflow Callout:** Recommend Clay to build scored target account list
combining top 2-3 signals, then upload to LinkedIn as Matched Audience.

### Section 3: Paid Search High-Intent Keywords

Map 10-15 keyword themes across intent levels:

**High Intent (active evaluation):**
- Category + buyer qualifiers ("[category] software for [industry]")
- Competitor conquest ("[competitor] alternative")
- Brand defense (client's own terms)
- Need-match aligned to white space differentiators

**Medium Intent (research/comparison):**
- Problem-aware queries
- Technical comparison queries

**Low Intent (content play):**
- Broad category research (flag as content-only, not conversion)

For each: intent level, buyer signal, competition estimate, tactical notes.

**Google Strategy Rec:** Which 5-6 keywords to start with, estimated spend.
**Negative Keywords:** 5-8 categories to exclude with reasoning.

## HTML Visual Design

Dark-themed, Impactable visual DNA:
```css
--bg: #0a0e1a; --surface: #111827; --card: #1a2236; --border: #2a3654;
--navy: #1A3B6D; --blue: #0099D1; --teal: #00C4B3; --orange: #F4A261;
--yellow: #FFD166; --white: #F8FAFC; --muted: #94A3B8;
```
- Section numbers in teal circles
- Persona cards with colored top borders (teal warm, orange cold, blue ABM)
- Filter values as monospace tags
- Intent-level badges (green high, orange medium, gray low)
- Font: Space Grotesk headings, JetBrains Mono filter tags (Google Fonts)
- Impactable footer with LinkedIn Marketing Partner

## DOCX Design

Follow `/mnt/skills/public/docx/SKILL.md` and `/mnt/skills/organization/impactable-brand/SKILL.md`.
Arial, navy headers, light gray alternating rows, US Letter, validate after creation.

## Workflow

1. **Gather inputs** from conversation context (prior recon, white space, ecosystem audit).
   If gaps, ask user to confirm: client name, verticals, personas, budget, warm pools.
2. **Research** if no white space exists: search competitors, knowledge hub, keyword landscape.
3. **Build HTML first** (faster, gives user something to review immediately).
4. **Build DOCX second.**
5. **Present both files.** Brief summary highlighting top targeting insight.

## Writing Rules

- Practitioner-level, direct. Written for someone who builds campaigns.
- Every filter recommendation includes a "why" connected to white space or doctrine.
- Audience size estimates required (ranges OK, note "estimate after build" if unknown).
- Budget-aware: $3K client and $30K client get different tier allocations.
- LinkedIn filter names match actual Campaign Manager terminology.
- Negative keywords mandatory (5+ with reasoning).
- No em dashes. No emojis in DOCX. No filler.

## After Creation

1. Present both files
2. Summary: top targeting insight, warm vs. cold start determination, primary persona
3. Next step: messaging-offer-architecture (Step 3) or strategy doc if messaging exists

## Cross-Skill References

**Upstream:** `competitive-white-space` (required), `ecosystem-audit` (recommended)
**Downstream:** `client-onboarding-strategy` (Section 4, The Play, campaign table),
`messaging-offer-architecture` (persona definitions feed persona message map),
`campaign-execution-playbook` (build specs reference these audiences)
