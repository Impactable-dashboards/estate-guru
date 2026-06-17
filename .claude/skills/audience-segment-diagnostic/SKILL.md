---
name: audience-segment-diagnostic
description: >
  Create an Audience Segment Intelligence diagnostic report analyzing who engages with ads, how efficiently each segment converts, and what to change. Layer 2, Report 1 of the quarterly diagnostic architecture, built BEFORE the Impact Report. Triggers on: 'audience segment,' 'audience diagnostic,' 'segment intelligence,' 'who is engaging,' 'audience performance,' 'segment efficiency,' 'persona insights,' 'demographic breakdown,' 'seniority performance,' 'industry breakdown,' 'which segments convert,' 'audience analysis,' or when the user has DemandSense Rate data (Rate Industries, Rate Countries, Rate Account Sizes, Rate Job Titles, Rate Job Functions, Rate Seniorities) and wants to understand which audience segments drive results. Also trigger when building the Impact Report and the buyer intelligence slides need data. Fire even for casual requests like 'who is clicking' or 'show me the audience data' or 'which personas convert.'
---

# Audience Segment Intelligence Diagnostic

## What This Report Answers

One question: **"Who are our buyers, how efficiently are we reaching them, and what should we change?"**

This is Report 1 of the quarterly diagnostic architecture. It must be built BEFORE the Impact Report. The Impact Report summarizes findings from this diagnostic.

## Two Deliverables

1. **Interactive HTML dashboard** (primary) — dark-themed, Impactable-branded, with sortable tables, persona cards, efficiency matrix, insight cards, and action recommendations
2. **Branded .docx leave-behind** (secondary) — stores data for the project file and can be shared with the client

## Required Data Sources

### MUST HAVE (at least one):
- DemandSense Audience Tuning screenshots or data from 6 tabs: Rate Industries, Rate Countries, Rate Account Sizes, Rate Job Titles, Rate Job Functions, Rate Seniorities
- Columns needed per tab: Segment name, Clicks (count + %), Impressions (count + %), Cost, CPC, CTR, Conversions, Cost per Conversion, Leads, Cost per Lead

### NICE TO HAVE:
- DemandSense Rate Accounts CSV (company-level engagement data)
- CRM pipeline data / revenue attribution CSV (for cross-referencing leads to pipeline)
- DemandSense Web ID Accounts CSV (website visitor companies)
- DemandSense Web ID Prospects CSV (named individuals visiting site)
- Bi-weekly performance reports (for narrative context)
- Client ICP definition (for verdict calibration)

## Step 1: Extract Data from All 6 Dimensions

For each DemandSense Audience Tuning tab, extract every row:
- Segment name
- Clicks (count and % of total)
- Impressions (count and % of total)
- Cost / Spend
- CPC
- Avg. CTR
- Conversions (on-site tracked events)
- Cost per Conversion
- Leads (LinkedIn Lead Gen Form completions)
- Cost per Lead (CPL)

**Determine the primary conversion metric:** If on-site conversion tracking is working (Insight Tag firing, conversions > 0 across segments), use Cost per Conversion. If tracking is broken or incomplete (conversions mostly 0), use CPL from LinkedIn Lead Gen Forms as the primary efficiency metric. Flag the tracking status in the report.

## Step 2: Assign Verdicts

For every segment in every dimension, assign one verdict:

| Verdict | Criteria | Color |
|---------|----------|-------|
| **INVEST** | Has leads/conversions, strong CTR, confirmed ICP, or clear efficiency signal | Green |
| **HOLD** | Moderate performance, data still building, ICP-adjacent | Blue |
| **REDUCE** | High clicks but zero conversions, poor efficiency, or non-ICP | Orange |
| **EXCLUDE** | Zero leads, very low CTR, near-zero volume, clear non-ICP | Red |
| **WATCH** | Small sample but interesting signal worth monitoring | Purple |

### Verdict logic:
- A segment with leads AND CTR above the campaign average = INVEST
- A segment with high click volume but zero leads = REDUCE (flag as conversion gap)
- A segment with the lowest CPL in its dimension = INVEST (even if small volume)
- A segment with <3 clicks total = EXCLUDE
- A segment that is clearly outside the client ICP (wrong industry, wrong role) with zero leads = REDUCE or EXCLUDE
- A small-sample segment with surprisingly strong CPL or CTR = WATCH

## Step 3: Identify Key Findings

Surface 4-6 insight cards. Each must be grounded in specific data. Three types:

**Opportunity (green border):** A segment outperforming expectations or underinvested relative to its efficiency. Example: a seniority with the lowest CPL that receives the smallest impression share.

**Critical (red border):** A conversion gap, targeting leak, or efficiency problem. Example: a dominant-volume segment with zero lead conversions despite high click rates.

**Watch (orange border):** An anomalous signal worth monitoring but not yet actionable at scale. Example: a tiny segment producing leads at a fraction of the campaign average CPL.

Each insight card has: tag (type), headline (one line), body (2-3 sentences with specific numbers).

## Step 4: Build Buyer Personas

Synthesize 3-5 buyer personas by cross-referencing title, seniority, function, and industry data against lead conversion. Each persona card includes:

- **Name** (e.g., "The Agency Founder")
- **Role description** (e.g., "Economic Buyer — makes the GEO service line decision")
- **Data:** Titles included, combined clicks, CTR range, total leads, best CPL
- **Verdict:** INVEST / HOLD / REDUCE with color coding
- **Action directive:** 2-3 sentences on what to do with this persona (creative direction, budget shift, offer test)

At minimum, produce one persona for: the highest-converting title group, the most efficient seniority, and any high-volume segment with zero conversions (the "stuck" persona).

## Step 5: Build Efficiency Matrix

Show the single best performer per dimension in a quick-scan grid:
- Best Seniority by CPL
- Best Industry by lead volume
- Best Company Size by CPL
- Best Job Function by CPL
- Best Job Title by CPL
- Best Country by CTR or CPC

Each card: dimension label, winner name, key stat, one-line interpretation.

## Step 6: Build Action Recommendations

Create a summary table with columns: Dimension, Action (INCREASE/SCALE/TEST/REDUCE/EXCLUDE), Segment, Rationale, Expected Impact. Include 6-10 recommendations ranked by impact.

## Step 7: Build HTML Dashboard

### Design System (match Impactable diagnostic template):
- Background: `#0a1628` (navy), card surfaces: `rgba(17,29,51,0.7)`
- Accent: `#0099d1` (blue), `#00c4b3` (teal), `#f4a261` (orange)
- Positive: `#22c55e` (green), Negative: `#ef4444` (red), Signal: `#a78bfa` (purple)
- Fonts: DM Sans (body) + JetBrains Mono (data) via Google Fonts
- All tables sortable by clicking column headers
- Verdict badges color-coded per the table above
- Inline bar charts in the Clicks column (proportional width, blue, 15% opacity fill)
- CPL column color-coded: green (<$200), teal ($200-300), orange ($300-350), red (>$350) — adjust thresholds per client benchmarks

### Dashboard sections (in order):
1. **Header** — Report title, client name, date range, badge stats (leads tracked, dimensions analyzed, companies reached)
2. **Tracking alert** (if applicable) — Flag any conversion tracking issues and state which metric is primary
3. **Hero stats** — 5 cards: best CPL (segment), 2nd best CPL, worst CPL, efficiency gap ratio, peak CTR
4. **Dimension tables** — 6 tabs (Seniority, Industry, Company Size, Job Function, Job Title, Country), sortable, with verdict badges
5. **Key findings** — 4-6 insight cards (opportunity/critical/watch)
6. **Efficiency matrix** — Best performer per dimension, 6 cards
7. **Buyer personas** — 3-5 persona cards with stats and action directives
8. **Action recommendations** — Summary table with dimension, action, segment, rationale, expected impact
9. **Footer** — Client, date range, data sources, prepared by Impactable, internal diagnostic note

### JavaScript requirements:
- Tab switching between dimensions (show/hide table data)
- Column sort on click (asc/desc toggle, sort indicator arrows)
- All data stored in a single `DATA` object with keys matching tab names
- Column definitions in a `COLS` array with key, label, and format function
- Verdict badges rendered via HTML spans with CSS classes

### Save to: `/mnt/user-data/outputs/[ClientName]_Audience_Segment_Intelligence.html`

## Step 8: Build .docx Leave-Behind

Use the `impactable-brand` skill and `docx` skill for formatting. Structure:

1. Cover page: "Audience Segment Intelligence Report" + client name + date range + Impactable branding
2. Executive summary: 3-4 bullet findings with specific numbers
3. Tracking note (if applicable)
4. Per-dimension tables (same data as HTML, formatted as Word tables)
5. Verdict key / legend
6. Key findings (same insight card content, formatted as callout boxes)
7. Buyer persona profiles (same persona card content)
8. Efficiency matrix (summary table)
9. Action recommendations (same table)
10. Appendix: data sources and methodology

### Save to: `/mnt/user-data/outputs/[ClientName]_Audience_Segment_Intelligence.docx`

## Writing Rules

**Tone:** Confident, consultative, executive-ready. Data-forward, not salesy.

**Do NOT:**
- Use em dashes (use colons, commas, periods)
- Use emojis in the report body
- Invent data — if a number is not in the source material, write "TBD" or omit
- Sugarcoat problems — honest assessment builds trust
- Describe data without interpreting it — every table needs a "so what"
- Present CPL or cost-per-conversion without noting which metric is primary and why

**DO:**
- Lead with the insight, not the data point
- Frame "REDUCE" and "EXCLUDE" verdicts as efficiency recovery, not failure
- Name the single clearest budget reallocation move in the campaign
- Flag any segment with high clicks and zero conversions as a conversion gap requiring creative/offer testing
- Cross-reference the ICP definition from onboarding against actual engagement data — note any surprises
- Always include the tracking status (is Insight Tag firing? are conversions reliable?)

## Cross-Skill Dependencies

- `impactable-brand` for .docx formatting and color system
- `docx` skill for document generation
- `impact-report` skill — this diagnostic feeds directly into Impact Report slides 6 (Buyer Intelligence) and 12 (ICP Snapshot)
- `client-strategy-doc` or `client-exec-snapshot` for ICP definition reference
- `impactable-audience-report` for Gamma slide prompts (if the user also wants a Gamma deck)
