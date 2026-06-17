---
name: abm-account-report
description: >
  Build a client-facing ABM Account Engagement Dashboard combining LinkedIn and Google Ads data into an interactive HTML report. Shows account funnel (Reached to Opportunity), scored hot-account leaderboard, pipeline cards with named contacts and keywords, cross-channel signals, industry/size segments, engagement heatmap, and action plan. Triggers on: "ABM report," "account engagement report," "ABM dashboard," "account-based report," "account intelligence," "accounts by stage," "hottest accounts," "most engaged accounts," "account funnel," "pipeline dashboard," or when the user has a rate accounts CSV plus pipeline data and wants an engagement dashboard. Also trigger on "build the ABM report for [client]," "show me account engagement," "which accounts are engaging," or "turn this into an ABM report." Fire even for "build the account thing" or "make the engagement dashboard" when account-level ad data is present. NOT the LinkedIn-only Company Hub report.
---

# ABM Account Engagement Dashboard

Transforms account-level ad data from LinkedIn (rate accounts CSV) and Google Ads pipeline data into an interactive, client-facing HTML dashboard. The report answers: Which accounts are progressing through the funnel? Where are the multi-channel buying signals? Which segments are engaging?

---

## What This Skill Produces

A single self-contained `.html` file with DemandSense branding that includes:

1. **Account Funnel** with stat cards and charts showing accounts at each stage: Reached, Engaged (Clicked), Lead, MQL, Opportunity
2. **Active Pipeline** with visual cards for each pipeline account showing stage, source, named contacts, search keywords, and multi-channel badges
3. **Hot Account Leaderboard** with composite engagement scores and tabbed views (All / Pipeline Only / Ad Engaged Only)
4. **Segment Analysis** with industry and company size engagement breakdowns, impressions vs. clicks comparison charts
5. **Engagement Heatmap** showing Industry x Company Size matrix as a bubble chart
6. **Action Plan** with 6 tier-specific action cards mapping engagement data to sales/marketing next steps

---

## Step 0: Gather Inputs

The dashboard requires at minimum one data source. The more sources provided, the richer the output.

### Required (at least one)
- **Rate Accounts CSV**: DemandSense or LinkedIn export with columns: Company Name, Website, Industry, Company Size, Headquarters, Clicks, Impressions, Cost, CPC, Engagement Level, Conversions, Leads, Influenced Revenue
- **Company Hub CSV**: Standard LinkedIn Company Hub export (see company-hub-report skill for column spec)

### Strongly Recommended
- **Pipeline data**: Real leads, MQLs, and Opportunities with company names, contact names, source (LinkedIn / Google), funnel stage, and search keywords. Can come from:
  - A PDF or screenshot showing pipeline accounts
  - Pasted text in the conversation
  - A CSV or spreadsheet
  - CRM data from HubSpot or other sources

### Optional Enrichment
- **Google Ads data**: Search term reports, keyword performance, or account-level conversion data
- **CRM data**: HubSpot deals, Salesforce opportunities, or pipeline exports
- **DemandSense screenshots**: Audience Tuning tabs, revenue attribution views

### Determining Client Context

Before generating the report, establish who the client is:

**If context exists** (from prior conversation, project files, memory, or recon):
- Use it to define ICP-aligned industries, target company sizes, and product keywords
- Skip to Step 1

**If no context exists:**
- Ask: "Which client is this for? A URL or company name helps me tailor the ICP analysis."
- If the user provides a URL, run the `company-recon` skill first
- If the user declines context, generate the report without ICP-specific framing

---

## Step 1: Parse and Validate Data

### Rate Accounts CSV
Read the CSV file. Expected columns:

| Column | Type | Notes |
|--------|------|-------|
| Company Name | String | Required |
| Website | String/URL | Optional |
| Industry | String | LinkedIn-provided industry |
| Company Size | String | Employee range (e.g., "1001-5000", "10001+") |
| Headquarters | String | City, State, Country |
| Clicks | Integer | |
| Impressions | Integer | |
| Cost | Float | Spend in dollars |
| CPC | Float | Cost per click |
| Engagement Level | Enum | May be uniform (all "Low") in rate accounts exports |
| Conversions | Integer | |
| Leads | Integer | |
| Influenced Revenue | Integer | |

**Validation rules:**
- File must have `Company Name` column at minimum
- Empty numeric cells = 0
- Handle BOM encoding (`utf-8-sig`)
- Strip whitespace and currency symbols from numeric values
- Industry and Company Size fields marked "N/A" should be treated as "Unknown"
- Title-case industry names for consistency

### Pipeline Data
Parse pipeline accounts from whatever format is provided (PDF, text, CSV). For each account, extract:
- Company name
- Contact name (if available)
- Source channel (LinkedIn, Google, or both)
- Funnel stage (Lead, MQL, Opportunity)
- Search keyword (if Google-sourced)
- Campaign name (if available)

---

## Step 2: Cross-Reference and Score

### 2a. Match Pipeline to LinkedIn Data
For each pipeline company, attempt to match against the rate accounts data:
- Exact match on company name (case-insensitive)
- Partial match (pipeline name contained in rate accounts name or vice versa)
- When matched, enrich the pipeline entry with LinkedIn impressions, clicks, industry, size, and HQ

### 2b. Identify Multi-Channel Accounts
Companies appearing in BOTH LinkedIn pipeline and Google pipeline are the strongest signals. Flag these with a "Multi-Channel" badge. These get prominent placement in the dashboard.

### 2c. Build the Account Funnel
Count unique accounts at each stage:
- **Reached**: Total companies in the rate accounts CSV
- **Engaged (Clicked)**: Companies with 1+ clicks in LinkedIn data
- **Lead**: Unique companies at Lead stage in pipeline
- **MQL**: Unique companies at MQL stage
- **Opportunity**: Unique companies at Opportunity stage

For companies appearing at multiple stages, use the highest stage.

### 2d. Composite Engagement Score
Score every account using this formula:
```
Score = (clicks x 10) + (impressions / 100) + stage_bonus
```

Stage bonuses:
- Lead: +25
- MQL: +50
- Opportunity: +100

Sort all accounts by score descending. This becomes the leaderboard.

### 2e. Industry Analysis
For each industry in the rate accounts data:
- Count of companies
- Total impressions, clicks, cost
- CTR (clicks / impressions x 100)
- Number of pipeline accounts in that industry

Sort by clicks descending for the "who is engaging" view.

### 2f. Company Size Analysis
For each employee-range bucket:
- Count, impressions, clicks, cost, CTR

Use this order: 1-10, 11-50, 51-200, 201-500, 501-1000, 1001-5000, 5001-10000, 10001+, Unknown

### 2g. ICP Alignment (if client context available)
Based on the client's ICP, classify industries as ICP-aligned or non-ICP:
- Calculate impressions, clicks, and CTR for each group
- Compute the CTR multiplier (ICP CTR / non-ICP CTR)
- Calculate what percentage of impressions go to non-ICP industries

### 2h. Engagement Heatmap Data
For accounts with clicks > 0, aggregate clicks by (Industry, Company Size) pairs. This becomes the bubble chart data.

---

## Step 3: Generate the HTML Dashboard

Read the full HTML template from `references/template-guide.md`. That file contains the complete design system, CSS, component patterns, and Chart.js configuration for every section.

Build the report as a single self-contained HTML file. Key requirements:

- **All data embedded as JavaScript objects** in a `<script>` block
- **Chart.js loaded from CDN:** `https://cdnjs.cloudflare.com/ajax/libs/Chart.js/4.4.1/chart.umd.min.js`
- **Fonts from Google Fonts:** Plus Jakarta Sans (400-800) and JetBrains Mono (400-500)
- **Sticky navigation** with scroll-aware active state
- **Tabbed interfaces** for the leaderboard section
- **DemandSense branding** in footer

### Dashboard Sections (in order)

1. **Header**: Report title "ABM Account Intelligence", subtitle, meta row (Client, Channels, Accounts, Pipeline Accounts, Date)
2. **Sticky Nav**: Links to each section
3. **Section 01: Account Funnel**: 6 stat cards (Reached, Engaged, Leads, MQLs, Opportunities, Multi-Channel) + 2 charts (funnel bar with log scale, pipeline source doughnut)
4. **Section 02: Active Pipeline**: Multi-channel callout at top, then pipeline cards grouped by stage (Opportunities first, then MQLs, then Leads). Each card shows company, contact, source, keyword, campaign
5. **Section 03: Hot Account Leaderboard**: Tabbed tables (All Accounts / Pipeline Only / Ad Engaged Only) with score, stage badge, source badge, industry, size, clicks, impressions
6. **Section 04: Segment Analysis**: Two chart pairs (Clicks by Industry + Clicks by Size, Impressions vs Clicks by Industry + CTR by Size), plus insight callout
7. **Section 05: Engagement Heatmap**: Industry x Size bubble chart + targeting gaps callout
8. **Section 06: Action Plan**: 6 action cards (Opportunities, MQLs, Leads, Ad Engaged, Targeting Optimization, DemandSense Recommendations)

### Action Plan Content

Each card maps a funnel stage to specific actions. Customize based on the actual data:

- **Opportunities**: Reference the specific companies, contacts, and keywords. Recommend retargeting, direct outreach, and referencing their search intent.
- **MQLs**: Reference their keywords. Recommend nurture campaigns and SDR outreach citing keyword intent.
- **Leads**: Reference ICP-aligned accounts by name. Recommend CRM cross-reference, retargeting, and WebID.
- **Ad Engaged**: Recommend building ABM retargeting lists and monitoring for multi-touch signals.
- **Targeting Optimization**: Use the segment data to recommend specific industry exclusions, size filters, and job function targeting.
- **DemandSense Recommendations**: Always reference these features by name:
  - **Audience Tuning** for suppressing non-ICP segments
  - **WebID** for identifying humans behind company signals
  - **Revenue Attribution** for connecting pipeline to ad touchpoints
  - **Frequency Cap** for preventing impression hoarding
  - **Budget Control** for redirecting spend toward engaged accounts

---

## Step 4: Save and Present

Save to `/mnt/user-data/outputs/[ClientName]_ABM_Account_Engagement_Dashboard.html`

Present with a brief 3-4 sentence summary highlighting:
1. The funnel progression (X reached, Y pipeline, Z opportunities)
2. Multi-channel signals (if any)
3. The most interesting segment finding
4. One specific account-level insight

Do NOT reproduce the full dashboard content in chat.

---

## Adapting to Different Datasets

### No pipeline data
If only the rate accounts CSV is available, skip the Pipeline section and Multi-Channel analysis. The funnel stops at "Engaged." The leaderboard scores based on clicks and impressions only (no stage bonuses). Recommend the user provide pipeline data to unlock the full dashboard.

### No rate accounts CSV (pipeline only)
Build a simpler pipeline-focused dashboard with just the funnel, pipeline cards, and action plan. Skip segment analysis and heatmap since there is no firmographic data.

### Uniform engagement levels
Rate accounts exports often label all companies as "Low" engagement. When this happens, ignore the Engagement Level column and segment by actual behavior (clicks > 0, impression volume, etc.). Call this out in the report subtitle.

### Multiple channels
If data from more than two channels is provided (e.g., LinkedIn + Google + Meta), extend the source badges and pipeline source chart accordingly. The multi-channel detection logic should check all channel combinations.

### Revenue data present
If Influenced Revenue > 0 for any accounts, add a Revenue column to the leaderboard and create a "Revenue Influenced" stat card in the funnel section.

### Large datasets (10,000+ companies)
Limit the leaderboard to top 50 accounts. Limit waste/impression sink tables to top 30. Keep charts performant by capping data points at 15 per chart.

---

## Writing Rules

- **No em dashes.** Use commas, periods, or colons.
- **No emojis in the report.**
- **Direct, practitioner voice.** Write like you are briefing a VP of Marketing or a CEO.
- **Numbers are the story.** Lead with data, follow with interpretation.
- **Name names.** Pipeline cards should use real company names, contact names, and keywords. The whole point is specificity.
- **Multi-channel is the headline.** If accounts appear across both channels, that is always the lead story in the callout.
- **DemandSense references should feel natural.** They appear in the Action Plan, not in every section.
