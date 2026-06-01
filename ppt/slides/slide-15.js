// slide-15.js — Success Metrics & KPIs
const pptxgen = require("pptxgenjs");

const slideConfig = {
  type: 'content',
  index: 15,
  title: 'Success Metrics & KPIs'
};

function pageBadge(slide, pres, theme, num) {
  slide.addShape(pres.shapes.OVAL, {
    x: 9.3, y: 5.1, w: 0.4, h: 0.4,
    fill: { color: theme.primary }
  });
  slide.addText(num, {
    x: 9.3, y: 5.1, w: 0.4, h: 0.4,
    fontSize: 11, fontFace: "Arial",
    color: "FFFFFF", bold: true,
    align: "center", valign: "middle"
  });
}

function createSlide(pres, theme) {
  const slide = pres.addSlide();
  slide.background = { color: theme.bg };

  // Title
  slide.addText("Success Metrics & KPIs", {
    x: 0.5, y: 0.35, w: 9, h: 0.5,
    fontSize: 28, fontFace: "Arial",
    color: theme.secondary, bold: true
  });
  slide.addShape(pres.shapes.RECTANGLE, {
    x: 0.5, y: 0.92, w: 0.6, h: 0.05,
    fill: { color: theme.primary }
  });

  // Eyebrow
  slide.addText("SUCCESS", {
    x: 0.5, y: 0.99, w: 9, h: 0.18,
    fontSize: 9, fontFace: "Arial",
    color: theme.primary, bold: true, charSpacing: 3
  });

  // Section 1 — Business Outcomes
  slide.addText("BUSINESS OUTCOMES  ·  12-MONTH TARGETS", {
    x: 0.5, y: 1.25, w: 9, h: 0.25,
    fontSize: 10, fontFace: "Arial",
    color: theme.primary, bold: true, charSpacing: 2
  });

  // Top stat cards (4)
  const topStats = [
    { value: "5-7d",  label: "Cycle time",             was: "was 14-28 days" },
    { value: "<5%",   label: "Rework rate",            was: "was 30%" },
    { value: "95%",   label: "Periodic review on-time", was: "was 60%" },
    { value: "<1h",   label: "Audit evidence",         was: "was 2 weeks" }
  ];
  const cardW = 2.2, topH = 1.55;
  const colX = [0.5, 2.85, 5.2, 7.55];
  const topY = 1.6;

  topStats.forEach((s, i) => {
    const x = colX[i];
    // Card background
    slide.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x: x, y: topY, w: cardW, h: topH,
      fill: { color: theme.light },
      line: { color: theme.primary, width: 0.75 },
      rectRadius: 0.05
    });
    // Big number
    slide.addText(s.value, {
      x: x, y: topY + 0.1, w: cardW, h: 0.7,
      fontSize: 36, fontFace: "Arial",
      color: theme.primary, bold: true,
      align: "center", valign: "middle"
    });
    // Label
    slide.addText(s.label, {
      x: x + 0.1, y: topY + 0.9, w: cardW - 0.2, h: 0.3,
      fontSize: 11, fontFace: "Arial",
      color: theme.secondary, bold: true,
      align: "center", valign: "middle"
    });
    // "was X" baseline
    slide.addText(s.was, {
      x: x + 0.1, y: topY + 1.2, w: cardW - 0.2, h: 0.3,
      fontSize: 9, fontFace: "Arial",
      color: "666666", italic: true,
      align: "center", valign: "middle"
    });
  });

  // Section 2 — Adoption & Quality
  slide.addText("ADOPTION & QUALITY", {
    x: 0.5, y: 3.4, w: 9, h: 0.25,
    fontSize: 10, fontFace: "Arial",
    color: theme.primary, bold: true, charSpacing: 2
  });

  // Bottom metric cards (4) — left red strip style
  const botStats = [
    { value: "> 50",  label: "RM NPS" },
    { value: "> 90%", label: "SLA compliance" },
    { value: "Zero",  label: "P1 audit findings" },
    { value: "99.9%", label: "Uptime" }
  ];
  const botY = 3.75, botH = 1.15;

  botStats.forEach((s, i) => {
    const x = colX[i];
    // Card outline
    slide.addShape(pres.shapes.RECTANGLE, {
      x: x, y: botY, w: cardW, h: botH,
      fill: { color: "FFFFFF" },
      line: { color: theme.primary, width: 0.75 }
    });
    // Left red bar
    slide.addShape(pres.shapes.RECTANGLE, {
      x: x, y: botY, w: 0.1, h: botH,
      fill: { color: theme.primary }
    });
    // Number
    slide.addText(s.value, {
      x: x + 0.2, y: botY + 0.08, w: cardW - 0.3, h: 0.5,
      fontSize: 22, fontFace: "Arial",
      color: theme.primary, bold: true,
      align: "left", valign: "middle"
    });
    // Label
    slide.addText(s.label, {
      x: x + 0.2, y: botY + 0.62, w: cardW - 0.3, h: 0.45,
      fontSize: 10, fontFace: "Arial",
      color: theme.secondary,
      align: "left", valign: "middle"
    });
  });

  pageBadge(slide, pres, theme, "15");
  return slide;
}

if (require.main === module) {
  const pres = new pptxgen();
  pres.layout = 'LAYOUT_16x9';
  const theme = {
    primary: "DB0011", secondary: "1A1A1A", accent: "7A0010",
    light: "F5E6E8", bg: "FFFFFF"
  };
  createSlide(pres, theme);
  pres.writeFile({ fileName: "slide-15-preview.pptx" });
}

module.exports = { createSlide, slideConfig };
