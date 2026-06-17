# Company Recon — docx Implementation

This file captures the technical patterns used to generate the recon `.docx`. Read after `/mnt/skills/public/docx/SKILL.md`, not before. This is a layer on top of the public docx skill, scoped to recon-specific styling and helpers.

---

## Setup

```bash
# Verify docx is installed (it usually is)
ls /usr/lib/node_modules/docx

# If not:
npm install -g docx
```

Output filename pattern: `[CompanyName]_Recon.docx` — no spaces, no slashes. PascalCase or hyphens fine.

---

## Constants

Put these at the top of the generator script. They mirror the existing Impactable doc suite.

```javascript
const NAVY       = "1A2B4C";
const BLUE       = "1F77D0";
const DARK_GRAY  = "333333";
const MID_GRAY   = "777777";
const LIGHT_GRAY = "EEF2F7";
const ALT_GRAY   = "F8F9FB";
const FONT       = "Arial";
```

If the impactable-brand skill is in context, swap to its tokens. Poppins is the brand head font; Open Sans is the brand body font. Arial is the safe fallback when the brand fonts aren't embedded.

---

## Required Imports

```javascript
const {
  Document, Packer, Paragraph, TextRun, HeadingLevel,
  AlignmentType, BorderStyle, Footer, ShadingType,
  Table, TableRow, TableCell, WidthType, LevelFormat
} = require("docx");
const fs = require("fs");
```

---

## Helper Functions

These are the four helpers the recon uses. Copy them into the generator script verbatim.

### `divider()` — horizontal rule

```javascript
function divider() {
  return new Paragraph({
    border: {
      bottom: { color: BLUE, space: 4, style: BorderStyle.SINGLE, size: 6 }
    },
    spacing: { before: 80, after: 160 }
  });
}
```

### `sectionHeader(text)` — numbered section title

```javascript
function sectionHeader(text) {
  return new Paragraph({
    spacing: { before: 280, after: 120 },
    children: [new TextRun({
      text, bold: true, size: 28, color: NAVY, font: FONT
    })]
  });
}
```

### `bodyPara(text)` — standard body paragraph

```javascript
function bodyPara(text) {
  return new Paragraph({
    spacing: { before: 60, after: 100, line: 300 },
    children: [new TextRun({
      text, size: 22, color: DARK_GRAY, font: FONT
    })]
  });
}
```

### `bulletPara(text)` — bulleted list item

```javascript
function bulletPara(text) {
  return new Paragraph({
    numbering: { reference: "bullets", level: 0 },
    spacing: { before: 40, after: 40, line: 276 },
    children: [new TextRun({
      text, size: 22, color: DARK_GRAY, font: FONT
    })]
  });
}
```

Bullets require numbering config on the Document:

```javascript
numbering: {
  config: [{
    reference: "bullets",
    levels: [{
      level: 0,
      format: LevelFormat.BULLET,
      text: "\u2022",
      alignment: AlignmentType.LEFT,
      style: { paragraph: { indent: { left: 720, hanging: 360 } } }
    }]
  }]
}
```

---

## Tables

The recon uses tables in Sections 3 (Product/Service Mapping) and 5 (Active Marketing Channels). A reusable table builder:

```javascript
function buildTable(rows, isHeaderFirst = true) {
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: rows.map((row, rowIndex) => new TableRow({
      tableHeader: isHeaderFirst && rowIndex === 0,
      children: row.map((cell, colIndex) => {
        const isHeader = isHeaderFirst && rowIndex === 0;
        const isAlt = rowIndex % 2 === 0 && !isHeader;
        return new TableCell({
          shading: {
            fill: isHeader ? LIGHT_GRAY : (isAlt ? ALT_GRAY : "FFFFFF"),
            type: ShadingType.CLEAR
          },
          margins: { top: 80, bottom: 80, left: 120, right: 120 },
          children: Array.isArray(cell) ? cell : [
            new Paragraph({
              children: [new TextRun({
                text: cell,
                size: 20,
                color: DARK_GRAY,
                font: FONT,
                bold: isHeader
              })]
            })
          ]
        });
      })
    }))
  });
}
```

### Critical syntax gotcha

When a table cell contains an **array of Paragraphs** rather than a plain string, the row array must close with `]]` not `]},`. This bit the Amplisell run. Example:

```javascript
// CORRECT — table row ending with a multi-paragraph cell
[
  "Service Line",
  "What It Covers",
  [bodyPara("First para."), bulletPara("Bullet."), bulletPara("Bullet.")]
]

// WRONG — common typo that halts generation
[
  "Service Line",
  "What It Covers",
  [bodyPara("First para."), bulletPara("Bullet."), bulletPara("Bullet.")]},
```

---

## Document Skeleton

```javascript
const doc = new Document({
  numbering: { /* bullets config from above */ },
  sections: [{
    properties: {
      page: {
        size: { width: 12240, height: 15840 },  // Letter
        margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 }  // 1"
      }
    },
    footers: {
      default: new Footer({
        children: [new Paragraph({
          alignment: AlignmentType.RIGHT,
          children: [new TextRun({
            text: "Prepared by Impactable",
            size: 18, color: MID_GRAY, font: FONT
          })]
        })]
      })
    },
    children: [
      // Cover block
      // Section 1 header + body
      // Section 2 header + body
      // ... etc
    ]
  }]
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync("/home/claude/CompanyName_Recon.docx", buffer);
  console.log("Document created successfully.");
});
```

---

## Validation and Output

```bash
# 1. Run the generator
cd /home/claude && node recon.js

# 2. Validate
python /mnt/skills/public/docx/scripts/office/validate.py /home/claude/CompanyName_Recon.docx

# 3. Copy to outputs
cp /home/claude/CompanyName_Recon.docx /mnt/user-data/outputs/

# 4. Present
# (use the present_files tool with the output path)
```

Never skip validation. The validation script catches XML issues that don't show up until someone opens the file in Word.

---

## Common Issues

| Symptom                                | Cause                                        | Fix                                                     |
|----------------------------------------|----------------------------------------------|---------------------------------------------------------|
| Generator script crashes on table row  | `]},` instead of `]]` after a cell array     | See the syntax gotcha above                             |
| Bullets render as plain text           | Missing `numbering.config` on Document       | Add the bullets config block                            |
| Font reverts to Calibri                | `font` property missing on TextRun           | Always include `font: FONT`                             |
| `npm install` hangs or fails           | Network unreachable in sandbox               | Skip install; `ls /usr/lib/node_modules/docx` — usually already there |
| Document opens but section heads aren't navy | TextRun `color` set on wrong child     | Color must be on the TextRun, not the Paragraph         |
| Validation script reports "missing parts" | Output file path mismatch                  | Re-check the path passed to `validate.py`               |
