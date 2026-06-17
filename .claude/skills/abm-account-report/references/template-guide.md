# ABM Account Engagement Dashboard — HTML Template Guide

This reference contains the complete design system, CSS, HTML component patterns, and Chart.js configurations for generating the ABM Account Engagement Dashboard. Read this file before generating any dashboard HTML.

---

## Table of Contents

1. [HTML Skeleton](#html-skeleton)
2. [CSS Variables and Base Styles](#css-variables)
3. [Component CSS](#component-css)
4. [Header Component](#header)
5. [Sticky Nav Component](#nav)
6. [Stat Card Component](#stat-cards)
7. [Funnel Chart Components](#funnel-charts)
8. [Pipeline Card Component](#pipeline-cards)
9. [Table Component](#tables)
10. [Tab Component](#tabs)
11. [Badge System](#badges)
12. [Chart Components](#charts)
13. [Heatmap Component](#heatmap)
14. [Callout Component](#callouts)
15. [Action Card Component](#action-cards)
16. [Footer Component](#footer)
17. [JavaScript: Data Embedding](#data-embedding)
18. [JavaScript: Table Population](#table-population)
19. [JavaScript: Chart Configuration](#chart-config)
20. [JavaScript: Navigation and Tabs](#navigation)

---

## 1. HTML Skeleton <a id="html-skeleton"></a>

```html
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>ABM Account Intelligence — [CLIENT NAME]</title>
<script src="https://cdnjs.cloudflare.com/ajax/libs/Chart.js/4.4.1/chart.umd.min.js"></script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
<style>/* ALL CSS HERE */</style>
</head>
<body>
<div class="noise"></div>
<!-- HEADER -->
<!-- NAV -->
<!-- SECTIONS 01-06 -->
<!-- FOOTER -->
<script>/* ALL JS HERE */</script>
</body>
</html>
```

---

## 2. CSS Variables and Base Styles <a id="css-variables"></a>

```css
:root {
  --navy: #0A1628;
  --navy-mid: #111D35;
  --navy-light: #1A2B4A;
  --navy-surface: #162040;
  --blue: #3B82F6;
  --blue-bright: #60A5FA;
  --blue-glow: rgba(59, 130, 246, 0.15);
  --cyan: #06B6D4;
  --emerald: #10B981;
  --amber: #F59E0B;
  --rose: #F43F5E;
  --red: #EF4444;
  --purple: #8B5CF6;
  --slate: #94A3B8;
  --slate-dim: #64748B;
  --white: #F1F5F9;
  --white-bright: #FFFFFF;
  --border: rgba(59, 130, 246, 0.12);
  --border-bright: rgba(59, 130, 246, 0.25);
  --font: 'Plus Jakarta Sans', -apple-system, sans-serif;
  --mono: 'JetBrains Mono', monospace;
}
* { margin: 0; padding: 0; box-sizing: border-box }
html { scroll-behavior: smooth }
body {
  background: var(--navy);
  color: var(--white);
  font-family: var(--font);
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
}
.noise {
  position: fixed; inset: 0; z-index: 0; pointer-events: none; opacity: 0.03;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
}
.container { max-width: 1280px; margin: 0 auto; padding: 0 24px; position: relative; z-index: 1 }
```

---

## 3. Component CSS <a id="component-css"></a>

### Header
```css
.hdr { padding: 56px 0 40px; border-bottom: 1px solid var(--border) }
.hdr .ey { font-size: 11px; letter-spacing: 2.5px; text-transform: uppercase; color: var(--blue-bright); font-weight: 600; margin-bottom: 12px }
.hdr h1 { font-size: clamp(28px,4vw,44px); font-weight: 800; letter-spacing: -1.5px; line-height: 1.1; background: linear-gradient(135deg,var(--white-bright),var(--blue-bright)); -webkit-background-clip: text; -webkit-text-fill-color: transparent; margin-bottom: 8px }
.hdr .sub { color: var(--slate); font-size: 15px; max-width: 640px }
.hdr .meta { display: flex; gap: 24px; margin-top: 20px; flex-wrap: wrap }
.hdr .meta span { font-size: 12px; color: var(--slate-dim); font-family: var(--mono) }
.hdr .meta span strong { color: var(--slate); font-weight: 500 }
```

### Sticky Nav
```css
.snav { position: sticky; top: 0; z-index: 100; background: rgba(10,22,40,0.88); backdrop-filter: blur(16px); border-bottom: 1px solid var(--border) }
.snav .container { display: flex; gap: 0; overflow-x: auto; scrollbar-width: none }
.snav .container::-webkit-scrollbar { display: none }
.nl { padding: 14px 18px; font-size: 11px; font-weight: 600; letter-spacing: 0.5px; text-transform: uppercase; color: var(--slate-dim); text-decoration: none; white-space: nowrap; border-bottom: 2px solid transparent; transition: all 0.2s }
.nl:hover, .nl.active { color: var(--blue-bright); border-bottom-color: var(--blue) }
```

### Sections
```css
section { padding: 48px 0; border-bottom: 1px solid var(--border) }
section:last-child { border-bottom: none }
.sl { font-size: 11px; letter-spacing: 2.5px; text-transform: uppercase; color: var(--blue-bright); font-weight: 600; margin-bottom: 8px }
.st { font-size: clamp(22px,3vw,32px); font-weight: 700; letter-spacing: -0.8px; margin-bottom: 6px }
.sd { color: var(--slate); font-size: 14px; margin-bottom: 32px; max-width: 600px }
```

### Stat Cards
```css
.sg { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 16px; margin-bottom: 40px }
.sc { background: var(--navy-mid); border: 1px solid var(--border); border-radius: 12px; padding: 22px; transition: border-color 0.2s }
.sc:hover { border-color: var(--border-bright) }
.sc .lb { font-size: 10px; letter-spacing: 1.5px; text-transform: uppercase; color: var(--slate-dim); font-weight: 600; margin-bottom: 6px }
.sc .vl { font-size: clamp(24px,3vw,34px); font-weight: 800; letter-spacing: -1px; font-family: var(--mono) }
.sc .sb { font-size: 11px; color: var(--slate); margin-top: 4px }
/* Color modifiers */
.c-em .vl { color: var(--emerald) }
.c-cy .vl { color: var(--cyan) }
.c-bl .vl { color: var(--blue-bright) }
.c-am .vl { color: var(--amber) }
.c-rs .vl { color: var(--rose) }
.c-pu .vl { color: var(--purple) }
```

### Pipeline Cards
```css
.pipe-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 16px; margin-bottom: 32px }
.pipe-card { background: var(--navy-mid); border: 1px solid var(--border); border-radius: 12px; padding: 24px; position: relative; overflow: hidden; transition: border-color 0.3s }
.pipe-card:hover { border-color: var(--border-bright) }
.pipe-card .pipe-stage { position: absolute; top: 0; right: 0; padding: 8px 16px; border-radius: 0 12px 0 12px; font-size: 10px; font-weight: 700; letter-spacing: 1px; text-transform: uppercase }
.pipe-card h4 { font-size: 18px; font-weight: 700; margin-bottom: 4px }
.pipe-card .pipe-contact { font-size: 13px; color: var(--cyan); margin-bottom: 8px }
.pipe-card .pipe-meta { font-size: 12px; color: var(--slate); line-height: 1.6 }
.pipe-card .pipe-meta strong { color: var(--white) }
/* Stage variants */
.pipe-card.opp { border-color: rgba(16,185,129,0.3) }
.pipe-card.opp .pipe-stage { background: rgba(16,185,129,0.15); color: var(--emerald) }
.pipe-card.mql { border-color: rgba(139,92,246,0.3) }
.pipe-card.mql .pipe-stage { background: rgba(139,92,246,0.15); color: var(--purple) }
.pipe-card.lead { border-color: rgba(6,182,212,0.2) }
.pipe-card.lead .pipe-stage { background: rgba(6,182,212,0.15); color: var(--cyan) }
```

### Multi-Channel Tag
```css
.multi-tag {
  display: inline-block; padding: 2px 8px; border-radius: 4px;
  font-size: 9px; font-weight: 700; letter-spacing: 0.5px; text-transform: uppercase;
  background: linear-gradient(135deg, rgba(59,130,246,0.2), rgba(16,185,129,0.2));
  color: var(--cyan); border: 1px solid rgba(6,182,212,0.25); margin-left: 8px;
}
```

### Tables
```css
.tw { overflow-x: auto; border-radius: 12px; border: 1px solid var(--border); background: var(--navy-mid) }
table { width: 100%; border-collapse: collapse; font-size: 13px }
thead { background: var(--navy-surface) }
th { padding: 12px 16px; text-align: left; font-size: 10px; letter-spacing: 1.5px; text-transform: uppercase; color: var(--slate-dim); font-weight: 600; border-bottom: 1px solid var(--border); white-space: nowrap }
td { padding: 12px 16px; border-bottom: 1px solid var(--border); white-space: nowrap }
tr:last-child td { border-bottom: none }
tr:hover { background: rgba(59,130,246,0.04) }
.cn { font-weight: 600; color: var(--white-bright); max-width: 200px; overflow: hidden; text-overflow: ellipsis }
.mono { font-family: var(--mono); font-weight: 500 }
.scroll-hint { font-size: 11px; color: var(--slate-dim); margin-bottom: 8px; text-align: right }
```

### Tabs
```css
.tab-bar { display: flex; gap: 0; margin-bottom: 24px; border-bottom: 1px solid var(--border) }
.tab-btn { padding: 10px 20px; font-size: 12px; font-weight: 600; letter-spacing: 0.5px; text-transform: uppercase; color: var(--slate-dim); background: none; border: none; border-bottom: 2px solid transparent; cursor: pointer; font-family: var(--font); transition: all 0.2s }
.tab-btn:hover { color: var(--white) }
.tab-btn.active { color: var(--blue-bright); border-bottom-color: var(--blue) }
.tab-content { display: none }
.tab-content.active { display: block }
```

### Badges
```css
.badge { display: inline-block; padding: 3px 10px; border-radius: 100px; font-size: 10px; font-weight: 700; letter-spacing: 0.5px }
/* Stage badges */
.b-opp { background: rgba(16,185,129,0.15); color: var(--emerald) }
.b-mql { background: rgba(139,92,246,0.15); color: var(--purple) }
.b-lead { background: rgba(6,182,212,0.15); color: var(--cyan) }
.b-eng { background: rgba(59,130,246,0.15); color: var(--blue-bright) }
.b-reach { background: rgba(100,116,139,0.15); color: var(--slate) }
/* Source badges */
.b-li { background: rgba(59,130,246,0.12); color: var(--blue-bright) }
.b-g { background: rgba(16,185,129,0.12); color: var(--emerald) }
.b-multi { background: linear-gradient(135deg, rgba(59,130,246,0.15), rgba(16,185,129,0.15)); color: var(--cyan); border: 1px solid rgba(6,182,212,0.2) }
```

### Charts
```css
.cc { background: var(--navy-mid); border: 1px solid var(--border); border-radius: 12px; padding: 24px }
.cc h3 { font-size: 14px; font-weight: 700; margin-bottom: 16px }
.ch { position: relative; height: 280px }
```

### Callouts
```css
.callout { border-radius: 12px; padding: 24px; margin-bottom: 24px }
.callout h4 { font-size: 14px; font-weight: 700; margin-bottom: 6px }
.callout p { font-size: 13px; color: var(--slate); line-height: 1.5 }
.callout.good { background: linear-gradient(135deg, rgba(16,185,129,0.06), rgba(16,185,129,0.02)); border: 1px solid rgba(16,185,129,0.15) }
.callout.warn { background: linear-gradient(135deg, rgba(245,158,11,0.06), rgba(245,158,11,0.02)); border: 1px solid rgba(245,158,11,0.15) }
.callout.info { background: linear-gradient(135deg, rgba(59,130,246,0.06), rgba(59,130,246,0.02)); border: 1px solid rgba(59,130,246,0.15) }
.callout.danger { background: linear-gradient(135deg, rgba(244,63,94,0.06), rgba(244,63,94,0.02)); border: 1px solid rgba(244,63,94,0.15) }
```

### Action Cards
```css
.ag { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 16px }
.ac { background: var(--navy-mid); border: 1px solid var(--border); border-radius: 12px; padding: 24px; transition: border-color 0.2s }
.ac:hover { border-color: var(--border-bright) }
.ac .at { font-size: 10px; letter-spacing: 1.5px; text-transform: uppercase; font-weight: 700; margin-bottom: 8px }
.ac h4 { font-size: 15px; font-weight: 700; margin-bottom: 8px }
.ac p { font-size: 13px; color: var(--slate); line-height: 1.5 }
.ac ul { margin: 8px 0 0 16px; font-size: 13px; color: var(--slate) }
.ac li { margin-bottom: 4px }
```

### Footer
```css
.footer { padding: 40px 0; text-align: center; border-top: 1px solid var(--border) }
.footer .pw { font-size: 12px; color: var(--slate-dim); margin-bottom: 4px }
.footer .br { font-size: 14px; font-weight: 700; background: linear-gradient(135deg, var(--blue-bright), var(--cyan)); -webkit-background-clip: text; -webkit-text-fill-color: transparent }
.footer .tg { font-size: 11px; color: var(--slate-dim); margin-top: 4px }
```

### Layout Utilities
```css
.two { display: grid; grid-template-columns: 1fr 1fr; gap: 24px }
.three { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 16px }
@media (max-width: 768px) { .two { grid-template-columns: 1fr } }
@keyframes fadeUp { from { opacity: 0; transform: translateY(16px) } to { opacity: 1; transform: translateY(0) } }
.anim { animation: fadeUp 0.5s ease both }
.d1{animation-delay:.05s} .d2{animation-delay:.1s} .d3{animation-delay:.15s}
.d4{animation-delay:.2s} .d5{animation-delay:.25s} .d6{animation-delay:.3s}
```

---

## 4. Header Component <a id="header"></a>

```html
<header class="hdr"><div class="container">
  <div class="ey">Account-Based Engagement Dashboard</div>
  <h1>[Client Name] ABM Intelligence</h1>
  <p class="sub">[Description of what data sources are included and what the dashboard shows]</p>
  <div class="meta">
    <span>Client: <strong>[Client Name]</strong></span>
    <span>Channels: <strong>[e.g., LinkedIn + Google Ads]</strong></span>
    <span>Accounts: <strong>[total count]</strong></span>
    <span>Pipeline Accounts: <strong>[pipeline count]</strong></span>
    <span>Date: <strong>[Month Year]</strong></span>
  </div>
</div></header>
```

---

## 5. Sticky Nav Component <a id="nav"></a>

```html
<nav class="snav"><div class="container">
  <a href="#funnel" class="nl active">Funnel</a>
  <a href="#pipeline" class="nl">Pipeline</a>
  <a href="#leaderboard" class="nl">Hot Accounts</a>
  <a href="#segments" class="nl">Segments</a>
  <a href="#heatmap" class="nl">Heatmap</a>
  <a href="#actions" class="nl">Action Plan</a>
</div></nav>
```

Adjust nav items based on which sections are present. If no pipeline data, remove the Pipeline link.

---

## 6. Stat Card Component <a id="stat-cards"></a>

```html
<div class="sg">
  <div class="sc c-bl anim d1">
    <div class="lb">Accounts Reached</div>
    <div class="vl">[number]</div>
    <div class="sb">Served LinkedIn impressions</div>
  </div>
  <!-- Repeat for each stat -->
</div>
```

Standard stat cards for the funnel section:
| Card | Color Class | Label | Sub-text |
|------|------------|-------|----------|
| Reached | c-bl | Accounts Reached | Served LinkedIn impressions |
| Engaged | c-am | Ad Engaged | Clicked a LinkedIn ad |
| Leads | c-cy | Leads | Form fills / downloads |
| MQLs | c-pu | MQLs | Marketing qualified |
| Opportunities | c-em | Opportunities | Active sales conversations |
| Multi-Channel | (custom cyan border) | Multi-Channel | Engaged on both channels |

---

## 7. Pipeline Card Component <a id="pipeline-cards"></a>

```html
<div class="pipe-card opp">
  <div class="pipe-stage">Opportunity</div>
  <h4>[Company Name]<span class="multi-tag">Multi-Channel</span></h4>
  <div class="pipe-contact">[Contact Name]</div>
  <div class="pipe-meta">
    <strong>Source:</strong> [LinkedIn / Google / LinkedIn + Google]
    <div style="margin-top:6px">
      <span style="font-size:10px;letter-spacing:1px;text-transform:uppercase;color:var(--slate-dim)">Search Keyword:</span>
      <span class="mono" style="color:var(--amber)">[keyword]</span>
    </div>
    <div style="font-size:11px;color:var(--slate-dim);margin-top:4px">Campaign: [campaign name]</div>
  </div>
</div>
```

Stage class mapping:
- Opportunity: `opp`
- MQL: `mql`
- Lead: `lead`

Only include the multi-tag span when the company is a multi-channel account. Only include keyword div when a keyword exists. Only include contact div when a contact name is available.

---

## 8. Badge System <a id="badges"></a>

### Stage Badges (for leaderboard tables)
```javascript
function stageBadge(stage) {
  if (!stage) return '';
  const map = { 'Opportunity': 'b-opp', 'MQL': 'b-mql', 'Lead': 'b-lead' };
  return `<span class="badge ${map[stage] || 'b-reach'}">${stage}</span>`;
}
```

### Source Badges
```javascript
function srcBadge(source) {
  if (!source) return '';
  if (source.includes('+')) return `<span class="badge b-multi">${source}</span>`;
  return `<span class="badge ${source === 'LinkedIn' ? 'b-li' : 'b-g'}">${source}</span>`;
}
```

---

## 9. Chart Configuration <a id="chart-config"></a>

### Global Chart.js Defaults
```javascript
Chart.defaults.color = '#94A3B8';
Chart.defaults.borderColor = 'rgba(59,130,246,0.08)';
Chart.defaults.font.family = "'Plus Jakarta Sans', sans-serif";
```

### Account Funnel (Horizontal Bar, Log Scale)
- Canvas ID: `funnelChart`
- indexAxis: 'y'
- x scale: logarithmic
- Data: count per funnel stage
- Colors: one per stage (slate, blue, cyan, purple, emerald)
- No legend

### Pipeline Source (Doughnut)
- Canvas ID: `sourceChart`
- Data: count of pipeline accounts by source channel
- Colors: blue for LinkedIn, emerald for Google
- Cutout: 65%, legend at bottom

### Clicks by Industry (Horizontal Bar)
- Canvas ID: `indChart`
- indexAxis: 'y'
- Data: clicks per industry (only industries with clicks > 0)
- Color: emerald
- Limit to top 10

### Clicks by Company Size (Grouped Bar)
- Canvas ID: `sizeChart`
- Two datasets: Impressions (divided by 100 for scale) and Clicks
- Colors: blue for impressions, emerald for clicks
- Legend at bottom

### Impressions vs Clicks by Industry (Grouped Horizontal Bar)
- Canvas ID: `indScatterChart`
- indexAxis: 'y'
- Two datasets: Impressions (divided by 100) and Clicks
- Top 10 industries by impression volume

### CTR by Company Size (Bar)
- Canvas ID: `sizeCtrChart`
- Data: CTR percentage per size bucket
- Color gradient: emerald for CTR > 0.05%, amber for CTR > 0%, rose for 0%
- Y-axis title: "CTR %"

### Engagement Heatmap (Bubble Chart)
- Canvas ID: `heatmapChart`
- x axis: Company Size categories
- y axis: Industry categories (only those with clicks)
- Bubble radius: clicks x 2, minimum 4
- Color: emerald with 50% opacity
- Tooltip: show click count

---

## 10. Navigation and Tab JavaScript <a id="navigation"></a>

### Tab Switching
```javascript
function switchTab(btn, tab) {
  const sec = btn.closest('section');
  sec.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  sec.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
  btn.classList.add('active');
  sec.querySelector('#tab-' + tab).classList.add('active');
}
```

### Scroll-Aware Nav
```javascript
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nl');
window.addEventListener('scroll', () => {
  let c = '';
  sections.forEach(s => { if (window.scrollY >= s.offsetTop - 120) c = s.id });
  navLinks.forEach(l => {
    l.classList.remove('active');
    if (l.getAttribute('href') === '#' + c) l.classList.add('active');
  });
});
```

---

## 11. Data Embedding <a id="data-embedding"></a>

Embed all computed data as JavaScript objects/arrays inside a single `<script>` block. Structure:

```javascript
// Scored accounts for the leaderboard (top 50)
const scored = [
  { name: "...", industry: "...", size: "...", clicks: 0, imp: 0, cost: 0,
    stage: "Opportunity", source: "Google", contact: "...", keyword: "...",
    multi: true, score: 100.3 },
  // ...
];

// Pipeline accounts for the cards
const pipeline = [
  { company: "...", contact: "...", source: "LinkedIn", stage: "Lead",
    keyword: "", campaign: "MOFU LeadGen" },
  // ...
];

// Industry stats for segment charts
const industries = [
  { name: "Information Technology And Services", count: 846, imp: 41140,
    clicks: 43, ctr: 0.105, pipeline: 2 },
  // ...sorted by clicks descending
];

// Company size stats
const sizes = [
  { name: "1-10", count: 366, imp: 3359, clicks: 0, ctr: 0 },
  // ...in order
];

// Funnel stages
const funnel = [
  { stage: "Accounts Reached", count: 7259, color: "#64748B" },
  { stage: "Ad Engaged (Clicked)", count: 25, color: "#3B82F6" },
  { stage: "Lead", count: 13, color: "#06B6D4" },
  { stage: "MQL", count: 4, color: "#8B5CF6" },
  { stage: "Opportunity", count: 2, color: "#10B981" },
];
```

---

## Adaptation Notes

- If no pipeline data: remove funnel stages below "Engaged", remove Pipeline section and nav link, remove stage/source/contact columns from leaderboard, scoring uses clicks and impressions only
- If no rate accounts CSV: remove Segments and Heatmap sections, pipeline cards and action plan still work
- If revenue data exists: add a "Revenue Influenced" stat card and Revenue column to leaderboard
- Multi-channel callout only appears when 2+ accounts appear across different channels
- For large datasets (10K+ companies): cap leaderboard at 50 rows, charts at 15 data points
- Always dynamically generate chart labels from actual data, never hardcode industry or size names
- Pipeline cards should be generated via JavaScript from the embedded data, not hardcoded HTML
- When Engagement Level column is uniform (all same value), note this in the report subtitle and segment by actual behavior instead
