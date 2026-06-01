// slide-04.js — Today's Pain Points & The Business Case
const pptxgen = require("pptxgenjs");

const slideConfig = {
  type: 'content',
  index: 4,
  title: "Today's Pain Points & The Business Case"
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
  slide.addText("Today's Pain Points & The Business Case", {
    x: 0.5, y: 0.35, w: 9, h: 0.5,
    fontSize: 28, fontFace: "Arial",
    color: theme.secondary, bold: true
  });
  // Red accent line
  slide.addShape(pres.shapes.RECTANGLE, {
    x: 0.5, y: 0.92, w: 0.6, h: 0.05,
    fill: { color: theme.primary }
  });

  // Eyebrow
  slide.addText("THE CHALLENGE", {
    x: 0.5, y: 1.05, w: 9, h: 0.3,
    fontSize: 10, fontFace: "Arial",
    color: theme.primary, bold: true, charSpacing: 3
  });

  // ----- Top row: 3 large pain-point cards -----
  const painCards = [
    {
      heading: "Long cycle times",
      stat: "14–28d",
      sub: "to onboard a client today,\nvs 5–7d industry benchmark"
    },
    {
      heading: "High rework",
      stat: "30%",
      sub: "of cases bounce back due to\nmissing or incomplete data"
    },
    {
      heading: "Audit pain",
      stat: "2 wks",
      sub: "to gather evidence today\nfor a single regulator request"
    }
  ];

  const cardW = 2.9, cardH = 2.05;
  const cardY = 1.45;
  const cardXs = [0.5, 3.55, 6.6];

  painCards.forEach((card, i) => {
    const x = cardXs[i];
    slide.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x, y: cardY, w: cardW, h: cardH,
      fill: { color: theme.light },
      line: { color: theme.primary, width: 0.75 },
      rectRadius: 0.08
    });
    slide.addText(card.heading, {
      x: x + 0.2, y: cardY + 0.15, w: cardW - 0.4, h: 0.35,
      fontSize: 13, fontFace: "Arial",
      color: theme.accent, bold: true, charSpacing: 1
    });
    slide.addText(card.stat, {
      x: x + 0.2, y: cardY + 0.55, w: cardW - 0.4, h: 0.85,
      fontSize: 40, fontFace: "Arial",
      color: theme.primary, bold: true,
      align: "left", valign: "middle"
    });
    slide.addText(card.sub, {
      x: x + 0.2, y: cardY + 1.45, w: cardW - 0.4, h: 0.55,
      fontSize: 10, fontFace: "Arial",
      color: theme.secondary
    });
  });

  // ----- Bottom strip: 12-month targets -----
  slide.addText("12-MONTH TARGETS", {
    x: 0.5, y: 3.7, w: 4.5, h: 0.28,
    fontSize: 10, fontFace: "Arial",
    color: theme.primary, bold: true, charSpacing: 3
  });
  // Thin divider line under the eyebrow, full width
  slide.addShape(pres.shapes.LINE, {
    x: 0.5, y: 4.0, w: 9, h: 0,
    line: { color: "E5E5E5", width: 0.75 }
  });

  const kpis = [
    { num: "5–7d", label: "Onboarding cycle" },
    { num: "<5%", label: "Rework rate" },
    { num: "95%", label: "Periodic on-time" },
    { num: "<1h", label: "Audit evidence" }
  ];
  const kpiW = 2.1, kpiH = 0.85;
  const kpiY = 4.15;
  const kpiXs = [0.5, 2.75, 5.0, 7.25];

  kpis.forEach((kpi, i) => {
    const x = kpiXs[i];
    slide.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x, y: kpiY, w: kpiW, h: kpiH,
      fill: { color: theme.bg },
      line: { color: theme.primary, width: 0.5 },
      rectRadius: 0.05
    });
    slide.addText(kpi.num, {
      x: x + 0.15, y: kpiY + 0.05, w: kpiW - 0.3, h: 0.45,
      fontSize: 22, fontFace: "Arial",
      color: theme.primary, bold: true,
      align: "left", valign: "middle"
    });
    slide.addText(kpi.label, {
      x: x + 0.15, y: kpiY + 0.5, w: kpiW - 0.3, h: 0.3,
      fontSize: 9, fontFace: "Arial",
      color: theme.secondary
    });
  });

  pageBadge(slide, pres, theme, "04");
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
  pres.writeFile({ fileName: "slide-04-preview.pptx" });
}

module.exports = { createSlide, slideConfig };
