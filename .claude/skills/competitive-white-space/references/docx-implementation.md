# docx Implementation — competitive-white-space

Read this when generating the .docx. Authoritative source is `/mnt/skills/public/docx/SKILL.md` — these are the rules that apply specifically to this skill's tables and layout.

---

**Always follow ALL rules from `/mnt/skills/public/docx/SKILL.md` first.** What follows are the patterns this skill relies on most heavily:

- Set page size explicitly to **US Letter** (12240 x 15840 DXA)
- Use `LevelFormat.BULLET` for bullet lists (never unicode bullets)
- Tables need **dual widths**: `columnWidths` on the table AND `width` on each cell
- Use `WidthType.DXA` for table widths (never PERCENTAGE)
- Use `ShadingType.CLEAR` for table shading (never SOLID)
- Add cell margins: `{ top: 80, bottom: 80, left: 120, right: 120 }`
- Override built-in heading styles with exact IDs (`"Heading1"`, `"Heading2"`)
- Never use `\n` in text — use separate Paragraph elements
- Use `PageBreak` between competitor profile cards (Section 1) for clean page separation
- Always validate after creation:
  ```bash
  python /mnt/skills/public/docx/scripts/office/validate.py output.docx
  ```

For two-column competitor profile cards (Section 1), the field/detail layout uses these widths:
- Field label column: ~2400 DXA
- Detail column: ~6960 DXA

For Section 2 (Comparison Matrix), use landscape orientation if needed to fit 5 competitors across the page.
