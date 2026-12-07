// ---------- world ----------
const world = document.getElementById("world");
const cam = document.getElementById("cam");
const X0 = -1600, X1 = 6800;
const layers = {};

["sky", "skyline", "ground", "refl", "closed", "stallBack", "stallIn", "stallFront", "ppl", "shelter", "dark", "glow", "drips"].forEach((k) => (layers[k] = E("g", { id: "L_" + k }, world)));

// sky
const skyDusk = E("rect", { x: X0, y: -900, width: X1 - X0, height: 1720, fill: "url(#skyDusk)" }, layers.sky);
const skyNight = E("rect", { x: X0, y: -900, width: X1 - X0, height: 1720, fill: "url(#skyNight)", opacity: 0 }, layers.sky);
const skyDawn = E("rect", { x: X0, y: -900, width: X1 - X0, height: 1720, fill: "url(#skyDawn)", opacity: 0 }, layers.sky);
// stars for the night
const starG = E("g", { opacity: 0 }, layers.sky);
{ const r = rng(5); for (let i = 0; i < 90; i++) E("circle", { cx: X0 + r() * (X1 - X0), cy: -700 + r() * 900, r: 0.8 + r() * 1.3, fill: "#dfeaff", opacity: 0.25 + r() * 0.5 }, starG); }
// low rain clouds (dusk)
const cloudG = E("g", { opacity: 0.55 }, layers.sky);
{ const r = rng(9); for (let i = 0; i < 26; i++) E("ellipse", { cx: X0 + r() * (X1 - X0), cy: -200 + r() * 330, rx: 260 + r() * 340, ry: 40 + r() * 60, fill: "#1a2434", opacity: 0.35 }, cloudG); }

// skyline: two depth layers
const winLights = [];
function skyline(seed, base, hMin, hMax, color, winP, parent) {
  const r = rng(seed);
  let x = X0;
  while (x < X1) {
    const w = 90 + r() * 120, h = hMin + r() * (hMax - hMin);
    E("rect", { x, y: base - h, width: w, height: h + 40, fill: color }, parent);
    if (r() < 0.35) E("rect", { x: x + w * 0.4, y: base - h - 30, width: 6, height: 30, fill: color }, parent);
    for (let wy = base - h + 18; wy < base - 18; wy += 26)
      for (let wx = x + 10; wx < x + w - 14; wx += 22)
        if (r() < winP) { const el = E("rect", { x: wx, y: wy, width: 8, height: 12, fill: "#ffcf80", opacity: 0.55 }, parent); winLights.push(el); }
    x += w + 4 + r() * 10;
  }
}
skyline(21, 790, 160, 420, "#1d2938", 0.10, layers.skyline);
skyline(33, 800, 90, 260, "#0f1722", 0.14, layers.skyline);

// morning: haze over the skyline, sun and bright clouds (all driven by `dawn` in tick)
const hazeR = E("rect", { x: X0, y: 330, width: X1 - X0, height: 470, fill: "#dcebf0", opacity: 0 }, layers.skyline);
const sunG = E("g", { opacity: 0 }, layers.sky);
E("circle", { cx: 2250, cy: 210, r: 230, fill: "#fff2c4", opacity: 0.28 }, sunG);
E("circle", { cx: 2250, cy: 210, r: 120, fill: "#fff2c4", opacity: 0.45 }, sunG);
E("circle", { cx: 2250, cy: 210, r: 62, fill: "#fffbe8" }, sunG);
const dayCloudG = E("g", { opacity: 0 }, layers.sky);
{ const r = rng(77); for (let i = 0; i < 16; i++) { const cx = X0 + r() * (X1 - X0), cy = -80 + r() * 260, s = 0.7 + r() * 0.8; [[0, 0, 110], [90, 12, 80], [-85, 14, 75], [40, -22, 70]].forEach(([dx, dy, rx]) => E("ellipse", { cx: cx + dx * s, cy: cy + dy * s, rx: rx * s, ry: rx * s * 0.42, fill: "#ffffff", opacity: 0.85 }, dayCloudG)); } }

// ground
E("rect", { x: X0, y: GY, width: X1 - X0, height: 700, fill: "url(#road)" }, layers.ground);
const dayGround = E("rect", { x: X0, y: GY, width: X1 - X0, height: 700, fill: "#c9b79a", opacity: 0 }, layers.ground);
E("rect", { x: X0, y: GY, width: X1 - X0, height: 62, fill: "#3b4658" }, layers.ground);
E("rect", { x: X0, y: GY + 58, width: X1 - X0, height: 6, fill: "#222b38" }, layers.ground);
{ const r = rng(77); for (let i = 0; i < 70; i++) { const px = X0 + r() * (X1 - X0), py = GY + 120 + r() * 420; E("ellipse", { cx: px, cy: py, rx: 40 + r() * 120, ry: 5 + r() * 12, fill: "#6e86a3", opacity: 0.10 + r() * 0.12 }, layers.ground); } }
const wetShine = E("rect", { x: X0, y: GY + 62, width: X1 - X0, height: 400, fill: "#7a93b3", opacity: 0.0 }, layers.ground);

// ---------- stalls ----------
const stalls = {};
function makeStall(id, x0, w, o) {
  const back = E("g", { transform: `translate(${x0},0)` }, layers.stallBack);
  const inn = E("g", { transform: `translate(${x0},0)` }, layers.stallIn);
  const front = E("g", { transform: `translate(${x0},0)` }, layers.stallFront);
  E("rect", { x: 0, y: 440, width: w, height: 360, fill: "#2b1d16" }, back);
  for (let i = 0; i < 10; i++) E("rect", { x: i * (w / 10), y: 440, width: 2, height: 360, fill: "#1c120d", opacity: 0.8 }, back);
  // interior warm wash
  const wash = E("ellipse", { cx: w * 0.5, cy: 600, rx: w * 0.62, ry: 230, fill: "url(#gWarm)", opacity: 0.8 }, back);
  // shelves + jars
  const r = rng(o.seed);
  const jarCols = ["#d9a04a", "#b8493a", "#e8d8a8", "#7a9a6a", "#c9783a", "#e0b080"];
  for (let row = 0; row < 2; row++) {
    const sy = 520 + row * 92;
    E("rect", { x: 24, y: sy, width: w - 48, height: 8, fill: "#4b3626" }, back);
    for (let jx = 36; jx < w - 70; jx += 44 + r() * 14) {
      const jh = 36 + r() * 24, c = jarCols[Math.floor(r() * jarCols.length)];
      E("rect", { x: jx, y: sy - jh, width: 32, height: jh, rx: 5, fill: c, opacity: 0.92 }, back);
      E("rect", { x: jx + 2, y: sy - jh - 6, width: 28, height: 7, rx: 2, fill: "#3a2a1e" }, back);
    }
  }
  // wall clock
  const clockX = w - 80, clockY = 480;
  E("circle", { cx: clockX, cy: clockY, r: 27, fill: "#efe6d2", stroke: "#3a2a1e", "stroke-width": 5 }, back);
  const clockH = E("path", { d: `M${clockX},${clockY} L${clockX},${clockY - 17}`, stroke: "#2a1d16", "stroke-width": 3, "stroke-linecap": "round" }, back);
  const clockM = E("path", { d: `M${clockX},${clockY} L${clockX + 14},${clockY + 4}`, stroke: "#2a1d16", "stroke-width": 2.4, "stroke-linecap": "round" }, back);
  // dim overlay inside the stall
  const dim = E("rect", { x: 0, y: 440, width: w, height: 360, fill: "#05080f", opacity: 0 }, inn);
  // stove + kettle spot
  E("rect", { x: 70, y: 676, width: 92, height: 14, rx: 3, fill: "#222" }, front);
  // counter
  E("rect", { x: -12, y: 690, width: w + 24, height: 112, fill: "#6a4630" }, front);
  for (let i = 0; i < 7; i++) E("rect", { x: -12 + i * ((w + 24) / 7), y: 696, width: 2, height: 100, fill: "#4a2f1e", opacity: 0.8 }, front);
  E("rect", { x: -14, y: 682, width: w + 28, height: 14, rx: 3, fill: "#9c6f48" }, front);
  E("rect", { x: -14, y: 782, width: w + 28, height: 18, fill: "#3e281a" }, front);
  // posts
  E("rect", { x: -16, y: 392, width: 24, height: 410, fill: "#3b2818" }, front);
  E("rect", { x: w - 8, y: 392, width: 24, height: 410, fill: "#3b2818" }, front);
  // tin roof
  E("path", { d: `M${-58},448 L${w + 58},448 L${w + 34},378 L${-34},378 Z`, fill: "#5a6168" }, front);
  for (let i = 0; i < 20; i++) E("path", { d: `M${-50 + i * ((w + 100) / 20)},448 L${-26 + i * ((w + 52) / 20)},380`, stroke: "#3c4249", "stroke-width": 3, opacity: 0.7 }, front);
  E("rect", { x: -60, y: 446, width: w + 120, height: 9, fill: "#2a2f35" }, front);
  // sign board with Bengali "চা"
  E("path", { d: `M${w / 2 - 70},458 L${w / 2 - 70},470 M${w / 2 + 70},458 L${w / 2 + 70},470`, stroke: "#2a1d16", "stroke-width": 3 }, front);
  E("rect", { x: w / 2 - 82, y: 468, width: 164, height: 64, rx: 6, fill: o.sign }, front);
  E("rect", { x: w / 2 - 78, y: 472, width: 156, height: 56, rx: 4, fill: "none", stroke: "#2a1d16", "stroke-width": 2, opacity: 0.6 }, front);
  const tx = E("text", { x: w / 2, y: 518, "text-anchor": "middle", "font-size": 54, fill: "#120b07", class: "bn", "data-layout-ignore": "true" }, front);
  tx.textContent = "চা";
  // bulbs along the roof edge
  const bulbs = [];
  for (let i = 0; i < 5; i++) {
    const bx = 30 + i * ((w - 60) / 4);
    E("path", { d: `M${bx},456 L${bx},470`, stroke: "#222", "stroke-width": 2 }, front);
    const b = E("circle", { cx: bx, cy: 476, r: 8, fill: "#ffe9b0" }, front);
    bulbs.push({ el: b, x: x0 + bx, y: 476 });
  }
  // glow layer entries (screen-ish soft lights)
  const glowEls = bulbs.map((b) => E("circle", { cx: b.x, cy: b.y + 6, r: 90, fill: "url(#gWarm)", opacity: 0 }, layers.glow));
  const interiorGlow = E("ellipse", { cx: x0 + w / 2, cy: 620, rx: w * 0.8, ry: 280, fill: "url(#gWarm)", opacity: 0 }, layers.glow);
  // reflection on wet road
  const refl = E("rect", { x: x0 - 20, y: GY + 62, width: w + 40, height: 230, fill: "url(#reflWarm)", opacity: 0 }, layers.refl);
  // eave drips
  const drips = [];
  for (let i = 0; i < 9; i++) drips.push(E("ellipse", { cx: x0 - 40 + i * ((w + 80) / 8), cy: 460, rx: 2.2, ry: 4.5, fill: "#bcd2ea", opacity: 0 }, layers.drips));
  const st = { id, x0, w, back, inn, front, wash, dim, glowEls, interiorGlow, refl, drips, bulbs, clockH, clockM, clockX, clockY, cup: null };
  stalls[id] = st;
  return st;
}
const L = makeStall("L", 1500, 520, { seed: 4, sign: "#b9a077" });
const R = makeStall("R", 2060, 520, { seed: 11, sign: "#d9b66a" });

// kettle (moves during pouring) + cup on the left counter, steam
const kettle = E("g", {}, layers.stallFront);
E("path", { d: "M-24,0 Q-26,-32 -10,-44 L10,-44 Q26,-32 24,0 Z", fill: "#a8afb7" }, kettle);
E("path", { d: "M22,-26 Q44,-34 52,-52 L56,-48 Q48,-24 24,-14 Z", fill: "#a8afb7" }, kettle);
E("path", { d: "M-22,-36 Q-44,-38 -38,-12", fill: "none", stroke: "#4a4f55", "stroke-width": 5, "stroke-linecap": "round" }, kettle);
E("rect", { x: -8, y: -52, width: 16, height: 9, rx: 3, fill: "#6d747c" }, kettle);
const pourStream = E("path", { d: "", stroke: "#c98a4b", "stroke-width": 4, fill: "none", "stroke-linecap": "round", opacity: 0 }, layers.stallFront);
const cup = E("g", {}, layers.stallFront);
E("path", { d: "M-15,-24 L15,-24 L12,0 Q0,5 -12,0 Z", fill: "#f4ead6" }, cup);
E("rect", { x: -13, y: -23, width: 26, height: 5, rx: 2, fill: "#b9733a" }, cup);
E("path", { d: "M14,-18 Q26,-16 22,-6", stroke: "#f4ead6", "stroke-width": 3.4, fill: "none", "stroke-linecap": "round" }, cup);
const steamKettle = makeSteam(layers.stallFront, 3);
const steamCup = makeSteam(layers.stallFront, 3);

// ---------- closed shops (night row) ----------
const closedShops = [];
{
  const defs = [
    { x: 40, sign: "#6c8aa0", seat: true },
    { x: 380, sign: "#9a6f6f", seat: false },
    { x: 720, sign: "#7f9a74", seat: true },
    { x: 1060, sign: "#8c7ba0", seat: true },
  ];
  defs.forEach((d, i) => {
    const w = 300, gx = d.x;
    const g = E("g", { transform: `translate(${gx},0)` }, layers.closed);
    E("rect", { x: 0, y: 470, width: w, height: 330, fill: "#16202c" }, g);
    E("rect", { x: -10, y: 440, width: w + 20, height: 40, fill: d.sign }, g);
    E("rect", { x: -10, y: 440, width: w + 20, height: 40, fill: "#05080f", opacity: 0.35 }, g);
    // shutter, half-raised
    const lift = d.seat ? 150 : 0;
    E("rect", { x: 14, y: 480, width: w - 28, height: 320 - lift, fill: "#3b4552" }, g);
    for (let s = 0; s < 14; s++) E("rect", { x: 14, y: 480 + s * 24, width: w - 28, height: 3, fill: "#262e38" }, g);
    // dim interior in the gap
    if (d.seat) {
      E("rect", { x: 14, y: 480 + 320 - lift, width: w - 28, height: lift, fill: "#0b1119" }, g);
      closedShops.push({ x: gx + w * 0.5, glow: E("circle", { cx: gx + w * 0.5 + 18, cy: 700, r: 62, fill: "url(#gCool)", opacity: 0 }, layers.glow), phase: i * 1.3 });
    }
    E("rect", { x: -12, y: 792, width: w + 24, height: 10, fill: "#0d131c" }, g);
  });
}
// silhouettes of lone, waiting owners (seated, back to the street, phone glow)
const lonely = [];
closedShops.forEach((cs, i) => {
  const p = makePerson(layers.closed, { shirt: ["#3a4a64", "#4a3a54", "#34524a"][i % 3], pants: "#141a24", skin: "#8d6446", hair: "#0e0c0a", rim: 0 });
  lonely.push({ p, x: cs.x, cs });
});

// ---------- shelter, lamp post ----------
{
  const s = layers.shelter;
  E("rect", { x: 2890, y: 540, width: 12, height: 262, fill: "#2a323d" }, s);
  E("rect", { x: 3190, y: 540, width: 12, height: 262, fill: "#2a323d" }, s);
  E("path", { d: "M2850,548 L3240,548 L3220,500 L2870,500 Z", fill: "#38424f" }, s);
  E("rect", { x: 2850, y: 546, width: 390, height: 8, fill: "#1e252e" }, s);
  E("rect", { x: 2930, y: 735, width: 220, height: 12, rx: 4, fill: "#4a3828" }, s);
  E("rect", { x: 2944, y: 747, width: 8, height: 54, fill: "#2a2018" }, s);
  E("rect", { x: 3128, y: 747, width: 8, height: 54, fill: "#2a2018" }, s);
  // lamp post
  E("rect", { x: 3352, y: 360, width: 10, height: 442, fill: "#1f2630" }, s);
  E("path", { d: "M3357,366 Q3357,340 3390,338", stroke: "#1f2630", "stroke-width": 8, fill: "none" }, s);
  E("ellipse", { cx: 3394, cy: 344, rx: 22, ry: 9, fill: "#cfe0f0" }, s);
}
const lampGlow = E("circle", { cx: 3394, cy: 352, r: 150, fill: "url(#gCool)", opacity: 0.35 }, layers.glow);

layers.refl.setAttribute("filter", "url(#blur14)");
