# Style Guide — HSBC PB KYC Deck

All slides MUST follow this style. Read before writing any slide.

## Theme (from compile.js)
```js
theme.primary   = "DB0011"  // HSBC Red — titles, hero
theme.secondary = "1A1A1A"  // Near-black — body text
theme.accent    = "7A0010"  // Deep red — callouts
theme.light     = "F5E6E8"  // Pale red — panels
theme.bg        = "FFFFFF"  // White — slide background
```

Additional colors you may use directly:
- `"666666"` — muted gray (subtitles, footers)
- `"E5E5E5"` — light gray (borders, dividers)
- `"000000"` — pure black (rare)
- `"FFFFFF"` — white (on-color text)

## Typography
- **All text:** `"Arial"` (English) or `"Microsoft YaHei"` (Chinese)
- **Cover title:** 44pt, bold, primary
- **Section divider title:** 54pt, bold, white-on-primary
- **Slide title:** 28pt, bold, secondary
- **Slide subtitle:** 14pt, regular, primary (red) or accent
- **Body text:** 11–12pt, regular, secondary
- **Labels:** 9–10pt, regular, 666666 (muted)
- **Page badge:** 11pt, bold, white

## Layout Rules
- Slide dimensions: 10" x 5.625"
- Margins: 0.5" left/right, 0.4" top, 0.6" bottom
- Title area: x: 0.5", y: 0.35", w: 9", h: 0.6"
- Body area: x: 0.5", y: 1.1", w: 9", h: 4.0"
- Page badge: x: 9.3", y: 5.1" (circle or pill)

## Page Number Badge (REQUIRED on slides 2-16)
Use a circle badge in primary red:
```js
slide.addShape(pres.shapes.OVAL, {
  x: 9.3, y: 5.1, w: 0.4, h: 0.4,
  fill: { color: theme.primary }
});
slide.addText("NN", {
  x: 9.3, y: 5.1, w: 0.4, h: 0.4,
  fontSize: 11, fontFace: "Arial",
  color: "FFFFFF", bold: true,
  align: "center", valign: "middle"
});
```
(NN = slide number zero-padded, e.g. "02", "03", ..., "16")

## Common Patterns

### Title bar with red accent line
```js
slide.addText("Slide Title", {
  x: 0.5, y: 0.35, w: 9, h: 0.5,
  fontSize: 28, fontFace: "Arial",
  color: theme.secondary, bold: true, align: "left"
});
slide.addShape(pres.shapes.RECTANGLE, {
  x: 0.5, y: 0.92, w: 0.6, h: 0.05,
  fill: { color: theme.primary }
});
```

### 3-column cards
```js
// Card background
slide.addShape(pres.shapes.ROUNDED_RECTANGLE, {
  x: 0.5, y: 1.5, w: 2.9, h: 3.2,
  fill: { color: theme.light },
  line: { color: theme.primary, width: 0.5 },
  rectRadius: 0.05
});
// Card title
slide.addText("Card Title", {
  x: 0.7, y: 1.7, w: 2.5, h: 0.4,
  fontSize: 14, fontFace: "Arial",
  color: theme.primary, bold: true
});
```

### 3-stage horizontal flow
```js
// Stage 1 box
slide.addShape(pres.shapes.RECTANGLE, {
  x: 0.5, y: 2.0, w: 2.5, h: 1.5,
  fill: { color: theme.primary }
});
slide.addText("RM", {
  x: 0.5, y: 2.0, w: 2.5, h: 1.5,
  fontSize: 32, fontFace: "Arial",
  color: "FFFFFF", bold: true,
  align: "center", valign: "middle"
});
// Arrow
slide.addShape(pres.shapes.LINE, {
  x: 3.0, y: 2.75, w: 0.7, h: 0,
  line: { color: theme.secondary, width: 2, endArrowType: "triangle" }
});
```

### Stat card
```js
slide.addText("14-28d", {
  x: 0.5, y: 1.5, w: 2.9, h: 0.8,
  fontSize: 36, fontFace: "Arial",
  color: theme.primary, bold: true
});
slide.addText("current onboarding cycle time", {
  x: 0.5, y: 2.3, w: 2.9, h: 0.4,
  fontSize: 10, fontFace: "Arial",
  color: theme.secondary
});
```

## Slide Type Rules

| Type | Notes |
|------|-------|
| **Cover (slide 1)** | NO page badge. Big title centered. Red accent band. |
| **TOC (slide 2)** | Page badge. 4 numbered items in a 2x2 grid. |
| **Section Divider (3, 5, 10, 13)** | Full-bleed primary red background. Big white title. Section number. Page badge in white circle. |
| **Content (4, 6, 7, 8, 9, 11, 12, 14, 15)** | White background, title at top with red accent line, body content, page badge. |
| **Summary (16)** | White background, "Next Steps" or "Decisions Required" content, page badge. |

## What NOT to do
- No more than 4-5 bullet points per slide
- No paragraphs — use short statements
- No tiny fonts (< 9pt)
- No low-contrast text (gray on red, etc.)
- No emoji
- No placeholder text like "Lorem ipsum"
- No repeating the same layout 3+ times in a row
- No more than 2 column gaps per content slide (vary the layouts)

## File Structure
```
slides/
  slide-01.js  (Cover)
  slide-02.js  (TOC)
  slide-03.js  (Section Divider 1)
  slide-04.js  (Content: Problem)
  ...
  slide-16.js  (Summary)
  compile.js
  imgs/
  output/
```
