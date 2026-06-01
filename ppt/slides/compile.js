// compile.js — HSBC Private Bank KYC Workflow deck
const pptxgen = require('pptxgenjs');
const pres = new pptxgen();
pres.layout = 'LAYOUT_16x9';

pres.title = 'HSBC Private Bank — KYC Approval Workflow';
pres.author = 'HSBC PB Onboarding';
pres.company = 'HSBC';
pres.subject = 'KYC workflow product overview';

// HSBC-inspired palette: iconic red + black/charcoal on white
const theme = {
  primary:   "DB0011", // HSBC Red — titles, hero, brand
  secondary: "1A1A1A", // Near-black — body text, headings
  accent:    "7A0010", // Deep red — callouts, badges
  light:     "F5E6E8", // Pale red — panels, soft fills
  bg:        "FFFFFF"  // White — slide background
};

const slideCount = 16;
for (let i = 1; i <= slideCount; i++) {
  const num = String(i).padStart(2, '0');
  const slideModule = require(`./slide-${num}.js`);
  slideModule.createSlide(pres, theme);
}

pres.writeFile({ fileName: './output/HSBC-PB-KYC-Workflow.pptx' })
  .then(name => console.log(`Wrote ${name}`));
