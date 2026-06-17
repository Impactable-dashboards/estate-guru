---
name: channel-efficiency-diagnostic
description: >
  Create a Channel Efficiency and Budget Allocation diagnostic report measuring marketing investment against pipeline creation, deal quality, and revenue. Layer 2, Report 3 of the quarterly diagnostic architecture, built BEFORE the Impact Report. Triggers on: 'channel efficiency,' 'budget allocation,' 'channel performance,' 'spend analysis,' 'channel mix,' 'marketing ROI,' 'cost per deal,' 'pipeline efficiency,' 'marketing efficiency,' 'spend vs pipeline,' 'budget review,' 'channel diagnostic,' 'where should we spend,' 'which channel is working,' 'are we spending efficiently,' or when the user has Windsor.ai spend data plus HubSpot deal data and wants to understand how marketing investment creates revenue. Also trigger when building the Impact Report and the channel/investment slides need data. Fire even for casual requests like 'how efficient are we' or 'is the spend working.'
---

# Channel Efficiency & Budget Allocation Diagnostic

## Core Philosophy: Pipeline-Anchored, Not Channel-Anchored

This report answers one question: **"How efficiently does marketing investment create future revenue?"**

Most channel reports measure conversions (clicks, leads, form fills). Those are channel signals, not business outcomes. A click is not a deal. A lead is not revenue.

This diagnostic anchors every metric to the pipeline:
- **Spend vs pipeline created** (deals opened, not leads generated)
- **Revenue per marketing dollar** (won revenue from deals created in each investment period)
- **Cost per won deal** (marketing investment divided by deals that actually closed)
- **Deal quality** (average deal size, close rate by creation period)
- **Channel correlation** (which channel mix periods produce the best pipeline outcomes)
- **Efficiency trend** (is the system getting smarter as it learns, or getting worse as budgets shift)

Channel-level metrics (CPA, CTR, CPC) are still included, but as supporting evidence beneath the pipeline view, not as the primary frame.

## Two-Layer Analysis Framework

### Layer A: Pipeline-Anchored Efficiency (THE PRIMARY VIEW)

This is what leadership cares about. Monthly marketing investment mapped against deal creation, pipeline quality, and revenue.

**Data required:**
1. Windsor.ai monthly spend by channel (LinkedIn, Google, Meta, etc.)
2. HubSpot deals with: `createdate`, `amount`, `dealstage`, `closedate`, `hs_analytics_source`, `pipeline`
3. Period: minimum 4 months for trend, ideally 6-12 months

**Analysis to produce:**

**1. Monthly Efficiency Table**
For each month in the reporting period:

| Month | Mkt Spend | Deals Created | Pipeline Created ($) | Won Revenue ($) | Lost ($) | Close Rate | Cost/Won Deal | Revenue per $1 Spent |
|-------|-----------|---------------|---------------------|-----------------|----------|------------|---------------|---------------------|

Key metrics:
- **Deals Created**: Count of HubSpot deals with `createdate` in that month
- **Pipeline Created ($)**: Sum of `amount` for all deals created that month
- **Won Revenue ($)**: Sum of `amount` for deals created that month that reached `closedwon` (regardless of WHEN they closed)
- **Close Rate**: Won count / (Won + Lost) count for deals created that month
- **Cost per Won Deal**: Marketing spend that month / won deal count from that month's cohort
- **Revenue per $1 Spent**: Won revenue from that month's cohort / marketing spend that month

IMPORTANT: Deals are grouped by CREATION date, not close date. A deal created in January that closed in March counts as January's pipeline. This shows which months of marketing investment produced the most future revenue.

**2. Efficiency Trend Chart**
Line chart showing three metrics over time:
- Marketing spend (bars, left axis)
- Revenue per $1 spent (line, right axis)
- Cost per won deal (line, right axis)

This reveals whether efficiency is improving, declining, or stable as investment changes.

**3. Source Attribution**
Group HubSpot deals by `hs_analytics_source`:
- REFERRALS: Partner, word of mouth, existing network
- DIRECT_TRAFFIC: Direct website visits (may include LinkedIn-influenced but untracked)
- OFFLINE: Manual entry, events, outbound
- SOCIAL_MEDIA: Confirmed social channel attribution
- ORGANIC_SEARCH: SEO-driven
- PAID_SEARCH: Google Ads
- PAID_SOCIAL: LinkedIn Ads, Meta Ads

For each source: deal count, pipeline value, won revenue, close rate. This answers: "What percentage of pipeline does marketing provably create vs what percentage comes from referrals and direct?"

**4. Budget Change Impact Analysis**
When marketing spend changes significantly (>20% month-over-month), measure the pipeline impact:
- If spend DECREASED: Did pipeline creation decrease proportionally, less than proportionally (efficiency gain), or more than proportionally (suggesting we cut past the optimization floor)?
- If spend INCREASED: Did pipeline increase proportionally, or was there diminishing return?
- Lag analysis: Budget changes often take 30-90 days to show pipeline impact. Flag this explicitly.

**5. Optimal Investment Range**
Based on the efficiency trend, identify:
- The month with best Revenue per $1 (the efficiency peak)
- The month with most absolute won revenue (the volume peak)
- The spend range where both metrics are above median (the optimal zone)
- Any month where efficiency dropped sharply (the floor)

### Layer B: Channel Performance (SUPPORTING EVIDENCE)

This is the traditional channel analysis. It supports Layer A by showing WHERE within channels the efficiency lives.

**Data required:**
1. Windsor.ai daily spend by channel and campaign (MANDATORY for spend verification)
2. Campaign-level performance: impressions, clicks, conversions
3. DemandSense rate accounts for LinkedIn company-level attribution

**Analysis to produce:**

**1. Channel Scorecards**
Per channel: verified spend, impressions, clicks, conversions, cost per conversion, pipeline attributed

**2. Three-Tier Pipeline Attribution**
Never present revenue attribution as a single number. Always three tiers:
- **Tier 1: Click-Verified** — Companies where someone clicked an ad AND a HubSpot deal exists. Cross-reference rate_accounts CSV (clicks > 0) with HubSpot closed-won deals by company name.
- **Tier 2: Impression-Verified** — Companies with ad impressions AND a HubSpot deal. Weaker than click.
- **Tier 3: Ecosystem** — All companies in LinkedIn Company Engagement Report with deals. Includes organic. Always caveat.

How to build:
```
1. Pull HubSpot closed-won deals (company name, amount)
2. Pull rate_accounts from DemandSense (company name, clicks, impressions)
3. Normalize company names (lowercase, strip whitespace)
4. Match: clicks > 0 = Tier 1. Impressions only = Tier 2. No match = Tier 3.
5. Also check hs_analytics_source for SOCIAL_MEDIA or PAID_SOCIAL deals.
```

**3. Campaign Rankings**
Top 5 to scale, top 5 to fix, top 5 to cut. Each with specific metrics and rationale.

**4. LinkedIn Funnel Stage Efficiency**
Break LinkedIn into TOF / MOF / BOF by campaign naming convention:
- TOF: Brand awareness, cold audience, impression-based
- MOF: Retargeting, engagement, website visitor audiences
- BOF: Conversion, lead gen forms, newsletter subscribe

Show spend, conversions, and CPA per stage. MOF typically drives 70-85% of conversions at the best CPA.

**5. Waste Identification**
Specific campaigns and tactics that should be cut or redirected:
- Campaigns with $500+ spend and 0 conversions
- Campaigns with CPA > 3x account average
- Broken campaigns (spend but zero impressions/clicks)
- Wrong-intent campaigns (validated by search term analysis from Messaging diagnostic)
- Monthly dollar value of recoverable waste

**6. Channel Expansion Triggers**
Based on the Impactable knowledge base, when should new channels be added?
- Programmatic: When LinkedIn retargeting pools exceed 5,000 and frequency > 3x/month
- Meta: When LinkedIn MOF is efficient and the client wants to test broader reach
- Google: When brand search volume indicates demand exists to capture

## Windsor.ai Verification (MANDATORY)

CSV exports from LinkedIn Campaign Manager often represent cumulative totals, not monthly figures. This has caused 3x overstatement in past reports.

**Always:**
1. Pull daily spend from Windsor.ai for the reporting period
2. Aggregate by month to get actual monthly spend per channel
3. Cross-reference with any CSV totals
4. Windsor.ai is the source of truth when they disagree

**Windsor.ai pull for LinkedIn:**
```
connector: linkedin
accounts: [account_id]
fields: ["month", "spend", "impressions", "clicks", "conversions"]
date_from / date_to: reporting period
```

**Windsor.ai pull for Google:**
```
connector: google_ads
accounts: [account_id]
fields: ["month", "spend", "impressions", "clicks", "conversions"]
date_from / date_to: reporting period
```

**For campaign-level detail:**
```
fields: ["campaign", "spend", "impressions", "clicks", "conversions"]
```

## HubSpot Deal Pull

```
objectType: deals
filterGroups: [{filters: [{operator: "GTE", propertyName: "createdate", value: "[start_date]"}]}]
properties: ["dealname", "amount", "dealstage", "createdate", "closedate", "hs_analytics_source", "pipeline"]
sorts: [{direction: "ASCENDING", propertyName: "createdate"}]
limit: 200
```

Paginate through all results. Group by month of `createdate`.

Deal stages to classify:
- `closedwon` = Won revenue
- `closedlost` = Lost
- Everything else = Still in pipeline (active)

## Report Sections (9 Sections)

### Section 1: Hero Stats
- Total marketing investment
- Revenue per $1 spent (best month)
- Cost per won deal (best month)
- Pipeline close rate
- Efficiency improvement % (first month vs last month CPA)

### Section 2: Pipeline-Anchored Efficiency (THE HEADLINE)
Monthly table: Spend, Deals Created, Pipeline $, Won $, Close Rate, Cost/Won Deal, Revenue/$1.
Efficiency trend visualization.
The narrative: Is the system getting more efficient over time? Where was the peak? Did any cuts go too deep?

### Section 3: Budget Change Impact
If spend changed significantly: What happened to pipeline? Proportional? Better? Worse?
Lag analysis: Any evidence that budget changes take 30-90 days to show?
Optimal investment range identified.

### Section 4: Source Attribution
HubSpot source breakdown: What % of pipeline comes from each source?
Marketing-attributable vs referral/direct split.
Insight: If REFERRALS dominate, marketing is underweight. If PAID dominates, marketing is carrying the load.

### Section 5: Channel Scorecards
Per-channel: verified spend, key metrics, pipeline attributed.
Channel mix assessment: current ratio vs recommended ratio.

### Section 6: Three-Tier Pipeline Attribution
Tier 1, 2, 3 with named companies and amounts.
Attribution gap: How many deals have NO channel attribution? That's the CAPI/tracking gap.

### Section 7: Campaign Rankings
Scale, Fix, Cut lists with specific campaigns and dollar impacts.
LinkedIn funnel stage efficiency (TOF/MOF/BOF).

### Section 8: Waste Identification
Specific waste sources with monthly dollar recovery amounts.
Total recoverable budget.
Where to redirect (channel expansion or reinvestment in winners).

### Section 9: Recommendations
5-7 specific actions with expected impact, each traced to a finding.
Channel expansion triggers if applicable.
Budget reallocation model with dollar amounts.

## Output Format

**Interactive HTML Dashboard** with dark theme and Impactable brand colors.

The pipeline-anchored efficiency table (Section 2) should be the FIRST thing the viewer sees after hero stats. Channel metrics come after, as supporting evidence.

Save to: `/mnt/user-data/outputs/[Client]_Channel_Efficiency_Budget_Allocation.html`

## How This Differs from the Ads Audit Skill

The `ads-audit` skill is a point-in-time setup audit: Is the account architected correctly? Are campaigns structured well? Is tracking working?

This skill is a recurring quarterly efficiency diagnostic: How efficiently does marketing spend create pipeline and revenue over time? It assumes the account is already running and asks whether the investment is paying off.

| | Ads Audit | Channel Efficiency Diagnostic |
|---|---|---|
| Frequency | One-time or annual | Quarterly |
| Primary metric | Campaign setup quality | Revenue per marketing dollar |
| Data anchor | Campaign structure | HubSpot deal creation date |
| Output | .docx audit document | Interactive HTML dashboard |
| Pipeline analysis | None | Three-tier attribution + pipeline velocity |
| Spend verification | Optional | Mandatory (Windsor.ai) |
| Efficiency trend | No | Yes (month-over-month) |

## Writing Rules

Same as all Impactable diagnostics:
- Do NOT use em dashes, emojis, or banned AI vocabulary
- Do NOT invent data
- Lead with pipeline-anchored findings, not channel metrics
- Be honest about efficiency trends (if cuts went too deep, say so)
- Name specific companies in attribution tiers
- Include verdicts (Scale, Fix, Cut) for campaigns
- State attribution caveats plainly

## Cross-Skill Dependencies

- `impactable-brand` for brand tokens
- `linkedin-ads` for LinkedIn-specific analysis patterns
- `google-ads` for Google-specific analysis patterns
- `messaging-creative-diagnostic` (Report 4) for search term waste validation
- `impact-report` skill consumes this report's findings for the investment and channel slides
- `ads-audit` is complementary: run the audit first to fix setup, then run this diagnostic quarterly to measure efficiency
