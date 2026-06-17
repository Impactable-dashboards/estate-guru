# HTML Template Patterns for Interactive Account Hierarchy

## Overview

The HTML output is a single self-contained file with all CSS and JS inline. The client opens it in any browser — no install, no login, no dependencies.

## Structure

```
┌─────────────────────────────────────────────┐
│  Header (Navy bar: Client name + period)    │
├─────────────────────────────────────────────┤
│  Account Summary Card (budget, spend, etc)  │
├─────────────────────────────────────────────┤
│  Funnel Visual (3 clickable tier cards)     │
│  [TOF] ───→ [MOF] ───→ [BOF]               │
├─────────────────────────────────────────────┤
│  Detail Panel (shows selected tier)         │
│  ├── Tier Header (colored by tier)          │
│  ├── Goal Statement                         │
│  ├── KPI Cards (4-up grid)                  │
│  ├── Objective Cards (expandable)           │
│  │   ├── Badge + Name + Aggregate Metrics   │
│  │   └── Ad Set Detail Table (on expand)    │
│  ├── Content Assets (chip grid)             │
│  └── Warning Callouts (if applicable)       │
├─────────────────────────────────────────────┤
│  Tracking & Attribution Section             │
├─────────────────────────────────────────────┤
│  Footer (Impactable + Marketing Partner)    │
└─────────────────────────────────────────────┘
```

## Color System

```css
/* Brand */
--navy: #0D2D5E;
--blue: #1B9BD1;

/* Tier colors — each tier gets its own accent */
--tof-color: #1B9BD1;   --tof-bg: #E8F4FB;   /* Blue */
--mof-color: #0D7C5F;   --mof-bg: #E6F5F0;   /* Green */
--bof-color: #D4440F;   --bof-bg: #FDE8E0;   /* Orange/Red */

/* Objective badge colors */
WV  → background: #DBEAFE, color: #1D4ED8   (blue)
VV  → background: #EDE9FE, color: #7C3AED   (purple)
LGF → background: #D1FAE5, color: #059669   (green)
ENG → background: #FEF3C7, color: #D97706   (amber)
```

## Key Interactive Behaviors

### Funnel Tier Switching
```javascript
function showTier(tier) {
  // Remove active class from all funnel steps
  document.querySelectorAll('.funnel-step').forEach(el => el.classList.remove('active'));
  // Hide all detail panels
  document.querySelectorAll('.detail-panel').forEach(el => el.style.display = 'none');
  // Activate selected
  document.querySelector(`.funnel-step.${tier}`).classList.add('active');
  document.getElementById(`panel-${tier}`).style.display = 'block';
  document.getElementById(`panel-${tier}`).scrollIntoView({ behavior: 'smooth', block: 'start' });
}
```

### Expandable Objective Cards
```javascript
function toggleObj(card) {
  card.classList.toggle('expanded');
}
// .obj-details is display:none by default, display:block when .expanded
// Prevent click propagation from detail tables
```

## Typography

Use Google Fonts import for Poppins + Open Sans:
```css
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&family=Open+Sans:wght@400;500;600&display=swap');
```

- Headings, KPI values, tier labels: Poppins
- Body text, table content, metadata: Open Sans

## Component Patterns

### Account Summary Card
Flexbox row: client name + account ID on left, stat grid on right. Stats show: Monthly Budget, Spent MTD, Impressions, Leads, Conversions.

### KPI Block
4-column grid inside a light gray box. Each cell: large number (Poppins bold 20px), uppercase label (7px), optional note (7px gray).

### Objective Card
Border + border-radius container. Header row: colored badge (WV/VV/LGF/ENG) + objective name + aggregate metrics on right + expand arrow. Details section: full ad set table, shown on click.

### Ad Set Table
Compact table (12px font). Header row uses tier color as background. Columns: Ad Set name (left-aligned, wraps), then right-aligned numeric columns (Spent, Imps, primary metric, efficiency metric). Alternate row striping with --gray-50.

### Warning Callout
Yellow background (#FEF3C7), amber border (#F59E0B), dark amber text (#92400E). Warning icon + bold lead text + explanation.

### Info Callout
Light blue background (--blue-light), blue border, dark blue text. Used for contextual notes like "Text Ads have low CTR by design."

### Asset Chips
Inline-block elements with gray background + border. Two lines: small uppercase type label + asset name.

## Print Styles
```css
@media print {
  body { background: white; }
  .funnel-step:hover { transform: none; }
  .obj-card .obj-details { display: block !important; } /* Expand all for print */
}
```
