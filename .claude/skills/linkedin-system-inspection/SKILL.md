---
name: linkedin-system-inspection
description: "Run Impactable's 35-Point LinkedIn Ads System Inspection on any account. Adapts to whatever data is provided. CSV exports get ~19 points. Add Campaign Manager screenshots for ~27. Add CRM data for ~31. Add creative review for all 35. Trigger on: 'system inspection,' 'full audit,' '35-point,' 'efficiency scan,' 'wasted spend,' 'run the scan,' 'check this account,' 'what should we change,' 'run the checks,' 'monthly scan,' 'account health,' or when a user uploads LinkedIn Campaign Manager exports, screenshots, CRM data, or ad creative and wants to know what to fix. One skill. Scales with the data."
---

# LinkedIn Ads 35-Point System Inspection

## Philosophy

Impactable's complete diagnostic framework. Assesses a LinkedIn Ads account through 6 diagnostic layers, each building on the last. Structural issues first, tactical opportunities second.

Adapts to whatever data is available. Single CSV = ~19 checks. Everything = all 35. Every run produces a health score, prioritized findings, and specific actions.

**The 6 Diagnostic Layers:**
1. Signal & Data Integrity (7 points) - What LinkedIn optimizes toward
2. Account Architecture & Learning Design (6 points) - How the system compounds knowledge
3. Audience & Buying Committee Coverage (7 points) - Who you're reaching
4. Creative & Message-to-Market Fit (6 points) - Whether ads earn attention
5. Delivery, Bidding & Spend Control (5 points) - How efficiently budget converts
6. Full-Funnel & Revenue Alignment (4 points) - Whether LinkedIn drives pipeline

Fix Layer 1 before optimizing Layer 5. Each layer depends on the ones above.

## Data Tiers

**Tier 1: CSV Exports (~19 of 35)**
Campaign Performance, LAN Performance, Demographics, Conversion Performance reports.

**Tier 2: + Campaign Manager Settings (~27 of 35)**
Insight Tag status, conversion event config, targeting definitions, exclusion lists, change history.

**Tier 3: + CRM Data (~31 of 35)**
HubSpot deals, pipeline stages, revenue attribution, SQL/MQL counts.

**Tier 4: + Creative Review (all 35)**
Ad creative screenshots, landing page URLs, UTM parameters.

## Parsing LinkedIn Exports

UTF-16 encoded, tab-separated. Skip metadata rows:
```python
with open(path, 'r', encoding='utf-16') as f:
    lines = f.readlines()
idx = next(i for i, l in enumerate(lines) if 'Start Date' in l or 'Company Name' in l)
df = pd.read_csv(StringIO(''.join(lines[idx:])), sep='\t')
```

## Campaign Classification

- Funnel: TOF/cold/awareness = top. MOF/retarget/RT/30D/90D/180D = mid. BOF/conversion/pipeline = bottom.
- Right-rail: text/spotlight/follower. NEVER flag for low CTR (it's the methodology).
- TL: "TL"/"thought leader" in name. 3x CTR, 40% lower CPL vs standard.

---

## THE 35 CHECKPOINTS

### SECTION I: Signal & Data Integrity (1-7)

**1. Insight Tag firing** | Tier 2
Check: Is Insight Tag installed and firing on key pages?
Without data: Flag "Not assessed - confirm Insight Tag status"
KB: Service Overview #4

**2. Event prioritization** | Tier 1 (partial) / Tier 2 (full)
Check: Is each campaign optimizing toward ONE primary conversion aligned with funnel stage?
From CSV: See which events exist, their volume. Flag if too many events active.
KB: Service Overview #3 - "Ensure algorithm learns from high-value actions, not just clicks."

**3. Conversion event alignment** | Tier 1
Check: Do events measure real pipeline actions (demos, calls, pricing views) not vanity?
From CSV: FULLY ASSESSABLE. Examine conversion names and volumes.
KB: 35-Point Inspection I.3

**4. Volume sufficiency** | Tier 1
Check: 15-20+ conversions/month/campaign for stable optimization?
From CSV: FULLY ASSESSABLE. Monthly conversion volume per campaign.
KB: 35-Point Inspection I.4

**5. Attribution window config** | Tier 2
Check: Windows match sales cycle (B2B = 90-180 days)?
Without data: Flag "Not assessed"

**6. Offline/CRM signal integration** | Tier 1 (partial) / Tier 3 (full)
Check: Is CAPI active? Are offline conversions imported?
From CSV: Check for CRM conversion types. From CRM: Full assessment.
KB: 9Fin Audit - "Add HubSpot integration via LinkedIn CAPI"

**7. Signal dilution** | Tier 1
Check: Are low-intent events diluting the signal (10:1 vanity to high-intent ratio)?
From CSV: FULLY ASSESSABLE. Compare event types and volumes.
KB: 35-Point Inspection I.7

### SECTION II: Architecture & Learning (8-13)

**8. Objective alignment** | Tier 1
Check: TOF=BA/Engagement. MOF=Engagement/WV. BOF=LeadGen/Conversions.
From CSV: FULLY ASSESSABLE.
KB: Best Practices PDF. Service Overview #3.

**9. Funnel separation** | Tier 1
Check: Distinct TOF/MOF/BOF tiers? 3+ stages = Pass. 1 stage = Fail.
From CSV: FULLY ASSESSABLE from naming.
KB: 35-Point Inspection II.2. 9Fin Audit Section II.

**10. Budget isolation** | Tier 1
Check: TOF 40-60%, MOF 20-40%, BOF 10-30%. Each tier with own budget.
From CSV: FULLY ASSESSABLE.
KB: Best Practices PDF.

**11. Naming conventions** | Tier 1
Check: Names include funnel stage, objective, format, audience, size, date?
From CSV: FULLY ASSESSABLE.
KB: Programmatic Assessment #15.

**12. Internal auction conflicts** | Tier 1 (partial) / Tier 2 (full)
Check: No two active campaigns bidding on same audience segment.
From CSV: Infer from naming. Full: audience definitions.
KB: Service Overview #1 - "Ensure no two active campaigns bid against same ICP segment."

**13. Learning phase stability** | Tier 2
Check: Are frequent changes resetting learning?
Without data: Flag "Not assessed - check change history"
KB: Programmatic Assessment #13. "Stopping and starting campaigns hurts optimization." (BluWave transcript)

### SECTION III: Audience & Coverage (14-20)

**14. ICP clarity** | Tier 1 (partial) / Tier 2 (full)
Check: Targeting is specific. Audience Expansion is OFF.
From CSV: Infer from naming. Full: targeting settings.
KB: Best Practices PDF - "Always disable Audience Expansion."

**15. Seniority and role coverage** | Tier 1
Check: Right seniority levels being reached? Low-intent roles consuming impressions?
From CSV: FULLY ASSESSABLE from Demographics Report.
KB: 35-Point Inspection III.2.

**16. Company size and industry precision** | Tier 1
Check: Impressions concentrated in target sizes/industries?
From CSV: FULLY ASSESSABLE from Demographics Report.
KB: 35-Point Inspection III.3.

**17. ABM list saturation feasibility** | Tier 1 (partial)
Check: List size supports budget without oversaturation?
From CSV: Audience sizes from naming + frequency data.
KB: ABM Budget Tips - "Excessive budget to smaller lists leads to oversaturation."

**18. Warm audience construction** | Tier 1 (partial)
Check: Site visitors, video viewers, engagers, CRM lists as retarget audiences?
From CSV: Check if retarget campaigns exist, what windows (30D/90D/180D).
KB: 35-Point Inspection III.5. 9Fin Audit Section III.

**19. Lookalike usage** | Tier 2
Check: No LinkedIn lookalike expansion (banned in methodology).
KB: Service Overview #22. Impactable prohibits LinkedIn lookalike audience expansion.

**20. Audience overlap risks** | Tier 1 (partial) / Tier 2 (full)
Check: Cold and warm audiences not seeing same messaging. Higher-intent tiers protected.
From CSV: Infer from naming.
KB: Service Overview #5. Programmatic Assessment #18.

### SECTION IV: Creative & Message Fit (21-26)

**21. Message-market alignment** | Tier 4
Check: TOF=education/pain. MOF=proof/cases. BOF=urgency/CTA.
Without creative: Flag "Not assessed"
KB: Programmatic Assessment #21.

**22. Format mix** | Tier 1 (partial)
Check: Multiple formats present? TL should exist. Single-format = risk.
From CSV: Infer from naming (TL Image, TL Video, Text, Spotlight, etc.)
KB: Programmatic Assessment #25. TL = 3x CTR.

**23. Proof vs claims** | Tier 4
Check: Leading with proof (data, screenshots, results) not generic claims?
Without creative: Flag "Not assessed"
KB: 35-Point Inspection IV.3. Programmatic Assessment #21.

**24. Differentiation clarity** | Tier 4
Check: Clear differentiation from category noise?
Without creative: Flag "Not assessed"

**25. CTA by audience temperature** | Tier 4
Check: Cold=no conversion CTAs. Warm=content. Hot=demo/meeting.
Without creative: Flag "Not assessed"
KB: 35-Point Inspection IV.5.

**26. Creative fatigue** | Tier 1
Check: Ads past format lifespan with declining CTR? Single Image 4-5wk, TL 12wk.
From CSV: FULLY ASSESSABLE with monthly CTR trends.
KB: CTR Benchmarks. Funnel Benchmarks (lifespans). Service Overview #26.

### SECTION V: Delivery & Spend Control (27-31)

**27. Bid strategy alignment** | Tier 1
Check: Cold=MaxDelivery/CPM. Warm=Engagement/CPC. Hot=Manual CPC with cap.
From CSV: FULLY ASSESSABLE. Map Cost Type to funnel stage.
KB: 9Fin Audit Section V. 35-Point Inspection V.1.

**28. CPM inflation** | Tier 1
Check: CPM varies 3x+ across similar audiences = something is inflating.
From CSV: FULLY ASSESSABLE. Calculate CPM per campaign.

**29. Frequency control** | Tier 1
Check: Cold 3-6. MOF in-feed 8-12. MOF right-rail 15-30. Match creative count.
From CSV: FULLY ASSESSABLE.
KB: Frequency article. $89K Lessons. Spotlight article.

**30. Budget distribution** | Tier 1
Check: TOF 40-60%, MOF 20-40%, BOF 10-30%.
From CSV: FULLY ASSESSABLE.
KB: Best Practices PDF.

**31. Spend efficiency vs learning** | Tier 1 (partial)
Check: Stable campaigns learn better. Erratic spend = learning resets.
From CSV: Check for patterns of short-run campaigns.
KB: "Stopping and starting campaigns hurts optimization." (BluWave transcript)

### SECTION VI: Revenue Alignment (32-35)

**32. Pipeline influence** | Tier 1 (partial) / Tier 3 (full)
Check: Can you trace ad exposure to pipeline? Multi-touch tracked?
From CSV: If conversion report shows multi-touch data.
KB: 35-Point Inspection VI.1.

**33. Cost per SQL / opportunity** | Tier 3
Check: Cost per SQL, per opportunity, per closed-won.
Without CRM: Flag "Not assessed"

**34. Funnel velocity** | Tier 3
Check: Time through each stage. Where deals stall.
Without CRM: Flag "Not assessed"

**35. Scaling readiness** | Always assessed
Check: Is the account ready to scale? Requires clean signal, compound architecture, ICP coverage, message fit, delivery efficiency, revenue proof. If any foundation is broken, scaling amplifies waste.
KB: 9Fin Audit - "Fix Sections I-III first. The foundation determines everything."

---

## Additional Operational Checks (from Service Overview)

**A. Zombie Campaign Detection** (Section II)
Active campaigns with CTR <0.2% + spend >$200 (in-feed only), $0 conversions + spend >$500, CPC >5x average.
KB: Service Overview #1.

**B. Audience Network Control** (Section V)
AN OFF by default. Flag >20%.
KB: 9Fin Audit. 4 Mistakes article.

**C. Right-Rail Coverage** (Section II + V)
Text/spotlight/follower for cheap MOF frequency. Missing = opportunity.
KB: Frequency article. Text Ads article.

**D. Demographic Refinement** (Section III)
Analyze demographics. Exclude underperformers. Scale top performers.
KB: Service Overview #19.

---

## Health Score

Pass=3, Warn=1, Fail=0.
Score = (points / max possible from assessed checks) * 100.
Display: "Health Score: X/100 (Y of 35 assessed)"

## Output Structure

HEADER: Branding, account, date range, health score, breakdown.
CRITICAL: All FAILs sorted by impact. Question, evidence, action, KB reference.
WARNINGS: All WARNs. Same format.
PASSED: Compact list with brief confirmation.
NOT ASSESSED: Grouped by data tier. What data enables each.
ECOSYSTEM: Layer strength map. Fix foundations first. Priority actions. What full assessment adds.
FOOTER: "X of 35 points | Impactable's System Inspection" + CTA.

## Design

Dark theme. DemandSense brand colors. JetBrains Mono + Outfit. Health score with radial glow. Layer tags (purple badges) on each checkpoint. Tables for evidence. Mobile-responsive.

## Voice

Questions not statements. Direct verdicts. Specific numbers. Verbs on actions. Acknowledge what works. Never flag right-rail for CTR. KB refs in italic.

## This Replaces

- wasted-spend-finder (old, not KB-grounded)
- linkedin-efficiency-scan (subset of this)

Does NOT replace: linkedin-ads-audit (qualitative .docx), linkedin-ads (Q&A), company-recon, competitive-white-space.

## Usage

Monthly health check. DemandSense diagnostic. Pre-audit discovery. Event lead magnet. Onboarding baseline.

Bar: 5 minutes to read. Know your health, your priorities, and what deeper data would reveal.
