// 42Star.ai — product registry (42Star AI, Inc.)
const PRODUCTS = [
  {
    id: "clawlego", code: "CL-01", plane: "desktop", form: "desktop",
    name: "ClawLego",
    href: "https://clawlego.com/#download",
    external: true,
    coord: { x: 34, y: 42 },
  },
  {
    id: "lumi", code: "LM-01", plane: "mobile", form: "mobile",
    name: "Lumi",
    href: "#download",
    external: false,
    coord: { x: 66, y: 58 },
  },
];

const PLANES = {
  desktop: { label: "Desktop", hue: "var(--cyan)",  code: "D" },
  mobile:  { label: "Mobile",  hue: "var(--amber)", code: "M" },
};

const COMPANY = {
  legalName: "42Star AI, Inc.",
  jurisdiction: "Delaware Corporation · United States",
  address: "131 Continental Dr, Suite 305, Newark, DE 19713, United States",
  email: "support@42star.ai",
  copyrightYear: "2026",
};

window.PRODUCTS = PRODUCTS;
window.PLANES = PLANES;
window.COMPANY = COMPANY;
