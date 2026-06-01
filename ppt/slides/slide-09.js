// slide-09.js — Feature Highlights (MoSCoW priority)
const pptxgen = require("pptxgenjs");

const slideConfig = {
  type: 'content',
  index: 9,
  title: "Feature Highlights"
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
  slide.addText("Feature Highlights", {
    x: 0.5, y: 0.35, w: 9, h: 0.5,
    fontSize: 28, fontFace: "Arial",
    color: theme.secondary, bold: true
  });
  slide.addShape(pres.shapes.RECTANGLE, {
    x: 0.5, y: 0.92, w: 0.6, h: 0.05,
    fill: { color: theme.primary }
  });

  // Eyebrow
  slide.addText("THE SOLUTION", {
    x: 0.5, y: 1.05, w: 9, h: 0.3,
    fontSize: 10, fontFace: "Arial",
    color: theme.primary, bold: true, charSpacing: 3
  });

  // Brief subtitle
  slide.addText("MVP scope, MoSCoW-prioritised — all categories are MUST HAVE", {
    x: 0.5, y: 1.4, w: 9, h: 0.3,
    fontSize: 11, fontFace: "Arial",
    color: "666666", italic: true
  });

  // ----- 4 narrow feature columns with primary header bar at top -----
  const features = [
    {
      category: "Case Management",
      items: [
        "New client KYC initiation",
        "Periodic review (annual + event)",
        "Dynamic CDD / EDD forms",
        "Document upload & versioning"
      ]
    },
    {
      category: "Workflow",
      items: [
        "3-stage approval pipeline",
        "Return / reject with reason codes",
        "Escalation to CLM Team Lead",
        "SLA tracking & breach alerts"
      ]
    },
    {
      category: "Screening & Risk",
      items: [
        "Sanctions / PEP / adverse media",
        "Match disposition workflow",
        "Risk rating (L / M / H)",
        "Per-jurisdiction rule packs"
      ]
    },
    {
      category: "Audit & Compliance",
      items: [
        "Immutable audit trail",
        "7-year WORM retention",
        "One-click evidence export",
        "Portfolio risk dashboards"
      ]
    }
  ];

  const colW = 2.1, colH = 3.25;
  const colY = 1.8;
  const colXs = [0.5, 2.8, 5.1, 7.4];

  features.forEach((feat, i) => {
    const x = colXs[i];

    // Column body — light fill, faint border
    slide.addShape(pres.shapes.RECTANGLE, {
      x, y: colY, w: colW, h: colH,
      fill: { color: theme.light },
      line: { color: "E5E5E5", width: 0.5 }
    });

    // Header bar — primary fill at top
    slide.addShape(pres.shapes.RECTANGLE, {
      x, y: colY, w: colW, h: 0.5,
      fill: { color: theme.primary }
    });
    // Category name in header
    slide.addText(feat.category, {
      x: x + 0.05, y: colY, w: colW - 0.1, h: 0.5,
      fontSize: 12, fontFace: "Arial",
      color: "FFFFFF", bold: true,
      align: "center", valign: "middle"
    });

    // MUST HAVE pill below header
    const pillW = 0.95, pillH = 0.26;
    const pillX = x + (colW - pillW) / 2;
    const pillY = colY + 0.62;
    slide.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x: pillX, y: pillY, w: pillW, h: pillH,
      fill: { color: theme.accent },
      line: { color: theme.accent, width: 0 },
      rectRadius: 0.13
    });
    slide.addText("MUST HAVE", {
      x: pillX, y: pillY, w: pillW, h: pillH,
      fontSize: 8, fontFace: "Arial",
      color: "FFFFFF", bold: true, charSpacing: 2,
      align: "center", valign: "middle"
    });

    // Feature bullets
    const items = feat.items.map(item => ({
      text: item,
      options: { bullet: { code: "25A0" } }
    }));
    slide.addText(items, {
      x: x + 0.18, y: colY + 1.0, w: colW - 0.3, h: 2.1,
      fontSize: 10, fontFace: "Arial",
      color: theme.secondary,
      paraSpaceBefore: 6,
      valign: "top"
    });
  });

  pageBadge(slide, pres, theme, "09");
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
  pres.writeFile({ fileName: "slide-09-preview.pptx" });
}

module.exports = { createSlide, slideConfig };
