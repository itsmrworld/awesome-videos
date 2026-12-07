// ---------- cast ----------
const SKIN = ["#b98258", "#a8714a", "#c48f66", "#9c6a46", "#b17a52"];
const SHIRT = ["#8a4b3c", "#3d5a80", "#6b8e5a", "#c9a24a", "#7a5c8e", "#b5654a", "#406d73", "#a34a5a", "#5b6a8a", "#8c7b4a", "#b0b8c4", "#7d4a2f"];
const pplLayer = layers.ppl;
const innPeople = E("g", {}, layers.stallIn);

// stools for the morning (appear in S07)
const stools = [1670, 1850, 1930].map((x) => {
  const g = E("g", { opacity: 0 }, pplLayer);
  E("rect", { x: x - 28, y: 764, width: 56, height: 9, rx: 3, fill: "#8a5a36" }, g);
  E("rect", { x: x - 22, y: 773, width: 6, height: 62, fill: "#5a3a22" }, g);
  E("rect", { x: x + 16, y: 773, width: 6, height: 62, fill: "#5a3a22" }, g);
  return { g, x };
});

const nar = makePerson(pplLayer, { shirt: "#2f425d", pants: "#18202e", skin: SKIN[0], hair: "#14100d", strap: "#6b4b2f", rim: 0.35 });
const chai = makePerson(innPeople, { shirt: "#e8e0cc", pants: "#2a2a30", skin: SKIN[1], cap: "#f2efe6", apron: "#7a4a2c", scarf: "#a9423a", rim: 0.55 });
const vendorR = makePerson(innPeople, { shirt: "#d8c9a0", pants: "#2a2a30", skin: SKIN[3], cap: "#e8e2d0", apron: "#4a5f7a", scarf: "#c9a24a", rim: 0.55 });
const lonePeople = lonely.map((l) => l.p);

// right-hand crowd
const crowdDefs = [
  [2092, 838, 1.02, "r"], [2152, 858, 1.06, "b"], [2216, 836, 1.0, "b"], [2288, 862, 1.04, "l"], [2346, 840, 1.03, "b"],
  [2412, 868, 1.07, "b"], [2472, 838, 1.0, "r"], [2532, 856, 1.05, "b"], [2590, 836, 1.02, "l"], [2644, 866, 1.06, "b"],
];
const rr = rng(101);
const crowd = crowdDefs.map((d, i) => {
  const hat = i % 5 === 2 ? "#f0ece0" : null;
  const p = makePerson(pplLayer, { shirt: SHIRT[i % SHIRT.length], pants: ["#1d2330", "#2b2f3a", "#3a3328"][i % 3], skin: SKIN[i % 5], hair: "#13100d", cap: hat, rim: 0.6 });
  return { p, x: d[0], y: d[1], sc: d[2], face: d[3], ph: rr() * 6.28, laugh: rr() * 6.28, cup: i % 3 === 0 };
});

// morning visitors
const visitDefs = [
  { seat: 0, t: 211, x: 1670, face: "r" },
  { seat: 1, t: 211, x: 1850, face: "l" },
  { t: 228.0, fx: 1180, x: 1405, y: 874, face: "r" },
  { t: 230.4, fx: 2380, x: 2034, y: 858, face: "l" },
  { t: 232.6, fx: 1160, x: 1472, y: 850, face: "r" },
  { t: 234.8, fx: 2400, x: 2002, y: 884, face: "l" },
  { t: 236.9, fx: 1200, x: 1542, y: 882, face: "r" },
  { t: 238.8, fx: 2420, x: 1760, y: 900, face: "b" },
];
const visitors = visitDefs.map((d, i) => ({
  d,
  p: makePerson(pplLayer, { shirt: SHIRT[(i * 5 + 3) % SHIRT.length], pants: ["#1d2330", "#2b2f3a", "#3a3328"][i % 3], skin: SKIN[(i + 2) % 5], hair: "#14100d", cap: i % 4 === 1 ? "#f0ece0" : null, rim: 0.6 }),
}));

// cloth for the wiping
const cloth = E("rect", { x: -26, y: -9, width: 52, height: 16, rx: 7, fill: "#cfd8e2", opacity: 0 }, layers.stallFront);

// morning props: lantern, price paper, TrendShip board
const lantern = E("g", {}, layers.stallFront);
E("path", { d: "M0,-34 L0,-10", stroke: "#20170f", "stroke-width": 3 }, lantern);
E("path", { d: "M-14,-10 L14,-10 L11,-2 L-11,-2 Z", fill: "#2a2018" }, lantern);
E("rect", { x: -12, y: -2, width: 24, height: 38, rx: 4, fill: "#ffd98a", opacity: 0.9 }, lantern);
E("path", { d: "M-13,-2 L-13,36 M13,-2 L13,36 M0,-2 L0,36", stroke: "#2a2018", "stroke-width": 2.4 }, lantern);
E("rect", { x: -13, y: 34, width: 26, height: 7, rx: 2, fill: "#2a2018" }, lantern);
const flame = E("ellipse", { cx: 0, cy: 18, rx: 5, ry: 10, fill: "#fff4cf" }, lantern);
const lanternGlow = E("circle", { cx: 1520, cy: 505, r: 170, fill: "url(#gWarm)", opacity: 0 }, layers.glow);

const paper = E("g", { opacity: 0, "data-layout-ignore": "true" }, layers.stallFront);
E("rect", { x: -34, y: -42, width: 68, height: 84, rx: 3, fill: "#f4ecd6" }, paper);
E("circle", { cx: 0, cy: -34, r: 4, fill: "#b9402e" }, paper);
const pt1 = E("text", { x: 0, y: -4, "text-anchor": "middle", "font-size": 28, fill: "#3a2a1e", class: "bn" }, paper); pt1.textContent = "চা";
const pt2 = E("text", { x: 0, y: 28, "text-anchor": "middle", "font-size": 24, fill: "#3a2a1e", class: "bn" }, paper); pt2.textContent = "১৫৳";

const board = E("g", { opacity: 0 }, layers.stallFront);
E("path", { d: "M-70,0 L-70,40 M70,0 L70,40", stroke: "#2a1d16", "stroke-width": 3 }, board);
E("rect", { x: -116, y: 38, width: 232, height: 124, rx: 8, fill: "#e8d8ae", stroke: "#6a4630", "stroke-width": 6 }, board);
E("image", { href: "assets/brand/trendship-logo-wordmark.png", x: -100, y: 62, width: 200, height: 80, style: "mix-blend-mode:multiply" }, board);
E("path", { d: "M84,0 L-4,0", stroke: "#3b2818", "stroke-width": 8, "stroke-linecap": "round" }, layers.stallFront);
const boardGlow = E("ellipse", { cx: 1400, cy: 560, rx: 190, ry: 130, fill: "url(#gWarm)", opacity: 0 }, layers.glow);

// ---------- screen-space: walls ----------
const wallsG = document.getElementById("walls");
const wallDim = E("rect", { x: 0, y: 0, width: 1920, height: 1080, fill: "#04070d", opacity: 0 }, wallsG);
const leak = E("ellipse", { cx: 960, cy: 600, rx: 520, ry: 560, fill: "url(#gGold)", opacity: 0 }, wallsG);
const wallRoot = E("g", { transform: "translate(960,150)", opacity: 0 }, wallsG);
const wallClip = E("clipPath", { id: "wallClip" }, wallRoot);
E("path", { d: "M-280,860 L-280,210 Q-280,0 0,0 Q280,0 280,210 L280,860 Z" }, wallClip);
const wallInner = E("g", { "clip-path": "url(#wallClip)" }, wallRoot);
const wallBack = E("path", { d: "M-280,860 L-280,210 Q-280,0 0,0 Q280,0 280,210 L280,860 Z", fill: "#1a2230" }, wallInner);
const bricks = [];
{
  const r = rng(404);
  const rows = 24, bh = 36.2, bw = 112;
  for (let ry = 0; ry < rows; ry++) {
    const off = ry % 2 ? -bw / 2 : 0;
    for (let bx = -300 + off; bx < 300; bx += bw) {
      const w = bw - 4, h = bh - 4, x = bx + 2, y = ry * bh + 2;
      const el = E("rect", { x, y, width: w, height: h, rx: 3, fill: "#3a4658" }, wallInner);
      bricks.push({ el, cx: x + w / 2, cy: y + h / 2, shade: (r() - 0.5) * 0.22, d: r(), vx: (r() - 0.5), rot: (r() - 0.5) });
    }
  }
}
const crackPts = [[0, 0], [-20, 96], [16, 196], [-28, 310], [22, 430], [-14, 548], [28, 662], [-8, 770], [0, 860]];
const crack = E("path", { d: "M" + crackPts.map((p) => p.join(",")).join(" L"), fill: "none", stroke: "#ffe3a0", "stroke-width": 7, "stroke-linecap": "round", "stroke-linejoin": "round" }, wallRoot);
const crackLen = 1000;
crack.setAttribute("stroke-dasharray", crackLen); crack.setAttribute("stroke-dashoffset", crackLen);
const numeral = E("text", { x: 0, y: 232, "text-anchor": "middle", "font-size": 200, fill: "#f3e6c8", class: "bn", opacity: 0 }, wallRoot);
const glyphG = E("g", { transform: "translate(0,560) scale(2.3)", opacity: 1 }, wallRoot);
const GLYPHS = [
  ["M0,90 L0,-84", "M0,-62 L72,-62 M72,-62 L58,-74 M72,-62 L58,-50", "M0,-22 L-72,-22 M-72,-22 L-58,-34 M-72,-22 L-58,-10", "M0,22 L62,22 M62,22 L48,10 M62,22 L48,34"],
  ["M-52,92 L-52,-66 Q0,-96 52,-66 L52,92 Z", "M-52,92 L52,92", "M-30,-26 A30,30 0 1 0 -29.9,-26", "M-30,-26 L-30,-46 M-30,-26 L-14,-18", "M34,30 A5,5 0 1 0 34.1,30"],
  ["M-78,0 L-32,-52 L72,-52 L72,52 L-32,52 Z", "M-42,0 A6,6 0 1 0 -41.9,0", "M0,-24 L50,-24", "M0,0 L50,0", "M0,24 L36,24", "M-86,72 L84,-70"],
  ["M0,56 C-86,-4 -54,-64 0,-26 C54,-64 86,-4 0,56 Z", "M74,44 L74,-50 M58,-34 L74,-50 L90,-34"],
  ["M-84,74 L-84,-18 L-98,-18 L-72,-70 L72,-70 L98,-18 L84,-18 L84,74 Z", "M-30,74 L-30,10 L30,10 L30,74", "M60,-28 A8,8 0 1 0 60.1,-28"],
  ["M-46,42 Q-46,-30 0,-52 Q46,-30 46,42 Z", "M-58,42 L58,42", "M0,-60 L0,-52", "M-12,54 A12,12 0 1 0 12,54", "M-68,-22 Q-76,0 -68,22", "M68,-22 Q76,0 68,22", "M-84,-34 Q-96,0 -84,34", "M84,-34 Q96,0 84,34"],
  ["M-52,-6 L52,-6 L52,76 L-52,76 Z", "M-30,-6 L-30,-42 Q0,-90 30,-42 L30,-6", "M0,26 A9,9 0 1 0 0.1,26", "M0,36 L0,54"],
];
const glyphPaths = GLYPHS.map((paths) =>
  paths.map((d) => { const p = E("path", { d, fill: "none", stroke: "#f3e6c8", "stroke-width": 6.5, "stroke-linecap": "round", "stroke-linejoin": "round", pathLength: 1, "stroke-dasharray": 1, "stroke-dashoffset": 1, opacity: 0 }, glyphG); return p; }));
const BN = ["১", "২", "৩", "৪", "৫", "৬", "৭"];
const BRICKC = ["#3a4658", "#3b4357", "#3d4155", "#3f3f53", "#413c50", "#44394d", "#47374a"];
const WALLT = [[126.67, 140.66], [140.66, 151.49], [151.49, 161.89], [161.89, 174.27], [174.27, 183.49], [183.49, 196.3], [196.3, 211.08]];

// ---------- screen-space: contact badge + closing line ----------
const ui = document.getElementById("ui");
const contact = E("g", { opacity: 0, transform: "translate(250,880)" }, ui);
E("rect", { x: -90, y: -86, width: 560, height: 172, rx: 86, fill: "#05080f", opacity: 0.55 }, contact);
const ring1 = E("circle", { r: 70, fill: "none", stroke: "#f3e6c8", "stroke-width": 3, opacity: 0 }, contact);
const ring2 = E("circle", { r: 70, fill: "none", stroke: "#f3e6c8", "stroke-width": 3, opacity: 0 }, contact);
E("circle", { r: 70, fill: "#1d3452", stroke: "#f3e6c8", "stroke-width": 4 }, contact);
E("path", { d: "M-26,-26 L26,-26 Q36,-26 36,-16 L36,10 Q36,20 26,20 L4,20 L-16,38 L-14,20 L-26,20 Q-36,20 -36,10 L-36,-16 Q-36,-26 -26,-26 Z", fill: "none", stroke: "#f3e6c8", "stroke-width": 5, "stroke-linejoin": "round" }, contact);
const dots = [-14, 0, 14].map((x) => E("circle", { cx: x, cy: -3, r: 3.6, fill: "#f3e6c8" }, contact));
const cLabel = E("text", { x: 100, y: -6, "font-size": 58, fill: "#f6ead0", class: "bn" }, contact); cLabel.textContent = "যোগাযোগ";
const cSub = E("text", { x: 102, y: 36, "font-size": 30, fill: "#d9c9a4", class: "bn", opacity: 0.9 }, contact); cSub.textContent = "ডেসক্রিপশনে দেখুন";
const endLine = E("text", { x: 960, y: 960, "text-anchor": "middle", "font-size": 62, fill: "#f6ead0", class: "bn", opacity: 0 }, ui); endLine.textContent = "দেখা হবে পরের গল্পে";
