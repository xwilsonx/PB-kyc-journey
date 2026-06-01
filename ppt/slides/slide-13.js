// slide-13.js — Section Divider 04: Delivery & Success
const pptxgen = require("pptxgenjs");

const slideConfig = {
  type: 'section-divider',
  index: 13,
  title: 'Section 04 — Delivery & Success'
};

function pageBadge(slide, pres, theme, num) {
  slide.addShape(pres.shapes.OVAL, {
    x: 9.3, y: 5.1, w: 0.4, h: 0.4,
    fill: { color: "FFFFFF" },
    line: { color: "FFFFFF", width: 0.5 }
  });
  slide.addText(num, {
    x: 9.3, y: 5.1, w: 0.4, h: 0.4,
    fontSize: 11, fontFace: "Arial",
    color: theme.primary, bold: true,
    align: "center", valign: "middle"
  });
}

function createSlide(pres, theme) {
  const slide = pres.addSlide();
  slide.background = { color: theme.primary };

  slide.addText("HSBC PRIVATE BANK", {
    x: 0.5, y: 0.35, w: 9, h: 0.3,
    fontSize: 9, fontFace: "Arial",
    color: "FFFFFF", bold: true, charSpacing: 4,
    align: "left", valign: "middle"
  });

  slide.addShape(pres.shapes.RECTANGLE, {
    x: 0.5, y: 0.72, w: 0.6, h: 0.04,
    fill: { color: "FFFFFF" }
  });

  slide.addText("04", {
    x: 0.5, y: 0.9, w: 4, h: 2.4,
    fontSize: 140, fontFace: "Arial",
    color: "FFFFFF", bold: true,
    align: "left", valign: "middle"
  });

  slide.addText("Delivery & Success", {
    x: 0.5, y: 3.1, w: 9, h: 0.8,
    fontSize: 54, fontFace: "Arial",
    color: "FFFFFF", bold: true,
    align: "left", valign: "middle"
  });

  slide.addText("A pragmatic 15-month plan, the metrics that prove success, and the decisions still on the table", {
    x: 0.5, y: 3.95, w: 9, h: 0.5,
    fontSize: 14, fontFace: "Arial",
    color: "FFFFFF", italic: true,
    align: "left", valign: "top"
  });

  slide.addShape(pres.shapes.RECTANGLE, {
    x: 0.5, y: 5.3, w: 2.5, h: 0.03,
    fill: { color: "FFFFFF" }
  });

  pageBadge(slide, pres, theme, "13");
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
  pres.writeFile({ fileName: "slide-13-preview.pptx" });
}

module.exports = { createSlide, slideConfig };
