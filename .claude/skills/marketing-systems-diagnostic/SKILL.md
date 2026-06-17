---
name: marketing-systems-diagnostic
description: >
  Create a Marketing Systems Diagnostic mapping every paid, organic, and outbound motion
  by funnel stage with channel efficiency by role, warm audience saturation, budget
  recommendation, and expansion roadmap. Layer 3 of quarterly diagnostics, built BEFORE
  the Impact Report. Trigger on: 'channel efficiency,' 'budget allocation,' 'channel
  performance,' 'spend analysis,' 'channel mix,' 'marketing systems,' 'systems check,'
  'budget review,' 'where should we spend,' 'which channel is working,' 'marketing
  ecosystem,' 'channel health,' 'budget recommendation,' or when campaign data exists
  across LinkedIn, Google, and/or programmatic. Also trigger when building the Impact
  Report and the ecosystem or channel slides need data. Fire for casual requests like
  'is the spend working,' 'show me the system,' or 'do the channel piece.'
---

# Marketing Systems Diagnostic

## What This Report Answers

One question: **"Is every dollar and every motion aligned to the right funnel stage, and what unlocks next?"**

This is NOT a campaign audit (that's the ads-audit skill). This is a strategic
systems-level view that maps the entire marketing ecosystem by funnel stage, checks
warm audience saturation, evaluates channel efficiency by each channel's actual role,
and produces a budget recommendation with a phased expansion roadmap.

## Philosophy

### Funnel-stage-first, not channel-first
Channels are the implementation layer. The diagnostic organizes by funnel stage (TOF,
MOF, BOF) and shows which channels and motions serve each stage. This reframes the
conversation from "how is LinkedIn performing" to "is our awareness engine building
warm pools fast enough, is our retargeting engine converting them, and does our BOF
infrastructure close them."

### Measure each channel by its job
TOF's job is reach — measured by new accounts entering the warm pool, not by CPA.
MOF's job is conversion — measured by CPA and pipeline influenced.
BOF's job is pipeline creation — measured by deals generated.
Programmatic's job is frequency extension — measured by presence, not direct conversion.
Organic's job is compounding trust — measured by warm pool growth and content repurposability.

A diagnostic that judges TOF by CPA or programmatic by last-touch conversions produces
the wrong recommendations. Frame each channel's metrics by its actual role.

### Warm first, always
Before expanding channels or going cold, prove that warm audiences are fully penetrated.
If the retargeting pools, newsletter lists, CRM contacts, and signal-identified accounts
are not fully activated, adding new cold budget is the wrong move. Shift budget to
saturate warm first.

### Don't starve TOF to favor MOF
Without TOF, the warm pools shrink. MOF runs out of retargeting audiences within 90 days.
The diagnostic must show the healthy tension between building new warm audiences (TOF)
and converting existing ones (MOF/BOF). The budget recommendation balances this.

### Dual purpose: retention + expansion
For the client: "My money is in the right places, the system is working, and I can see
the path to more pipeline."
For the agency: The expansion recommendation is the natural upsell backed by data. Clients
who see the system and the next lever don't churn — they expand.

## When to Build This

- Quarterly, as Layer 3 of the diagnostic architecture (after Audience Segment Intelligence
  and Account Intelligence, before Messaging + Creative)
- Before any Impact Report (the IR pulls from this for Acts 4-6)
- When the client asks about budget, channel mix, or expansion
- When retention risk exists and we need to show system health
- When a new channel is being considered and we need the readiness case

## Required Data Sources

### MUST HAVE (at least one paid channel's data):

1. **LinkedIn Campaign Manager Performance Export** (CSV from DemandSense)
   - Columns: CAMPAIGN, COST, IMPRESSIONS, CLICKS, CTR, CPM, CPC, ENGAGEMENTS,
     ENGAGEMENT RATE, VIDEO VIEW RATE, FREQUENCY
   - This is the primary data source for LinkedIn efficiency analysis
   - Parse funnel stage from campaign naming convention:
     `[FUNNEL] | [OBJECTIVE] | [FORMAT] | [AUDIENCE]`

2. **LinkedIn Conversion Export** (CSV from DemandSense)
   - Columns: CONVERSION NAME, CAMPAIGN, TYPE, TOTAL CONVERSION VALUE, CONVERSIONS,
     CLICK CONVERSIONS, VIEW CONVERSIONS
   - Use "last-touch" conversion types as the primary KPI (filter by 'last' in
     CONVERSION NAME). "Every touch" double-counts and inflates numbers.
   - Merge to campaign performance data on CAMPAIGN name

3. **Google Ads Data** (Optmyzr PDF or Windsor.ai)
   - Key metrics: Spend, Clicks, Impressions, Conversions, CPA, CTR, Avg CPC,
     Quality Score, Impression Share
   - If Optmyzr PDF: render pages as images, extract data visually
   - If Windsor.ai: pull via connector with fields for campaign, spend, clicks,
     impressions, conversions

### STRONGLY RECOMMENDED:

4. **Day-Parting Data** (CSV from DemandSense)
   - Hourly impression distribution by day of week
   - Used for the day-part efficiency heatmap and off-hours waste calculation

5. **LinkedIn Company Hub Exports** (CSV)
   - Engagement export: Company Name, Engagement Level, Paid Impressions, Paid Clicks,
     Paid Conversions, Organic Impressions
   - Deal export: Company Name, Engagement Level, Deal Status, Pipeline Value,
     Revenue Won, Closed-Lost Value
   - Cross-reference for pipeline attribution

6. **Rate Accounts CSV** (DemandSense)
   - Account-level ad performance data
   - Already consumed by Layer 2 (Account Intelligence) but useful for cross-channel
     account-level analysis

### NICE TO HAVE:

7. **Programmatic data** (StackAdapt exports or client-provided)
   - Spend, impressions, formats, retargeting segment performance
8. **Meta Ads data** (if active)
9. **CRM pipeline data** (HubSpot deals via MCP)
10. **Sales Navigator exports** (profile visitors, company followers)

### CLIENT CONTEXT (from prior diagnostics or conversation):

- Monthly budget by channel (ask user to confirm actual monthly spend — campaign
  exports may cover different time periods than one month)
- Active channels and services
- Organic motions in play (TL, blog, newsletter, outreach)
- Known warm audience pools and sizes
- Mountain stage and strategic direction

**CRITICAL: Always confirm actual monthly spend figures with the user.** Campaign
exports may cover periods longer or shorter than one month. Do not assume the CSV
total equals monthly spend.

## Data Processing Workflow

### Step 1: Confirm Client Context

Before processing data, establish:
- Client name and which channels are active
- Actual monthly spend per channel (user-confirmed, not assumed from CSVs)
- Which organic/outbound motions are running
- Known warm audience pools (retargeting sizes, CRM contacts, newsletter subs,
  Sales Nav signals)
- Any active expansion discussions or channel additions being considered

If context exists from prior conversation, project files, or memory, use it. If gaps
exist, ask before building.

### Step 2: Parse Campaign Data

```python
import pandas as pd

# LinkedIn campaign performance
camp = pd.read_csv(filepath)
for col in ['COST','IMPRESSIONS','CLICKS','CTR','CPM','CPC','ENGAGEMENTS','FREQUENCY']:
    camp[col] = pd.to_numeric(camp[col], errors='coerce').fillna(0)

# Parse funnel stage from naming convention
def parse_funnel(name):
    n = name.upper()
    if n.startswith('TOF'): return 'TOF'
    elif n.startswith('MOF'): return 'MOF'
    elif n.startswith('BOF'): return 'BOF'
    else: return 'Other'

camp['Funnel'] = camp['CAMPAIGN'].apply(parse_funnel)

# LinkedIn conversions — last-touch only
conv = pd.read_csv(conv_filepath)
last_touch = conv[conv['CONVERSION NAME'].str.contains('last', case=False, na=False)]
lt_by_camp = last_touch.groupby('CAMPAIGN').agg({
    'CONVERSIONS':'sum','CLICK CONVERSIONS':'sum','VIEW CONVERSIONS':'sum',
    'TOTAL CONVERSION VALUE':'sum'
}).reset_index()

# Merge
merged = camp.merge(lt_by_camp, on='CAMPAIGN', how='left')
merged['CONVERSIONS'] = merged['CONVERSIONS'].fillna(0).astype(int)
merged['CPA'] = merged.apply(
    lambda r: r['COST']/r['CONVERSIONS'] if r['CONVERSIONS']>0 else 0, axis=1
)
```

### Step 3: Aggregate by Funnel Stage and Format

Funnel stage aggregation shows where spend and conversions concentrate.
Format aggregation shows which ad formats convert most efficiently.

Parse format from campaign name:
- TL Image, TL Video, Text Ads, Spotlight, Newsletter, Follower Ads, Conversation Ads

### Step 4: Process Google Ads Data

If Optmyzr PDF: render pages as images using pymupdf, extract metrics visually.
If Windsor.ai: pull via connector.
Key data points: total spend, conversions, CPA, CTR, conv rate, quality score,
impression share, device split.

Separate brand vs non-brand search if possible (brand = MOF intent capture,
non-brand = TOF demand capture).

### Step 5: Process Day-Parting Data

Calculate:
- Business hours percentage (8AM-2PM weekdays)
- Off-hours percentage (8PM-5AM all days)
- Weekend percentage
- Estimated dollar waste in off-hours (off-hours % x total LinkedIn spend)

### Step 6: Cross-Reference Pipeline Data

If Company Hub exports exist:
- Count companies with revenue won
- Count companies with paid ad exposure
- Calculate overlap (companies with both revenue + ad exposure)
- Flag attribution gaps honestly

## Report Structure (6 Sections)

### Section 1: The System at a Glance

Three-column layout: TOF | MOF | BOF

Each column contains:
- Stage name, title, and one-line purpose
- Monthly paid budget for that stage and % of total
- Every motion (paid + organic) as a pill with:
  - Channel icon/color
  - Motion name
  - Monthly spend (or "—" for organic)
  - Status badge: ON (active and healthy), CORE (the conversion engine),
    LIGHT (running but underweight), AUDIT (needs investigation),
    GAP (missing infrastructure), NEXT (expansion ready to unlock)

**TOF motions typically include:**
Cold LinkedIn ads (ABM + cold audiences), non-brand Google search, organic TL
(reaching non-followers), SEO/blog, YouTube discovery. Potential expansion: Meta
amplification, additional cold audiences.

**MOF motions typically include:**
LinkedIn retargeting ads (the core engine), brand Google search, programmatic
retargeting, LinkedIn organic (to followers), newsletter, YouTube (to subscribers),
warm account outreach/nurture. Potential expansion: Meta retargeting, enhanced
outreach sequences.

**BOF motions typically include:**
Newsletter signup/lead gen ads, Conversation Ads, website demo booking, lead gen
forms, direct outreach close sequences. Common gaps: newsletter subscribers not
tracked as leads, warm accounts with no systematic close sequence.

The system map should make gaps immediately visible. If BOF has two GAP badges,
the client sees the problem without being told.

Below the map: one insight box summarizing system health.

### Section 2: Budget Map

Visual representation of total monthly paid spend split by channel AND funnel stage.
Use a treemap-style grid where block size is proportional to spend. Each block shows
channel name, dollar amount, and stage. Expansion opportunities shown as dashed-border
blocks.

This visual becomes the Impact Report Act 4 ecosystem slide.

### Section 3: Channel Efficiency Scorecard

One card per channel/motion showing:
- Monthly spend
- Key metrics appropriate to that channel's role
- Efficiency verdict: SCALE, MAINTAIN, OPTIMIZE, AUDIT, REDUCE

**Role-appropriate metrics:**
- LinkedIn Retargeting (MOF): CPA, conversions, best-performing format/campaign
- LinkedIn Cold (TOF): accounts reached, new warm pool entries, campaign count
- Google Ads: CPA, CTR, conv rate, quality score, impression share
- Programmatic: spend, frequency role, attribution model
- Newsletter/BOF: conversions, subscriber-to-pipeline path status
- Organic: compound effect description, warm pool feed rate

Include a day-part efficiency note if day-parting data is available (% off-hours,
estimated waste, golden window recommendation).

### Section 4: Warm Audience Health

Horizontal bar for each warm audience pool showing:
- Pool name and size
- Estimated saturation level (visual bar)
- Status note (healthy, under-penetrated, untapped)

Typical warm pools:
- Ad engagers (retargeting pool) — usually the healthiest
- Website visitors (DemandSense/WebID identified)
- Newsletter subscribers — often the largest untapped pool
- CRM contacts — often not uploaded as Matched Audiences
- Profile visitors (Sales Nav) — often light outreach only
- Company page followers

End with a warm saturation verdict: are warm pools fully activated before cold
gets more budget?

### Section 5: The Roadmap

Three-phase horizontal flow: Now → Next → Later

**Now (Optimize):** Actions within existing budget. Zero incremental cost.
Typically: warm audience uploads, campaign consolidation, budget reallocation
from waste to converting campaigns, BOF gap fixes.

**Next (Expand):** First paid channel expansion. Specific dollar amount.
Tied to readiness signals. Typically: Meta amplification (enriched account
lists), enhanced outreach, new retargeting layers.

**Later (Scale):** Second expansion once Phase 1-2 are optimized.
Typically: increased cold budget, programmatic scale-up, new geographies
or verticals, CTV/DOOH for high-value accounts.

Each phase lists 4-6 specific actions. No phase is skipped. The data
determines when each activates.

### Section 6: Budget Recommendation Table

Full table showing:
- Channel + funnel stage (rows)
- Current spend, Phase 1 spend, Phase 2 spend (columns)
- Delta with directional color (green up, orange down, purple new, gray flat)
- One-line rationale per row

Phase 1 = reallocation within existing budget (costs nothing).
Phase 2 = first expansion with specific dollar amount.

End with a bottom-line insight: total change, expected impact, and the
zero-cost actions that matter more than any budget shift.

## Output Format

**Interactive HTML Dashboard** using dark theme with Impactable brand colors.

Read `/mnt/skills/organization/impactable-brand/SKILL.md` for brand tokens.

Design tokens:
```css
--bg: #060B14;
--surface: #0F1623;
--card: #161E2E;
--border: #253044;
--navy: #1A3B6D;
--blue: #0099D1;    /* TOF */
--teal: #00C4B3;    /* MOF / primary accent */
--orange: #F4A261;  /* BOF */
--yellow: #FFD166;
--green: #22C55E;   /* healthy / scale */
--red: #EF4444;     /* gap / cut */
--purple: #A78BFA;  /* expansion / next */
--white: #F0F4F8;
--muted: #7B8FA8;
```

Fonts: Space Grotesk (headings), JetBrains Mono (numbers/data).

Status badges: ON (green), CORE (teal), LIGHT (yellow), AUDIT (yellow),
GAP (red), NEXT (purple).

Save to: `/mnt/user-data/outputs/[Client]_Marketing_Systems_Diagnostic.html`

## What the Impact Report Pulls from This

- **Act 4 (Marketing Ecosystem):** The system map visual + budget treemap.
  Shows how channels compound (LinkedIn warms, Google captures, programmatic
  extends, organic compounds).
- **Act 5 (The Play Forward):** Budget reallocation recommendations + roadmap
  phases. The "5 priorities for next 90 days" often includes 2-3 items from
  this diagnostic.
- **Act 6 (Partnership Value):** The expansion case. What Impactable manages
  (the full system), what we identified (waste, gaps, opportunities), and
  the natural next lever with data backing.

## Writing Rules

- Do NOT use em dashes anywhere in the output
- Do NOT invent data. If a metric is unknown, say "unknown" or "to be confirmed"
- Do NOT assume CSV totals equal monthly spend. Always confirm with the user.
- Lead with the system map. The visual overview is the first thing the reader sees.
- Be honest about gaps and attribution limitations
- Frame expansion as readiness-based, not sales-based. "The data says this is ready"
  not "you should add this service"
- Name specific campaigns, audiences, and dollar amounts
- Every verdict traces to a finding
- Use the principle: saturate warm before expanding cold, fix BOF before adding TOF,
  every channel measured by its job

## Cross-Skill Dependencies

- `impactable-brand` for brand tokens and colors
- `linkedin-ads` for LinkedIn campaign analysis context
- `google-ads` for Google Ads analysis context
- `programmatic` for programmatic/StackAdapt context
- `meta-ads` for Meta expansion recommendations
- Audience Segment Intelligence Report (Layer 1) for discovered personas
- Account Intelligence Report (Layer 2) for named account data
- `messaging-creative-diagnostic` (Layer 4) follows this diagnostic
- `impact-report` consumes this diagnostic for Acts 4-6

## Channel Expansion Logic Reference

When recommending expansion, use these readiness patterns:

**Client has LinkedIn only → recommend Google if:**
- In-market search volume exists for their category
- LinkedIn campaigns proved message-market fit
- Conversion tracking infrastructure supports cross-channel attribution
- Budget supports minimum viable Google spend (~$3K/month)

**Client has Google only → recommend LinkedIn retargeting first if:**
- Google is converting but the client wants "more pipeline"
- Site traffic is sufficient to build retargeting audiences (500+ monthly visitors)
- The goal is to increase conversion rate on existing traffic before adding cold reach

**Client has LinkedIn + Google → consider Meta amplification if:**
- LinkedIn campaigns show strong engagement on target account lists
- LinkedIn audience penetration is under 60% of the target list
- Account lists can be enriched (Clay) with personal emails for FB Custom Audience upload
- Budget supports $2-3K/month in Meta spend

**Client has LinkedIn + Google + Meta → consider programmatic if:**
- Existing channels are fully optimized
- Target account list is large enough to justify display/native/CTV frequency
- The goal is broader brand presence and frequency extension
- Budget supports $3-5K/month minimum for StackAdapt

**Always recommend warm audience activation if:**
- CRM contacts are not uploaded as Matched Audiences
- Newsletter/email lists are not uploaded for retargeting
- Signal-identified accounts (site visitors, Sales Nav data) are not receiving
  systematic outreach
- These cost nothing and should be recommended before any paid expansion.

## Warm Audience Saturation Assessment

For each warm pool, estimate saturation as:
- **High (70%+):** Budget is sufficient to reach this pool at converting frequency.
  Example: 90-day retargeting pool of 5K accounts with $5K/month budget.
- **Medium (40-70%):** Budget reaches the pool but not at optimal frequency.
  The pool is larger than the budget can saturate.
- **Low (<40%):** Pool is significantly under-penetrated. Either budget is too low
  or the pool is not activated (not uploaded, not targeted).

Flag any warm pool at Low saturation as the highest-priority budget action.

## After Creation

1. Present the HTML file
2. Summary in chat: system health verdict, #1 efficiency finding, #1 gap,
   and the recommended first action
3. Note which Impact Report acts this feeds and what data the IR will pull
4. Ask if the user wants to proceed to the Messaging + Creative diagnostic (Layer 4)
   or go straight to the Impact Report
