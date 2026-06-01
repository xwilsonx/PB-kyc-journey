// slide-16.js — Decisions Required & Next Steps
const pptxgen = require("pptxgenjs");

const slideConfig = {
  type: 'content',
  index: 16,
  title: 'Decisions Required & Next Steps'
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
  slide.addText("Decisions Required & Next Steps", {
    x: 0.5, y: 0.35, w: 9, h: 0.5,
    fontSize: 28, fontFace: "Arial",
    color: theme.secondary, bold: true
  });
  slide.addShape(pres.shapes.RECTANGLE, {
    x: 0.5, y: 0.92, w: 0.6, h: 0.05,
    fill: { color: theme.primary }
  });

  // Eyebrow
  slide.addText("SUMMARY", {
    x: 0.5, y: 0.99, w: 9, h: 0.18,
    fontSize: 9, fontFace: "Arial",
    color: theme.primary, bold: true, charSpacing: 3
  });

  // Left column header — Open Decisions (accent / deep red)
  slide.addShape(pres.shapes.RECTANGLE, {
    x: 0.5, y: 1.25, w: 4.4, h: 0.4,
    fill: { color: theme.accent }
  });
  slide.addText("OPEN DECISIONS", {
    x: 0.5, y: 1.25, w: 4.4, h: 0.4,
    fontSize: 12, fontFace: "Arial",
    color: "FFFFFF", bold: true, charSpacing: 2,
    align: "center", valign: "middle"
  });

  // Open decision items
  const decisions = [
    { q: "Build vs. Buy",                          owner: "Steering",          date: "Month 1.5" },
    { q: "Pilot market — HK confirmed?",           owner: "Head of PB",        date: "Month 1"   },
    { q: "Screening vendor (Refinitiv / Dow Jones)", owner: "Compliance",      date: "Month 2"   },
    { q: "Cloud vs. on-prem",                      owner: "CIO + CISO",        date: "Month 1"   },
    { q: "Build vs. integrate Group KYC platform", owner: "Group CTO",         date: "Month 2"   }
  ];
  const decY0 = 1.75, decH = 0.6, decGap = 0.05;
  decisions.forEach((d, i) => {
    const y = decY0 + i * (decH + decGap);
    // Card
    slide.addShape(pres.shapes.RECTANGLE, {
      x: 0.5, y: y, w: 4.4, h: decH,
      fill: { color: theme.light },
      line: { color: "E5E5E5", width: 0.5 }
    });
    // Left red strip
    slide.addShape(pres.shapes.RECTANGLE, {
      x: 0.5, y: y, w: 0.08, h: decH,
      fill: { color: theme.primary }
    });
    // Decision text
    slide.addText(d.q, {
      x: 0.7, y: y + 0.04, w: 2.7, h: 0.3,
      fontSize: 11, fontFace: "Arial",
      color: theme.secondary, bold: true,
      align: "left", valign: "middle"
    });
    // Owner
    slide.addText(d.owner, {
      x: 0.7, y: y + 0.32, w: 2.7, h: 0.24,
      fontSize: 9, fontFace: "Arial",
      color: "666666", italic: true,
      align: "left", valign: "middle"
    });
    // Target date (right)
    slide.addText(d.date, {
      x: 3.4, y: y, w: 1.4, h: decH,
      fontSize: 10, fontFace: "Arial",
      color: theme.primary, bold: true,
      align: "right", valign: "middle"
    });
  });

  // Right column header — Next 30 Days (primary)
  slide.addShape(pres.shapes.RECTANGLE, {
    x: 5.1, y: 1.25, w: 4.4, h: 0.4,
    fill: { color: theme.primary }
  });
  slide.addText("NEXT 30 DAYS", {
    x: 5.1, y: 1.25, w: 4.4, h: 0.4,
    fontSize: 12, fontFace: "Arial",
    color: "FFFFFF", bold: true, charSpacing: 2,
    align: "center", valign: "middle"
  });

  // Action items
  const actions = [
    "Confirm steering committee members",
    "Schedule build-vs-buy evaluation",
    "Begin vendor RFI (screening)",
    "Identify pilot users (HK)",
    "Compliance kickoff for HK rule pack"
  ];
  const actY0 = 1.75, actH = 0.6, actGap = 0.05;
  actions.forEach((a, i) => {
    const y = actY0 + i * (actH + actGap);
    // Card
    slide.addShape(pres.shapes.RECTANGLE, {
      x: 5.1, y: y, w: 4.4, h: actH,
      fill: { color: "FFFFFF" },
      line: { color: theme.primary, width: 0.75 }
    });
    // Checkbox square
    slide.addShape(pres.shapes.RECTANGLE, {
      x: 5.3, y: y + 0.2, w: 0.22, h: 0.22,
      fill: { color: "FFFFFF" },
      line: { color: theme.primary, width: 1.25 }
    });
    // Action text
    slide.addText(a, {
      x: 5.65, y: y, w: 3.7, h: actH,
      fontSize: 12, fontFace: "Arial",
      color: theme.secondary,
      align: "left", valign: "middle"
    });
  });

  pageBadge(slide, pres, theme, "16");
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
  pres.writeFile({ fileName: "slide-16-preview.pptx" });
}

module.exports = { createSlide, slideConfig };
