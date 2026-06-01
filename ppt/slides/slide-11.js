// slide-11.js — Multi-Jurisdiction Compliance
const pptxgen = require("pptxgenjs");

const slideConfig = {
  type: 'content',
  index: 11,
  title: 'Multi-Jurisdiction Compliance'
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
  slide.addText("Multi-Jurisdiction Compliance", {
    x: 0.5, y: 0.35, w: 9, h: 0.5,
    fontSize: 28, fontFace: "Arial",
    color: theme.secondary, bold: true
  });
  slide.addShape(pres.shapes.RECTANGLE, {
    x: 0.5, y: 0.92, w: 0.6, h: 0.05,
    fill: { color: theme.primary }
  });

  // Eyebrow
  slide.addText("REGULATORY COVERAGE", {
    x: 0.5, y: 0.99, w: 9, h: 0.18,
    fontSize: 9, fontFace: "Arial",
    color: theme.primary, bold: true, charSpacing: 3
  });

  // 2x2 jurisdiction cards
  const jurisdictions = [
    {
      code: "HK", regulator: "HKMA",
      framework: "AMLO + HKMA Guideline CR-G-1 + PDPO",
      points: [
        "CDD/EDD rule pack with HKID verification",
        "Annual review (6-mo for high-risk)",
        "6-year audit retention"
      ]
    },
    {
      code: "SG", regulator: "MAS",
      framework: "Notice 626 AML/CFT + PDPA + CDSA",
      points: [
        "CDD/EDD rule pack with NRIC/FIN",
        "Annual review (6-mo for high-risk)",
        "5-year audit retention"
      ]
    },
    {
      code: "UK", regulator: "FCA",
      framework: "MLR 2017 + FCA SYSC 6.3 + UK GDPR",
      points: [
        "CDD/EDD rule pack with NINO",
        "Annual review (6-mo for high-risk)",
        "5-year audit retention"
      ]
    },
    {
      code: "CH", regulator: "FINMA",
      framework: "AMLA + FINMA AMLO 2016 + FADP",
      points: [
        "Strict SoW, UBO capture",
        "Annual review (6-mo for high-risk)",
        "10-year audit retention"
      ]
    }
  ];

  const cardW = 4.4, cardH = 1.55;
  const positions = [
    { x: 0.5, y: 1.25 },
    { x: 5.1, y: 1.25 },
    { x: 0.5, y: 2.9 },
    { x: 5.1, y: 2.9 }
  ];

  jurisdictions.forEach((j, i) => {
    const pos = positions[i];
    // Card background
    slide.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x: pos.x, y: pos.y, w: cardW, h: cardH,
      fill: { color: theme.light },
      line: { color: theme.primary, width: 0.75 },
      rectRadius: 0.05
    });
    // Country code (large red)
    slide.addText(j.code, {
      x: pos.x + 0.2, y: pos.y + 0.1, w: 1.0, h: 0.55,
      fontSize: 28, fontFace: "Arial",
      color: theme.primary, bold: true
    });
    // Regulator name
    slide.addText(j.regulator, {
      x: pos.x + 1.2, y: pos.y + 0.18, w: 3.0, h: 0.4,
      fontSize: 18, fontFace: "Arial",
      color: theme.primary, bold: true
    });
    // Framework line
    slide.addText(j.framework, {
      x: pos.x + 0.25, y: pos.y + 0.7, w: cardW - 0.4, h: 0.28,
      fontSize: 10, fontFace: "Arial",
      color: theme.secondary, italic: true
    });
    // Highlights (bulleted)
    const bulletText = j.points.map(p => "•  " + p).join("\n");
    slide.addText(bulletText, {
      x: pos.x + 0.25, y: pos.y + 1.0, w: cardW - 0.4, h: 0.5,
      fontSize: 9.5, fontFace: "Arial",
      color: theme.secondary, paraSpaceAfter: 1
    });
  });

  // Bottom compliance bar
  slide.addShape(pres.shapes.RECTANGLE, {
    x: 0.5, y: 4.65, w: 9, h: 0.35,
    fill: { color: theme.primary }
  });
  slide.addText("Wolfsberg Group KYC Standards   •   FATF 40 Recommendations   •   7-year audit retention", {
    x: 0.5, y: 4.65, w: 9, h: 0.35,
    fontSize: 11, fontFace: "Arial",
    color: "FFFFFF", bold: true,
    align: "center", valign: "middle"
  });

  pageBadge(slide, pres, theme, "11");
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
  pres.writeFile({ fileName: "slide-11-preview.pptx" });
}

module.exports = { createSlide, slideConfig };
