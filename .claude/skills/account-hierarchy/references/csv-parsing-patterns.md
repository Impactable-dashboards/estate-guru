# CSV Parsing Patterns for LinkedIn Campaign Manager Exports

## Encoding Detection

LinkedIn Campaign Manager exports are frequently UTF-16 little-endian encoded with a BOM, despite having a .csv extension. The standard approach:

```python
import subprocess

# Detect encoding
result = subprocess.run(['file', '--mime-encoding', csv_path], capture_output=True, text=True)
encoding = result.stdout.strip().split(':')[-1].strip()

# Common results:
# "utf-16le" → use encoding='utf-16'
# "utf-8" or "us-ascii" → use encoding='utf-8'

with open(csv_path, 'r', encoding=detected_encoding) as f:
    content = f.read()
```

If `file` isn't available, try UTF-16 first and fall back:

```python
try:
    with open(csv_path, 'r', encoding='utf-16') as f:
        content = f.read()
except UnicodeDecodeError:
    with open(csv_path, 'r', encoding='utf-8') as f:
        content = f.read()
```

## Delimiter Detection

Always tab-delimited in practice, but verify:

```python
lines = content.strip().split('\n')
# Find the header row (contains 'Account Name' or 'Campaign Name')
header_idx = None
for i, line in enumerate(lines):
    if 'Account Name' in line or 'Campaign Name' in line:
        header_idx = i
        break

header_fields_tab = lines[header_idx].split('\t')
header_fields_comma = lines[header_idx].split(',')
# Use whichever produces more fields
delimiter = '\t' if len(header_fields_tab) > len(header_fields_comma) else ','
```

## Header Row Location

The first 4-5 rows are typically report metadata:
- Row 0: Report type ("Ad Set Performance Report (in UTC)")
- Rows 1-4: Report parameters, date range, filters
- Row 5 (typically): Actual column headers starting with "Start Date" or "Account Name"

Find it programmatically by looking for known header values.

## Known Column Order

When the header row is found, columns are typically in this order (may vary):

| Index | Column | Notes |
|-------|--------|-------|
| 0 | Start Date (in UTC) | |
| 1 | Account Name | |
| 2 | Campaign Name | Encodes funnel tier + budget |
| 3 | Campaign ID | |
| 4 | Ad Set Name | Encodes objective, format, geo, targeting, audience size, date |
| 5 | Ad Set ID | |
| 6 | Ad Set Type | |
| 7 | Ad Set Status | Active, Paused, etc. |
| 8 | Ad Set Objective | "Website visits", "Lead generation", "Video views", "Engagement" |
| 9 | Ad Set Start Date | |
| 10 | Campaign Start Date | |
| 11 | Average Daily Spend | |
| 12 | Daily Budget | |
| 13 | Total Spent | Use this for spend figures |
| 14 | Impressions | |
| 15 | Clicks | Meaning varies by objective — see LinkedIn Ads skill |
| 16 | Average CPM | |
| 17 | Average CPC | |
| 18 | Reach | |
| 19 | Average Frequency | |
| 20 | Click Through Rate | |
| 29 | Clicks to Landing Page | True LP clicks regardless of objective |
| 34 | Conversions | |
| 35 | Post-Click Conversions | |
| 36 | View-Through Conversions | |
| 41 | Leads | LGF submissions |
| 44 | Cost per Lead | |
| 48 | Video Views | Only populated for video ad sets |
| 49 | Video View Rate | |
| 50 | eCPV | Cost per video view |

Columns 41+ may not exist for all rows (depends on ad format). Always check `len(fields)` before accessing higher indices.

## Variable Column Counts

Different ad formats produce different column counts per row:
- Text Ads: ~41 columns (no lead gen, no video, no document metrics)
- Single Image Ads (WV): ~41 columns
- Lead Gen Form Ads: ~48 columns (adds lead fields)
- Video Ads: ~58 columns (adds video fields)
- Document Ads: ~66 columns (adds download/display fields)

Use header-based dictionary access, not positional indexing, when possible. When using DictReader, handle rows where some columns are missing.

## Impactable Naming Convention

### Campaign Names
Pattern: `IMP [TIER] $[BUDGET]k`
- `IMP TOF $22k` → Top of Funnel, $22,000/month budget
- `IMP MOF $10k` → Middle of Funnel, $10,000/month
- `IMP BOF $4k` → Bottom of Funnel, $4,000/month

### Ad Set Names
Pattern: `[EMOJI] [TIER] [DURATION?] | [OBJECTIVE] | [FORMAT] | [GEO] | [TARGETING] | [AUDIENCE_SIZE] | [DATE]`

Examples:
- `🟢 TOF | WV | Image | NA | Compose SDK ABM | IND+JT(Mid Seniority)+MS+CS | 170k+ | 12/2/2025`
- `🟢 MOF 90 | LGF | Image | EMEA | Top Seniority | Gartner + Nucleus Matrix | 2.8k+ | 01.27.2025`
- `🟢 BOF | WV | Image | Trial | NA+EMEA | 4.5k→1+ | 09.11.2025`

The `🟢` emoji indicates active status. `MOF 90` means MOF with 90-day retargeting window.

Not all clients will follow this convention exactly. Fall back to grouping by Campaign Name and Ad Set Objective if parsing fails.
