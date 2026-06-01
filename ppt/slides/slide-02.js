// slide-02.js — Table of Contents
const pptxgen = require("pptxgenjs");

const slideConfig = {
  type: 'toc',
  index: 2,
  title: 'Contents'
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
  slide.addText("Contents", {
    x: 0.5, y: 0.35, w: 9, h: 0.5,
    fontSize: 28, fontFace: "Arial",
    color: theme.secondary, bold: true
  });
  slide.addShape(pres.shapes.RECTANGLE, {
    x: 0.5, y: 0.92, w: 0.6, h: 0.05,
    fill: { color: theme.primary }
  });

  // Subtitle
  slide.addText("Four-part overview of the KYC workflow product folder", {
    x: 0.5, y: 1.05, w: 9, h: 0.3,
    fontSize: 12, fontFace: "Arial",
    color: "666666", italic: true
  });

  // 2x2 grid of section cards
  const sections = [
    { num: "01", title: "The Challenge", desc: "Today's KYC pain points, regulatory exposure,\nand the case for change." },
    { num: "02", title: "The Solution", desc: "Three-stage workflow, user roles, and the\nfeature set that powers it." },
    { num: "03", title: "Compliance & Platform", desc: "Multi-jurisdiction coverage, system architecture,\nand security posture." },
    { num: "04", title: "Delivery & Success", desc: "15-month roadmap, success KPIs, and the\ndecisions still required." }
  ];

  const cardW = 4.3, cardH = 1.55;
  const positions = [
    { x: 0.5, y: 1.6 },
    { x: 5.2, y: 1.6 },
    { x: 0.5, y: 3.3 },
    { x: 5.2, y: 3.3 }
  ];

  sections.forEach((sec, i) => {
    const pos = positions[i];
    // Card background
    slide.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x: pos.x, y: pos.y, w: cardW, h: cardH,
      fill: { color: theme.light },
      line: { color: theme.primary, width: 0.75 },
      rectRadius: 0.05
    });
    // Big section number (red)
    slide.addText(sec.num, {
      x: pos.x + 0.2, y: pos.y + 0.2, w: 0.9, h: 0.8,
      fontSize: 40, fontFace: "Arial",
      color: theme.primary, bold: true
    });
    // Title
    slide.addText(sec.title, {
      x: pos.x + 1.2, y: pos.y + 0.2, w: 2.9, h: 0.5,
      fontSize: 18, fontFace: "Arial",
      color: theme.secondary, bold: true
    });
    // Description
    slide.addText(sec.desc, {
      x: pos.x + 1.2, y: pos.y + 0.7, w: 2.9, h: 0.8,
      fontSize: 10, fontFace: "Arial",
      color: theme.secondary
    });
  });

  pageBadge(slide, pres, theme, "02");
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
  pres.writeFile({ fileName: "slide-02-preview.pptx" });
}

module.exports = { createSlide, slideConfig };
