// 42Star.ai — product registry
const PRODUCTS = [
  // ─── 桌面端 ─────────────────────────────────────────────────────
  {
    id: "clawlego", code: "CL-01", plane: "desktop", form: "desktop",
    name: "ClawLego",
    stat: "macOS · U 盘便携版 · local-first",
    coord: { x: 34, y: 42 },
  },
  // ─── 手机端 ─────────────────────────────────────────────────────
  {
    id: "lumi", code: "LM-01", plane: "mobile", form: "mobile",
    name: "Lumi",
    stat: "iPhone · one account",
    coord: { x: 66, y: 58 },
  },
];

const PLANES = {
  desktop: { label: "Desktop", hue: "var(--cyan)",  code: "D" },
  mobile:  { label: "Mobile",  hue: "var(--amber)", code: "M" },
};

window.PRODUCTS = PRODUCTS;
window.PLANES = PLANES;
