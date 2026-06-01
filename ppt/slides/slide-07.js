// slide-07.js — What Each Stage Does
const pptxgen = require("pptxgenjs");

const slideConfig = {
  type: 'content',
  index: 7,
  title: "What Each Stage Does"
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
  slide.addText("What Each Stage Does", {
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

  // ----- 3 tall column cards, each with badge / name / goal / activities -----
  const cols = [
    {
      num: "1",
      title: "Relationship Manager",
      goal: "Collect complete CDD and submit",
      activities: [
        "Initiate case",
        "Complete CDD form",
        "Upload required docs",
        "Submit to CLM"
      ]
    },
    {
      num: "2",
      title: "Client Lifecycle Mgmt",
      goal: "Verify identity, screen, risk-rate",
      activities: [
        "Auto-screening (sanctions / PEP)",
        "Verify identity & documents",
        "Disposition any matches",
        "Risk-rate & decide"
      ]
    },
    {
      num: "3",
      title: "Client Service",
      goal: "Final compliance check & onboard",
      activities: [
        "Verify regulatory forms",
        "Final sanity check",
        "Approve or return",
        "Trigger onboarding"
      ]
    }
  ];

  const colW = 2.95;
  const colH = 3.5;
  const colY = 1.45;
  const colXs = [0.5, 3.525, 6.55];

  cols.forEach((col, i) => {
    const x = colXs[i];

    // Column outline
    slide.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x, y: colY, w: colW, h: colH,
      fill: { color: theme.light },
      line: { color: theme.primary, width: 0.75 },
      rectRadius: 0.08
    });

    // Circle stage badge at top
    const badgeW = 0.7;
    const badgeX = x + (colW - badgeW) / 2;
    const badgeY = colY + 0.22;
    slide.addShape(pres.shapes.OVAL, {
      x: badgeX, y: badgeY, w: badgeW, h: badgeW,
      fill: { color: theme.primary }
    });
    slide.addText(col.num, {
      x: badgeX, y: badgeY, w: badgeW, h: badgeW,
      fontSize: 28, fontFace: "Arial",
      color: "FFFFFF", bold: true,
      align: "center", valign: "middle"
    });

    // Stage name
    slide.addText(col.title, {
      x: x + 0.15, y: colY + 1.05, w: colW - 0.3, h: 0.4,
      fontSize: 15, fontFace: "Arial",
      color: theme.secondary, bold: true,
      align: "center", valign: "middle"
    });

    // Goal (italic)
    slide.addText(col.goal, {
      x: x + 0.2, y: colY + 1.5, w: colW - 0.4, h: 0.45,
      fontSize: 11, fontFace: "Arial",
      color: theme.accent, italic: true,
      align: "center", valign: "top"
    });

    // Thin divider above activities
    slide.addShape(pres.shapes.LINE, {
      x: x + 0.4, y: colY + 2.05, w: colW - 0.8, h: 0,
      line: { color: theme.primary, width: 0.5 }
    });

    // Activity bullets
    const items = col.activities.map(a => ({
      text: a,
      options: { bullet: { code: "25A0" } }
    }));
    slide.addText(items, {
      x: x + 0.3, y: colY + 2.2, w: colW - 0.5, h: 1.25,
      fontSize: 11, fontFace: "Arial",
      color: theme.secondary,
      paraSpaceBefore: 4,
      valign: "top"
    });
  });

  pageBadge(slide, pres, theme, "07");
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
  pres.writeFile({ fileName: "slide-07-preview.pptx" });
}

module.exports = { createSlide, slideConfig };
