# PDF Template Patterns for Account Hierarchy

## Overview

Use Python's `reportlab` library. The PDF is the "print-ready" version — all sections expanded, all tables shown, no interactivity needed.

## Page Setup

```python
from reportlab.lib.pagesizes import letter
from reportlab.lib.units import inch

PAGE_W, PAGE_H = letter  # 8.5" x 11"
MARGIN = 0.75 * inch
CONTENT_W = PAGE_W - 2 * MARGIN  # ~7 inches usable

doc = SimpleDocTemplate(
    output_path,
    pagesize=letter,
    topMargin=70,      # Space for header
    bottomMargin=55,    # Space for footer
    leftMargin=MARGIN,
    rightMargin=MARGIN,
)
```

## Brand Colors

```python
from reportlab.lib.colors import HexColor

NAVY = HexColor("#0D2D5E")
BLUE = HexColor("#1B9BD1")
BLUE_LIGHT = HexColor("#E8F4FB")
TOF_COLOR = HexColor("#1B9BD1")
TOF_BG = HexColor("#E8F4FB")
MOF_COLOR = HexColor("#0D7C5F")
MOF_BG = HexColor("#E6F5F0")
BOF_COLOR = HexColor("#D4440F")
BOF_BG = HexColor("#FDE8E0")
GRAY_50 = HexColor("#F8FAFC")
GRAY_100 = HexColor("#F1F5F9")
GRAY_200 = HexColor("#E2E8F0")
GRAY_400 = HexColor("#94A3B8")
GRAY_500 = HexColor("#64748B")
GRAY_600 = HexColor("#475569")
GRAY_700 = HexColor("#334155")
GRAY_800 = HexColor("#1E293B")
WARNING_BG = HexColor("#FEF3C7")
WARNING_BORDER = HexColor("#F59E0B")
WARNING_TEXT = HexColor("#92400E")
```

## Header / Footer (on every page)

```python
def header_footer(canvas_obj, doc):
    canvas_obj.saveState()
    # Navy header bar
    canvas_obj.setFillColor(NAVY)
    canvas_obj.rect(0, PAGE_H - 50, PAGE_W, 50, fill=1, stroke=0)
    # Logo (left)
    canvas_obj.drawImage(logo_path, MARGIN, PAGE_H - 42, width=110, height=28,
                         preserveAspectRatio=True, mask='auto')
    # Client name + date (right)
    canvas_obj.setFillColor(white)
    canvas_obj.setFont("Helvetica", 8)
    canvas_obj.drawRightString(PAGE_W - MARGIN, PAGE_H - 28, "[Client] | LinkedIn Ad Account Hierarchy")
    canvas_obj.drawRightString(PAGE_W - MARGIN, PAGE_H - 40, "March 2026")
    # Footer line + text
    canvas_obj.setStrokeColor(GRAY_200)
    canvas_obj.line(MARGIN, 40, PAGE_W - MARGIN, 40)
    canvas_obj.setFillColor(GRAY_400)
    canvas_obj.setFont("Helvetica", 7)
    canvas_obj.drawString(MARGIN, 28, "Impactable  |  LinkedIn Marketing Partner")
    canvas_obj.drawRightString(PAGE_W - MARGIN, 28, f"Page {doc.page}")
    # Marketing Partner badge (bottom right)
    canvas_obj.drawImage(badge_path, PAGE_W - MARGIN - 60, 10, width=55, height=16,
                         preserveAspectRatio=True, mask='auto')
    canvas_obj.restoreState()
```

Brand assets (logo and badge) should be at:
- `impactable-logo-transparent.png` (from Impactable DOCX skill assets)
- `marketing-partner.png` (from Impactable DOCX skill assets)

Copy these from the Impactable DOCX skill's assets directory before generating.

## Key Component Patterns

### Tier Header
Table with colored background (tier's BG color) and bottom border (tier's accent color). Contains tier name (Helvetica-Bold 16pt) and subtitle (campaign ID, budget, ad set count in 9pt gray).

### Goal Box
Table with GRAY_50 background, left accent bar (3px in tier color via LINEBEFORE), 10pt body text.

### KPI Block
4-column table. Each cell: large value (Helvetica-Bold 18pt navy, centered), uppercase label (7pt gray), optional note (7pt gray). Background GRAY_50 with 0.5pt GRAY_200 grid.

### Objective Header
3-column table row: colored badge (small table with colored background + white bold text), objective name (Helvetica-Bold 11pt), aggregate metrics (right-aligned 9pt gray). Background GRAY_50 with bottom border.

### Data Table
Full-width table with tier-colored header row (white text). Columns: ad set name (left, ~38% width), then right-aligned numeric columns. Alternate row shading (GRAY_50). 0.5pt GRAY_200 grid. Font: Helvetica 8.5pt.

### Warning Box
Table with WARNING_BG background, 1pt WARNING_BORDER box, warning icon + bold lead + explanation in 9pt WARNING_TEXT.

### Info Box
Table with BLUE_LIGHT background, 1pt BLUE border, 9pt dark blue text.

### Asset Chips
3-column table grid. Each cell: small uppercase type label (7pt gray) over asset name (9pt dark gray). GRAY_100 background, GRAY_200 border.

### Funnel Summary Table
Full-width table with NAVY header. All tiers in rows, then a NAVY totals row at bottom with white bold text.

### Tracking Section
Numbered steps with navy circle badges (24px, white number) and 10pt body text. Separated by 0.5pt GRAY_100 lines.

## Fonts

reportlab doesn't bundle Poppins/Open Sans. Use Helvetica and Helvetica-Bold as the closest built-in alternatives. The brand fonts matter more in the HTML version (which loads Google Fonts) — in the PDF, clean Helvetica is perfectly professional.
