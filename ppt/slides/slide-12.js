// slide-12.js — System Architecture at a Glance
const pptxgen = require("pptxgenjs");

const slideConfig = {
  type: 'content',
  index: 12,
  title: 'System Architecture at a Glance'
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
  slide.addText("System Architecture at a Glance", {
    x: 0.5, y: 0.35, w: 9, h: 0.5,
    fontSize: 28, fontFace: "Arial",
    color: theme.secondary, bold: true
  });
  slide.addShape(pres.shapes.RECTANGLE, {
    x: 0.5, y: 0.92, w: 0.6, h: 0.05,
    fill: { color: theme.primary }
  });

  // Eyebrow
  slide.addText("PLATFORM", {
    x: 0.5, y: 0.99, w: 9, h: 0.18,
    fontSize: 9, fontFace: "Arial",
    color: theme.primary, bold: true, charSpacing: 3
  });

  // Layered architecture: 4 horizontal bands
  const layers = [
    { name: "CLIENT",          y: 1.25, h: 0.55, content: "Web Browser  (RM, CLM, CS, Compliance)" },
    { name: "EDGE",            y: 1.9,  h: 0.55, content: "WAF  •  API Gateway  (Kong / Apigee)" },
    { name: "APPLICATION  (K8s)", y: 2.55, h: 0.95, content: "Core API  •  Workflow  •  Screening  •  Notifications  •  Reporting" },
    { name: "DATA",            y: 3.6,  h: 0.95, content: "PostgreSQL  •  Redis  •  S3 (encrypted)  •  WORM audit log" }
  ];

  layers.forEach(layer => {
    // Primary label band (left)
    slide.addShape(pres.shapes.RECTANGLE, {
      x: 0.5, y: layer.y, w: 1.4, h: layer.h,
      fill: { color: theme.primary }
    });
    slide.addText(layer.name, {
      x: 0.5, y: layer.y, w: 1.4, h: layer.h,
      fontSize: 10, fontFace: "Arial",
      color: "FFFFFF", bold: true, charSpacing: 1,
      align: "center", valign: "middle"
    });
    // Light content band (right)
    slide.addShape(pres.shapes.RECTANGLE, {
      x: 1.95, y: layer.y, w: 5.6, h: layer.h,
      fill: { color: theme.light },
      line: { color: theme.primary, width: 0.5 }
    });
    slide.addText(layer.content, {
      x: 2.1, y: layer.y, w: 5.4, h: layer.h,
      fontSize: 12, fontFace: "Arial",
      color: theme.secondary,
      align: "left", valign: "middle"
    });
  });

  // External systems sidebar
  slide.addShape(pres.shapes.RECTANGLE, {
    x: 7.75, y: 1.25, w: 1.95, h: 3.3,
    fill: { color: theme.secondary }
  });
  // Sidebar header
  slide.addText("EXTERNAL", {
    x: 7.75, y: 1.3, w: 1.95, h: 0.3,
    fontSize: 10, fontFace: "Arial",
    color: "FFFFFF", bold: true, charSpacing: 1,
    align: "center", valign: "middle"
  });
  // Divider line
  slide.addShape(pres.shapes.LINE, {
    x: 7.95, y: 1.65, w: 1.55, h: 0,
    line: { color: "FFFFFF", width: 0.5 }
  });
  // External items
  const external = [
    "Salesforce CRM",
    "Screening Vendor",
    "DMS (OpenText)",
    "HSBC SSO / AD",
    "Email Gateway"
  ];
  external.forEach((item, i) => {
    slide.addText("•  " + item, {
      x: 7.85, y: 1.75 + i * 0.5, w: 1.75, h: 0.4,
      fontSize: 10, fontFace: "Arial",
      color: "FFFFFF",
      align: "left", valign: "middle"
    });
  });

  pageBadge(slide, pres, theme, "12");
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
  pres.writeFile({ fileName: "slide-12-preview.pptx" });
}

module.exports = { createSlide, slideConfig };
