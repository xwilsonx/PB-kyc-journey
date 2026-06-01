// slide-14.js — Delivery Roadmap (15 Months)
const pptxgen = require("pptxgenjs");

const slideConfig = {
  type: 'content',
  index: 14,
  title: 'Delivery Roadmap (15 Months)'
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
  slide.addText("Delivery Roadmap (15 Months)", {
    x: 0.5, y: 0.35, w: 9, h: 0.5,
    fontSize: 28, fontFace: "Arial",
    color: theme.secondary, bold: true
  });
  slide.addShape(pres.shapes.RECTANGLE, {
    x: 0.5, y: 0.92, w: 0.6, h: 0.05,
    fill: { color: theme.primary }
  });

  // Eyebrow
  slide.addText("DELIVERY", {
    x: 0.5, y: 0.99, w: 9, h: 0.18,
    fontSize: 9, fontFace: "Arial",
    color: theme.primary, bold: true, charSpacing: 3
  });

  // 5 phases
  const phases = [
    { code: "P0", name: "Discovery",   date: "Month 1",     desc: "Decisions on build-vs-buy, cloud, vendor; pilot market confirmed" },
    { code: "P1", name: "Foundation",  date: "Months 2-4",  desc: "Infra, SSO, DB, monitoring, Salesforce, screening & DMS integration" },
    { code: "P2", name: "MVP Build",   date: "Months 5-9",  desc: "All 96 must-have features; rule packs for HK / SG / UK / CH" },
    { code: "P3", name: "Pilot (HK)",  date: "Months 10-11", desc: "50 live KYC cases in Hong Kong; hyper-care and go/no-go decision" },
    { code: "P4", name: "Expansion",   date: "Months 12-15", desc: "Roll out to Singapore, UK, and Switzerland sequentially" }
  ];

  // Geometry — 5 phase columns across 0.5 to 9.5
  const colW = 1.8;
  const startX = 0.5;
  const centers = phases.map((_, i) => startX + colW * i + colW / 2);
  const lineY = 2.55;
  const badgeSize = 0.65;

  // Horizontal connecting line behind badges
  slide.addShape(pres.shapes.LINE, {
    x: 0.5, y: lineY, w: 9, h: 0,
    line: { color: theme.primary, width: 2 }
  });

  phases.forEach((p, i) => {
    const cx = centers[i];
    // Phase name (above badge)
    slide.addText(p.name, {
      x: cx - colW / 2, y: 1.3, w: colW, h: 0.32,
      fontSize: 13, fontFace: "Arial",
      color: theme.secondary, bold: true,
      align: "center", valign: "middle"
    });
    // Date range
    slide.addText(p.date, {
      x: cx - colW / 2, y: 1.65, w: colW, h: 0.25,
      fontSize: 10, fontFace: "Arial",
      color: "666666", italic: true,
      align: "center", valign: "middle"
    });
    // Red circular badge
    slide.addShape(pres.shapes.OVAL, {
      x: cx - badgeSize / 2, y: lineY - badgeSize / 2, w: badgeSize, h: badgeSize,
      fill: { color: theme.primary },
      line: { color: "FFFFFF", width: 2 }
    });
    slide.addText(p.code, {
      x: cx - badgeSize / 2, y: lineY - badgeSize / 2, w: badgeSize, h: badgeSize,
      fontSize: 15, fontFace: "Arial",
      color: "FFFFFF", bold: true,
      align: "center", valign: "middle"
    });
    // Description (below the badge)
    slide.addText(p.desc, {
      x: cx - colW / 2 + 0.1, y: 3.1, w: colW - 0.2, h: 1.8,
      fontSize: 10, fontFace: "Arial",
      color: theme.secondary,
      align: "center", valign: "top"
    });
  });

  pageBadge(slide, pres, theme, "14");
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
  pres.writeFile({ fileName: "slide-14-preview.pptx" });
}

module.exports = { createSlide, slideConfig };
