---
name: account-hierarchy
description: >
  Build a LinkedIn Ad Account Hierarchy document for any Impactable client. This skill produces a branded,
  client-ready breakdown of a LinkedIn Campaign Manager account organized by funnel tier (TOF/MOF/BOF),
  showing campaign structure, ad set details, objectives, audience segments, content assets, KPIs, and
  tracking recommendations. Use this skill whenever JD or the team says "account hierarchy", "ad hierarchy",
  "campaign hierarchy", "build a hierarchy for [client]", "campaign structure doc", "show the funnel breakdown",
  "map the account", "what's running in [client]'s account", or when someone uploads a Campaign Manager
  performance export and wants it turned into a structured client deliverable. Also trigger when a client
  asks to see "what ads are running", "the funnel structure", or "how the account is set up." This is a
  two-stage workflow: (1) intake — gather client context and campaign data; (2) build — produce the branded
  document referencing LinkedIn Ads expertise and Impactable brand standards.
---

# LinkedIn Ad Account Hierarchy Builder

## What This Skill Does

This skill turns a raw LinkedIn Campaign Manager export into a polished, branded account hierarchy document that a client can immediately understand. It maps the full campaign structure by funnel tier, explains what each layer does and why, shows current performance, flags issues, and recommends tracking improvements.

The output is designed to answer the client question: "What's running in my account, how is it structured, and how does it all connect?"

## Why This Matters

Account hierarchies are one of the most common client requests at Impactable. Clients — especially marketing leaders who inherited the account or new stakeholders joining mid-engagement — need to see the big picture before they can evaluate performance or approve strategy changes. A well-built hierarchy document also serves as the foundation for EBRs, Impact Reports, and strategy refreshes.

## Two-Stage Workflow

### Stage 1: Intake

Before building anything, gather the required inputs. Ask the client-facing team member (usually JD or the account coordinator) for:

**Required:**
1. **Client name** — Who is this for?
2. **Campaign performance CSV** — Export from LinkedIn Campaign Manager (Ad Set Performance Report). This is the raw data source. It may be UTF-16 encoded and tab-delimited despite the .csv extension — handle encoding detection gracefully.
3. **Who will receive this document?** — Name and role of the client contact. This affects tone and level of detail.

**Gather via search (if available) or ask:**
4. **Business context** — What does the client sell? Who is their ICP? What are the current strategic priorities? Search Gmail, Slack, and ClickUp for recent threads, weekly recaps, and the client's strategy doc if one exists. If search tools aren't available, ask the team member directly.
5. **Known issues or context** — Any ongoing concerns, recent changes, things the client has flagged? Check recent email threads and Slack channels (e.g., `impactable-[client]` channels).
6. **Account ID** — Usually visible in the CSV data, but confirm if the client has multiple accounts.

**Optional (enhances the output):**
7. **Specific questions from the client** — If the client asked for something specific (e.g., "I want to see the BOF campaign link" or "show me what's running in EMEA"), note it so the document addresses it directly.
8. **Reporting period** — Defaults to the date range in the CSV, but the team member may want to specify.

Do NOT proceed to Stage 2 until you have at minimum items 1-3. If business context isn't available via search, build the hierarchy from the data and note where additional context would strengthen the narrative.

### Stage 2: Build

#### Step 1: Parse the Campaign Data

Read the campaign performance CSV. LinkedIn Campaign Manager exports have known quirks:

- **Encoding:** Often UTF-16 little-endian (starts with BOM `\xff\xfe`). Try UTF-16 first, fall back to UTF-8.
- **Delimiter:** Tab-delimited despite the .csv extension. Detect by checking if the header row splits correctly on tabs vs commas.
- **Header rows:** The first several rows may contain report metadata (report name, date range, filters). The actual column headers typically start at the row containing "Account Name" or "Start Date (in UTC)". Skip everything above.
- **Variable column counts:** Rows may have different numbers of columns depending on ad format. Video ad sets have video-specific columns (Video Views, eCPV, completion rates). Document ads have download columns. Lead Gen ads have lead-specific columns. Use positional indexing based on the header row, and handle missing columns gracefully.

Key columns to extract:
- Campaign Name, Campaign ID
- Ad Set Name, Ad Set ID, Ad Set Status, Ad Set Objective
- Total Spent, Impressions, Clicks, Clicks to Landing Page
- Leads, Cost per Lead, Lead Form Completion Rate
- Video Views, Video View Rate, eCPV
- Conversions, Post-Click Conversions, View-Through Conversions

#### Step 2: Map the Hierarchy

Group the parsed data into a hierarchy:

```
Account
└── Campaign (= funnel tier, usually TOF / MOF / BOF)
    └── Objective (Website Visits, Video Views, Lead Gen Forms, Engagement)
        └── Ad Set (individual targeting + creative combination)
```

Impactable's naming convention encodes structure into campaign and ad set names:
- Campaign names: `IMP [TIER] $[BUDGET]` (e.g., "IMP TOF $22k")
- Ad set names: `[TIER] | [OBJECTIVE] | [FORMAT] | [GEO] | [TARGETING] | [AUDIENCE SIZE] | [DATE]`

Parse these naming patterns to extract tier, objective, format, geography, targeting segments, and audience sizes. If the naming doesn't follow this convention, group by Campaign Name and Ad Set Objective instead.

#### Step 3: Reference the LinkedIn Ads Skill

**Before writing any explanatory content, read the LinkedIn Ads skill** at the path where it's installed (check the available skills list). This is critical for technical accuracy. The LinkedIn Ads skill contains precise information about:

- How each objective type works and what gets charged (chargeable clicks differ by objective)
- What "clicks" actually means under Lead Generation (form opens) vs Website Visits (landing page clicks)
- How Engagement campaigns are billed (per impression or engagement, not per LP click)
- How Video Views are counted (2+ seconds at 50%+ screen visibility)
- Text Ad behavior (high impressions, low CTR is expected — right-rail format)
- Lead Gen Form mechanics (native forms, no redirect, pre-filled data)

Use this knowledge to:
- Correctly label metrics in tables (e.g., "Clicks (Form Opens)" for LGF ad sets)
- Write accurate KPI descriptions
- Flag anomalies with proper technical explanation (e.g., "75 form opens, 0 submissions" is a form completion issue, not a targeting issue)
- Explain Thought Leadership ads under Engagement correctly

Do not guess at LinkedIn mechanics. If the LinkedIn Ads skill is unavailable, flag which sections may need technical review.

#### Step 4: Build the Document

**Read the Impactable DOCX skill or PDF skill** (depending on requested format) for brand standards — colors, fonts, logo placement, footer badge.

Structure the document as follows:

**Page 1: Cover + Executive Summary**
- Client name (large, branded)
- "LinkedIn Advertising Account Hierarchy" subtitle
- Prepared by / date / reporting period
- Funnel overview visual (3-column TOF → MOF → BOF with budget, ad set count, spend, impressions)
- Executive summary: 2-3 paragraphs explaining the account structure and what each tier does
- Campaign overview table (Campaign Name, Ad Sets, Budget, Spent MTD, Impressions, Campaign ID)

**Per-Tier Sections (one for each campaign/funnel tier):**
- Tier header with campaign ID, budget, and ad set count
- Goal statement: What this tier is designed to achieve in the funnel
- KPI summary block: 4 key metrics for the tier (spend, primary action metric, secondary metric, leads/conversions)
- Per-objective breakdown:
  - Objective header with badge (WV/VV/LGF/ENG), ad set count, and aggregate metrics
  - Ad set detail table: Ad Set name, Spent, Impressions, primary metric (LP Clicks / Views / Leads), efficiency metric (CPC / eCPV / CPL)
  - Info callouts where needed (e.g., Text Ads note, Thought Leadership billing explanation)
- Content assets section: What creative assets are being promoted in this tier
- Warning callouts for issues (e.g., 0% form completion rate, spend with no conversions)

**Funnel Summary Page:**
- Summary table: All tiers side-by-side with Budget, Spent, Impressions, LP Clicks, Leads, Conversions
- Totals row

**Tracking & Attribution Page:**
- Current tracking state (what the Insight Tag is capturing)
- Revenue Attribution Report (RAR) — explain what it enables, whether Salesforce/CRM connection exists
- Numbered next steps for tracking improvements (Salesforce connection, RAR setup, conversion event audit, form review if applicable)

#### Step 5: Generate the Output

Produce **both** formats by default:

1. **HTML (interactive):** Clickable funnel diagram at the top where the client can switch between TOF/MOF/BOF. Each objective section expands to show ad set detail tables. Color-coded by tier (blue for TOF, green for MOF, red/orange for BOF). Self-contained single file — all CSS and JS inline, no external dependencies except Google Fonts. Use the reference template in `references/html-template-patterns.md` for the structure.

2. **PDF (static):** Branded with Impactable colors (Navy #0D2D5E, Blue #1B9BD1), logo header on every page, LinkedIn Marketing Partner badge in footer, page numbers. Use reportlab. All sections expanded — the PDF is the "print-ready" version of the same content. Use the reference patterns in `references/pdf-template-patterns.md`.

If the team member also wants a **DOCX** version, generate it using the Impactable DOCX skill and docx-js. But don't produce it by default — only when asked.

Save all outputs to the outputs directory and provide links.

#### Step 6: Flag What You Don't Know

End the document (or your message to the team member) by flagging:
- Any Campaign Manager links you couldn't generate (you can construct the URL pattern `https://www.linkedin.com/campaignmanager/accounts/[ACCOUNT_ID]/campaigns/[CAMPAIGN_ID]` but can't verify they work)
- Whether CRM/Salesforce connection status is unknown
- Any ad sets with unusual metrics that may need team review
- Whether the client has specific questions that weren't addressed

## Important Notes

- **Always parse the actual CSV data.** Do not hallucinate campaign names, ad set names, or metrics. Every number in the document must trace back to the export.
- **Ad set names are the source of truth for targeting.** The naming convention encodes geography, seniority, targeting method, audience size, and launch date. Parse these carefully.
- **Budget in campaign names is monthly.** "IMP TOF $22k" means $22,000/month. The CSV shows spend for the reporting period, not the full monthly budget.
- **Handle multiple accounts.** Some clients have more than one LinkedIn ad account. If the CSV contains data from multiple accounts, group by account first, then by campaign within each account.
- **Don't assume funnel structure.** Most Impactable clients use TOF/MOF/BOF, but some have different structures (e.g., separate brand campaigns, ABM-only accounts). Let the data tell you the structure.
