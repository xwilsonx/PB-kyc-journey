// slide-01.js — Cover
const pptxgen = require("pptxgenjs");

const slideConfig = {
  type: 'cover',
  index: 1,
  title: 'KYC Approval Workflow'
};

function createSlide(pres, theme) {
  const slide = pres.addSlide();
  slide.background = { color: theme.bg };

  // Top red brand band
  slide.addShape(pres.shapes.RECTANGLE, {
    x: 0, y: 0, w: 10, h: 0.5,
    fill: { color: theme.primary }
  });
  slide.addText("HSBC  |  PRIVATE BANK", {
    x: 0.5, y: 0, w: 9, h: 0.5,
    fontSize: 12, fontFace: "Arial",
    color: "FFFFFF", bold: true, charSpacing: 4,
    align: "left", valign: "middle"
  });

  // Left red accent column
  slide.addShape(pres.shapes.RECTANGLE, {
    x: 0, y: 0.5, w: 0.35, h: 5.125,
    fill: { color: theme.primary }
  });

  // Eyebrow / category label
  slide.addText("PRODUCT FOLDER  |  v0.1  |  JUNE 2026", {
    x: 0.8, y: 1.6, w: 8.5, h: 0.3,
    fontSize: 11, fontFace: "Arial",
    color: theme.primary, bold: true, charSpacing: 3
  });

  // Main title
  slide.addText("KYC Approval Workflow", {
    x: 0.8, y: 2.0, w: 8.5, h: 1.0,
    fontSize: 48, fontFace: "Arial",
    color: theme.secondary, bold: true
  });

  // Subtitle
  slide.addText("Digitising end-to-end client onboarding for Private Bank", {
    x: 0.8, y: 3.05, w: 8.5, h: 0.5,
    fontSize: 20, fontFace: "Arial",
    color: theme.primary
  });

  // Three-stage tagline
  slide.addText("Relationship Manager  →  Client Lifecycle Management  →  Client Service", {
    x: 0.8, y: 3.65, w: 8.5, h: 0.4,
    fontSize: 13, fontFace: "Arial",
    color: "666666", italic: true
  });

  // Bottom red bar with metadata
  slide.addShape(pres.shapes.RECTANGLE, {
    x: 0, y: 5.1, w: 10, h: 0.525,
    fill: { color: theme.primary }
  });
  slide.addText("PREPARED FOR THE PRIVATE BANKING STEERING COMMITTEE", {
    x: 0.5, y: 5.1, w: 6, h: 0.525,
    fontSize: 9, fontFace: "Arial",
    color: "FFFFFF", bold: true, charSpacing: 3,
    align: "left", valign: "middle"
  });
  slide.addText("Owner: Product — PB Onboarding", {
    x: 5, y: 5.1, w: 4.5, h: 0.525,
    fontSize: 9, fontFace: "Arial",
    color: "FFFFFF",
    align: "right", valign: "middle"
  });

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
  pres.writeFile({ fileName: "slide-01-preview.pptx" });
}

module.exports = { createSlide, slideConfig };
