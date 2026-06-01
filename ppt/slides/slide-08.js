// slide-08.js — User Roles & Personas
const pptxgen = require("pptxgenjs");

const slideConfig = {
  type: 'content',
  index: 8,
  title: "User Roles & Personas"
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
  slide.addText("User Roles & Personas", {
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

  // ----- 6 role cards in a 3 × 2 grid with primary LEFT BORDER bar -----
  const roles = [
    {
      name: "Relationship Manager",
      desc: "Initiates KYC; primary client owner. Collects CDD data and submits to CLM.",
      persona: "Mei Lin · Hong Kong"
    },
    {
      name: "CLM Officer",
      desc: "Reviews CDD, runs screening, dispositions matches and assigns risk rating.",
      persona: "David Chen · Singapore"
    },
    {
      name: "CLM Team Lead",
      desc: "Second-line review on escalations; owns team SLA and quality outcomes.",
      persona: "Priya Sharma · London"
    },
    {
      name: "CS Officer",
      desc: "Final compliance check and downstream onboarding handoff.",
      persona: "Ahmad Rahman · Dubai"
    },
    {
      name: "Compliance",
      desc: "Owns rule packs, monitors portfolio risk and signs off on high-risk cases.",
      persona: "Sarah Williams · New York"
    },
    {
      name: "Internal Audit",
      desc: "Tests controls, traces evidence, reports findings to the Audit Committee.",
      persona: "James O'Brien · Hong Kong"
    }
  ];

  const cardW = 2.9, cardH = 1.7;
  const colXs = [0.5, 3.55, 6.6];
  const rowYs = [1.45, 3.25];

  roles.forEach((role, i) => {
    const x = colXs[i % 3];
    const y = rowYs[Math.floor(i / 3)];

    // Card body (light fill, faint border)
    slide.addShape(pres.shapes.RECTANGLE, {
      x, y, w: cardW, h: cardH,
      fill: { color: theme.light },
      line: { color: "E5E5E5", width: 0.5 }
    });
    // Left primary accent bar
    slide.addShape(pres.shapes.RECTANGLE, {
      x, y, w: 0.1, h: cardH,
      fill: { color: theme.primary }
    });

    // Role name
    slide.addText(role.name, {
      x: x + 0.28, y: y + 0.18, w: cardW - 0.4, h: 0.4,
      fontSize: 14, fontFace: "Arial",
      color: theme.secondary, bold: true
    });
    // Short red underline under role name
    slide.addShape(pres.shapes.RECTANGLE, {
      x: x + 0.28, y: y + 0.6, w: 0.35, h: 0.03,
      fill: { color: theme.primary }
    });
    // Description
    slide.addText(role.desc, {
      x: x + 0.28, y: y + 0.72, w: cardW - 0.4, h: 0.6,
      fontSize: 10, fontFace: "Arial",
      color: theme.secondary
    });
    // Persona line at bottom
    slide.addText(role.persona, {
      x: x + 0.28, y: y + 1.32, w: cardW - 0.4, h: 0.3,
      fontSize: 10, fontFace: "Arial",
      color: theme.accent, italic: true, bold: true
    });
  });

  pageBadge(slide, pres, theme, "08");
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
  pres.writeFile({ fileName: "slide-08-preview.pptx" });
}

module.exports = { createSlide, slideConfig };
