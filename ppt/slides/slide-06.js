// slide-06.js — The Three-Stage Approval Flow
const pptxgen = require("pptxgenjs");

const slideConfig = {
  type: 'content',
  index: 6,
  title: "The Three-Stage Approval Flow"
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
  slide.addText("The Three-Stage Approval Flow", {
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
  slide.addText("From new client to onboarded — three gated stages, one approval pipeline", {
    x: 0.5, y: 1.4, w: 9, h: 0.35,
    fontSize: 12, fontFace: "Arial",
    color: "666666", italic: true
  });

  // ----- Three large red stage boxes -----
  const stages = [
    { acronym: "RM", role: "Relationship Manager", action: "Initiate + collect" },
    { acronym: "CLM", role: "Client Lifecycle Mgmt", action: "Verify + screen + rate" },
    { acronym: "CS", role: "Client Service", action: "Final approval + onboard" }
  ];
  const boxW = 2.7, boxH = 1.85;
  const boxY = 2.0;
  const boxXs = [0.5, 3.65, 6.8];

  stages.forEach((stage, i) => {
    const x = boxXs[i];
    // Filled red box
    slide.addShape(pres.shapes.RECTANGLE, {
      x, y: boxY, w: boxW, h: boxH,
      fill: { color: theme.primary }
    });
    // Big acronym
    slide.addText(stage.acronym, {
      x, y: boxY + 0.15, w: boxW, h: 0.85,
      fontSize: 44, fontFace: "Arial",
      color: "FFFFFF", bold: true,
      align: "center", valign: "middle"
    });
    // Role name
    slide.addText(stage.role, {
      x: x + 0.1, y: boxY + 1.05, w: boxW - 0.2, h: 0.35,
      fontSize: 12, fontFace: "Arial",
      color: "FFFFFF", bold: true,
      align: "center", valign: "middle"
    });
    // Action verb
    slide.addText(stage.action, {
      x: x + 0.1, y: boxY + 1.4, w: boxW - 0.2, h: 0.35,
      fontSize: 11, fontFace: "Arial",
      color: theme.light, italic: true,
      align: "center", valign: "middle"
    });
  });

  // Arrows between stages (secondary color so they read on white)
  const arrowY = boxY + boxH / 2;
  slide.addShape(pres.shapes.LINE, {
    x: 3.2, y: arrowY, w: 0.45, h: 0,
    line: { color: theme.secondary, width: 2.5, endArrowType: "triangle" }
  });
  slide.addShape(pres.shapes.LINE, {
    x: 6.35, y: arrowY, w: 0.45, h: 0,
    line: { color: theme.secondary, width: 2.5, endArrowType: "triangle" }
  });

  // ----- Thin timeline of states below the flow -----
  slide.addText("STATE TIMELINE", {
    x: 0.5, y: 4.05, w: 9, h: 0.25,
    fontSize: 9, fontFace: "Arial",
    color: theme.primary, bold: true, charSpacing: 3
  });

  // Timeline line
  slide.addShape(pres.shapes.LINE, {
    x: 0.9, y: 4.55, w: 7.2, h: 0,
    line: { color: theme.primary, width: 1.5 }
  });

  // 5 state dots + labels
  const states = ["DRAFT", "SUBMITTED", "CLM REVIEW", "CS REVIEW", "APPROVED"];
  const dotXs = [0.9, 2.7, 4.5, 6.3, 8.1];
  states.forEach((state, i) => {
    const cx = dotXs[i];
    slide.addShape(pres.shapes.OVAL, {
      x: cx - 0.09, y: 4.46, w: 0.18, h: 0.18,
      fill: { color: theme.primary }
    });
    slide.addText(state, {
      x: cx - 0.8, y: 4.72, w: 1.6, h: 0.3,
      fontSize: 9, fontFace: "Arial",
      color: theme.secondary, bold: true,
      align: "center"
    });
  });

  pageBadge(slide, pres, theme, "06");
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
  pres.writeFile({ fileName: "slide-06-preview.pptx" });
}

module.exports = { createSlide, slideConfig };
