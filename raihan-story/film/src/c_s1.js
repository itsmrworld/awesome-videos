// ================= cast palettes =================
const RAIHAN = { skin: "#b9805a", shirt: "#2f6f8f", pants: "#262b36", hair: "#15110e", rim: 0.0 };
const MOTHER = { skin: "#c58f66", shirt: "#7c2f3e", pants: "#3a2a2a", dress: "#7c2f3e", dressHem: "#e0b96e", veil: "#ece4d2", veilTrim: "#c9a86a", bangles: true, bandMark: true };
const MENTOR = { skin: "#a9704a", shirt: "#d9cdb0", pants: "#cfc3a8", cap: "#f4efe2", beard: "#2a2220", scarf: "#35523f", strap: null };
const sparkle = (g, n) => { const a = []; for (let i = 0; i < n; i++) a.push(E("path", { d: "M0,-9 L2.4,-2.4 L9,0 L2.4,2.4 L0,9 L-2.4,2.4 L-9,0 L-2.4,-2.4 Z", fill: "#fff1b8", opacity: 0 }, g)); return a; };
function drawSparkles(arr, cx, cy, t, t0, dur, R) {
  arr.forEach((s, i) => {
    const u = (t - t0 - i * 0.04) / dur; if (u < 0 || u > 1) { s.setAttribute("opacity", 0); return; }
    const a = i * 2.399, r = R * easeOut(u);
    s.setAttribute("transform", `translate(${(cx + Math.cos(a) * r).toFixed(1)},${(cy + Math.sin(a) * r * 0.8 - u * 30).toFixed(1)}) scale(${(1 - u) * (0.7 + (i % 3) * 0.3)})`);
    s.setAttribute("opacity", (Math.sin(u * Math.PI)).toFixed(3));
  });
}

// ================= S1 : the dining table =================
scene("home", 0, 32.45, (g) => {
  rect(g, 0, 0, 1920, 880, lgrad([[0, "#e6c99a"], [1, "#b98a58"]]));
  rect(g, 0, 640, 1920, 240, lgrad([[0, "#8d6039"], [1, "#6a4425"]]));
  rect(g, 0, 634, 1920, 10, "#cfa86e");
  rect(g, 0, 880, 1920, 200, lgrad([[0, "#5d3a1f"], [1, "#24140a"]]));
  // window, dusk outside
  rect(g, 150, 110, 340, 420, "#5a3b22");
  rect(g, 168, 128, 304, 384, lgrad([[0, "#6f86b8"], [0.55, "#f0a766"], [1, "#ffd9a0"]]));
  rect(g, 168, 318, 304, 8, "#5a3b22"); rect(g, 316, 128, 8, 384, "#5a3b22");
  path(g, "M168,512 L168,420 L210,400 L250,430 L300,396 L340,440 L390,410 L472,450 L472,512 Z", "#3d3a4a", { opacity: 0.85 });
  path(g, "M110,100 Q160,100 190,130 L198,560 Q150,560 110,540 Z", "#a64b3c"); path(g, "M530,100 Q480,100 450,130 L442,560 Q490,560 530,540 Z", "#a64b3c");
  for (let i = 0; i < 5; i++) { path(g, `M${122 + i * 14},110 L${130 + i * 13},550`, "none", { stroke: "#7e3226", "stroke-width": 3, opacity: 0.5 }); path(g, `M${518 - i * 14},110 L${510 - i * 13},550`, "none", { stroke: "#7e3226", "stroke-width": 3, opacity: 0.5 }); }
  path(g, "M168,512 L520,880 L900,880 L470,512 Z", "#ffcf8a", { opacity: 0.12 });
  // geometric frame
  rect(g, 1500, 150, 220, 220, "#5a3b22"); rect(g, 1512, 162, 196, 196, "#f1e2c0");
  { let d = ""; for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8 - Math.PI / 2, r = i % 2 ? 40 : 82; d += (i ? "L" : "M") + (1610 + Math.cos(a) * r).toFixed(1) + "," + (260 + Math.sin(a) * r).toFixed(1); } path(g, d + "Z", "#c99a3e"); path(g, "M1610,222 L1648,260 L1610,298 L1572,260 Z", "#7c2f3e"); }
  // shelf with pots
  rect(g, 1230, 420, 340, 12, "#5a3b22"); [[1260, "#9a5b3a"], [1330, "#4a6f6a"], [1400, "#b98a40"], [1470, "#7a4a6a"]].forEach(([x, c]) => { rect(g, x, 380, 44, 40, c, { rx: 6 }); });
  // hanging bulb
  rect(g, 958, 0, 4, 250, "#2a1b10"); E("circle", { cx: 960, cy: 268, r: 20, fill: "#fff2c8" }, g);
  const bulbGlow = glow(g, 960, 300, 640, "#ffbc5e", 0.8); glow(g, 960, 300, 220, "#ffe9b5", 0.7);
  const shaft = path(g, "M0,0", "none");
  // chairs
  rect(g, 560, 700, 18, 250, "#4a2c17"); rect(g, 1340, 700, 18, 250, "#4a2c17"); rect(g, 560, 690, 120, 18, "#5a3a20"); rect(g, 1236, 690, 120, 18, "#5a3a20");
  // people
  const hR = halo(g, 720, 760, 230, "#9fd0ff"), hM = halo(g, 1230, 760, 230, "#ffd37a");
  const R = person(g, RAIHAN), M = person(g, MOTHER);
  // table
  rect(g, 520, 790, 880, 30, "#f3ead8", { rx: 4 }); rect(g, 530, 818, 860, 100, "#e9dec7");
  for (let i = 0; i < 22; i++) rect(g, 540 + i * 39, 818, 14, 100, "#3d6a8a", { opacity: 0.35 });
  rect(g, 520, 786, 880, 8, "#fffaf0");
  rect(g, 540, 918, 840, 8, "#000", { opacity: 0.18 });
  const items = E("g", {}, g);
  [[760, 790], [1300, 790]].forEach(([x, y]) => { E("ellipse", { cx: x, cy: y - 4, rx: 84, ry: 16, fill: "#fff" }, items); E("ellipse", { cx: x, cy: y - 14, rx: 52, ry: 20, fill: "#fbf6ea" }, items); E("ellipse", { cx: x, cy: y - 22, rx: 34, ry: 12, fill: "#fff" }, items); });
  E("ellipse", { cx: 960, cy: 782, rx: 56, ry: 14, fill: "#d8c9a6" }, items); E("path", { d: "M906,782 L912,742 L1008,742 L1014,782 Z", fill: "#e8b04a" }, items); E("ellipse", { cx: 960, cy: 742, rx: 48, ry: 10, fill: "#b9762a" }, items);
  rect(items, 1052, 726, 36, 60, "#bfe0ee", { opacity: 0.8, rx: 6 }); rect(items, 842, 742, 40, 44, "#bfe0ee", { opacity: 0.8, rx: 5 });
  const steam = makeSteam(items, 3, "#fff6e0");
  const sp = sparkle(g, 14);
  const wr = { x: 1150, y: 775 };
  const mic = glow(g, 1180, 780, 120, "#ffe39a", 0);
  return {
    cam: [[0, 960, 560, 1.0], [8.2, 960, 560, 1.0], [10.0, 1160, 772, 2.9], [16.0, 1160, 772, 2.9], [17.8, 980, 620, 1.18], [32.45, 1000, 600, 1.28]],
    grade: ["#ffb25a", 0.06],
    upd(t) {
      steam.set(t, 1300, 770, 0.8, 60);
      bulbGlow.setAttribute("opacity", (0.78 + 0.05 * Math.sin(t * 3)).toFixed(3));
      const bob = Math.sin(t * 1.5) * 1.2;
      // Raihan
      let a = [62, -150], b2 = [-30, -140], lean = 0, tilt = 0, hx = 0;
      if (t < 9.9) { const c = (t % 3.4) / 3.4, up = Math.sin(c * Math.PI); a = [70 - 40 * up, -150 - 96 * up]; }
      else if (t < 17) { a = [62, -176]; tilt = -3; }
      else if (t < 20.4) { a = [62, -176]; lean = 3; tilt = -4; }
      else if (t < 23.6) { const s = Math.sin((t - 20.5) * 3.4); a = [60 + 8 * s, -196 + 12 * s]; lean = 6; tilt = -5 + s * 2; hx = 3; }
      else { a = [62, -176]; lean = 1; tilt = ramp(t, 27, 29, 0, 4) - ramp(t, 29.5, 31, 0, 6) * 0 + (t > 30 && t < 31.5 ? -Math.sin((t - 30) * 4) * 4 : 0); }
      R.set({ x: 720, y: 985, sc: 1.5, face: "r", sit: true, bob, lean, tilt, hx, armF: a, armB: b2 });
      // Mother
      let ma = [62, -199], mb = [-30, -150], mt = 0, mbob = bob;
      if (t < 9.0) { const c = (t % 4.0) / 4.0; ma = [50 + 30 * Math.sin(c * 6.28), -150 - 25 * Math.abs(Math.sin(c * 3.14))]; }
      else if (t < 23.0) { ma = [62, -199]; }
      else if (t < 23.7) { const u = ramp(t, 23.0, 23.7); ma = [62 - 44 * u, -199 + 89 * u]; }
      else { ma = [18, -112]; mb = [-24, -118]; mt = 3 * Math.sin(t * 2.2); }
      const talk = speaking(t, ["u07", "u08"]) ? Math.sin(t * 9) * 2 : 0;
      M.set({ x: 1230, y: 985, sc: 1.5, face: "l", sit: true, bob: mbob + talk, lean: speaking(t, ["u07", "u08"]) ? -2 : 0, tilt: mt, armF: ma, armB: mb, bangles: 0 });
      // halos
      hR.setAttribute("opacity", (speaking(t, ["u06"]) ? 0.5 : 0).toFixed(2)); hM.setAttribute("opacity", (speaking(t, ["u07", "u08"]) ? 0.55 : 0).toFixed(2));
      // the memory of the golden bangles over her bare wrist
      const bg = ramp(t, 12.2, 13.4) * (1 - ramp(t, 14.2, 15.0));
      mic.setAttribute("opacity", (bg * 0.9).toFixed(3));
      M.set({ x: 1230, y: 985, sc: 1.5, face: "l", sit: true, bob: mbob + talk, lean: speaking(t, ["u07", "u08"]) ? -2 : 0, tilt: mt, armF: ma, armB: mb, bangles: bg });
      drawSparkles(sp, wr.x, wr.y, t, 14.3, 1.1, 90);
    },
  };
}, ["#ffb25a", 0.06]);

// ================= S2 : the tiny room, online business begins =================
scene("room", 32.45, 42.2, (g) => {
  rect(g, 0, 0, 1920, 900, lgrad([[0, "#1d3350"], [1, "#2c4a68"]]));
  rect(g, 0, 880, 1920, 200, lgrad([[0, "#3a3028"], [1, "#16110d"]]));
  rect(g, 0, 872, 1920, 12, "#55483b");
  rect(g, 1280, 130, 300, 360, "#2a2018"); rect(g, 1296, 146, 268, 328, lgrad([[0, "#0b1220"], [1, "#1c2a44"]]));
  { const r = rng(7); for (let i = 0; i < 34; i++) rect(g, 1300 + r() * 255, 280 + r() * 190, 6 + r() * 8, 8 + r() * 10, "#ffcf80", { opacity: 0.25 + r() * 0.55 }); }
  rect(g, 1426, 146, 8, 328, "#2a2018");
  // shelf with a few small products
  rect(g, 160, 330, 420, 12, "#4a3828"); [[190, "#d96c4a"], [260, "#e4b64a"], [330, "#5aa27a"]].forEach(([x, c]) => rect(g, x, 290, 56, 40, c, { rx: 5 }));
  rect(g, 160, 480, 420, 12, "#4a3828"); rect(g, 200, 436, 80, 44, "#b98a58"); rect(g, 300, 446, 60, 34, "#b98a58");
  // parcels in the corner
  [[90, 760, 150, 112], [210, 800, 120, 74], [120, 690, 110, 72]].forEach(([x, y, w, h]) => { rect(g, x, y, w, h, "#b98a58"); rect(g, x + w / 2 - 6, y, 12, h, "#e6d3a8", { opacity: 0.7 }); });
  // desk
  rect(g, 560, 760, 880, 26, "#7a5636", { rx: 3 }); rect(g, 600, 786, 22, 120, "#4a3320"); rect(g, 1380, 786, 22, 120, "#4a3320");
  // laptop
  path(g, "M860,760 L1000,760 L1040,640 L880,640 Z", "#2a2f38"); rect(g, 884, 648, 150, 100, "#0e1726", { opacity: 0 });
  const scr = rect(g, 880, 650, 152, 96, "#bfe3ff", { rx: 3, opacity: 0.0 });
  path(g, "M876,646 L1036,646 L1000,758 L864,758 Z", "#1a2230");
  const scrFill = path(g, "M884,652 L1030,652 L998,752 L872,752 Z", "#8fd0ff", { opacity: 0.9 });
  glow(g, 950, 700, 260, "#8fd0ff", 0.55);
  // lamp
  rect(g, 1240, 640, 8, 120, "#222"); path(g, "M1200,650 L1290,650 L1262,606 L1228,606 Z", "#e8b04a"); glow(g, 1250, 650, 280, "#ffbd5a", 0.8);
  const wallet = E("g", { opacity: 0 }, g);
  rect(wallet, 700, 738, 90, 26, "#6a3a22", { rx: 5 }); path(wallet, "M700,738 L790,738 L770,716 L720,716 Z", "#4a2616");
  const coins = [E("circle", { cx: 742, cy: 730, r: 6, fill: "#d9b050" }, wallet), E("circle", { cx: 758, cy: 734, r: 5, fill: "#cfa24a" }, wallet)];
  const R = person(g, RAIHAN);
  rect(g, 560, 785, 880, 4, "#000", { opacity: 0.25 });
  return {
    cam: [[32.45, 1000, 580, 1.0], [42.2, 960, 600, 1.18]],
    grade: ["#4a7fd6", 0.12], motes: ["#cfe6ff", 0.35],
    upd(t) {
      const typing = Math.sin(t * 11);
      const worry = ramp(t, 37.5, 39.0);
      const a = worry < 0.5 ? [76 + typing * 4, -160] : [34, -258];
      R.set({ x: 1060, y: 905, sc: 1.55, face: "l", sit: true, bob: Math.sin(t * 1.2) * 1.4, lean: worry * 7, tilt: worry * 12, armF: a, armB: [58, -156 + Math.sin(t * 11 + 1) * 3] });
      wallet.setAttribute("opacity", ramp(t, 39.5, 39.9).toFixed(2));
      scrFill.setAttribute("opacity", (0.7 + 0.2 * Math.sin(t * 2)).toFixed(2));
    },
  };
}, ["#4a7fd6", 0.12]);

// ================= S3 : the rooftop corner =================
scene("roof", 42.2, 49.5, (g) => {
  rect(g, 0, 0, 1920, 1080, lgrad([[0, "#050914"], [0.6, "#10213b"], [1, "#274566"]]));
  { const r = rng(17); for (let i = 0; i < 110; i++) E("circle", { cx: r() * 1920, cy: r() * 600, r: 0.6 + r() * 1.6, fill: "#dfeaff", opacity: 0.2 + r() * 0.6 }, g); }
  E("circle", { cx: 1500, cy: 200, r: 54, fill: "#f3f0dc" }); E("circle", { cx: 1500, cy: 200, r: 54, fill: "#f3f0dc" }, g); glow(g, 1500, 200, 380, "#cfe0ff", 0.55);
  { const r = rng(3); let x = 0; while (x < 1920) { const w = 70 + r() * 110, h = 120 + r() * 300; rect(g, x, 760 - h, w, h + 400, "#0a1220"); for (let wy = 780 - h; wy < 740; wy += 30) for (let wx = x + 10; wx < x + w - 14; wx += 26) if (r() < 0.22) rect(g, wx, wy, 9, 13, "#ffcf80", { opacity: 0.6 }); x += w + 6; } }
  rect(g, 0, 790, 1920, 290, lgrad([[0, "#2a323f"], [1, "#12161d"]])); rect(g, 0, 786, 1920, 10, "#39424f");
  // water tank + clothes line
  rect(g, 1380, 480, 220, 260, "#1a2230", { rx: 24 }); rect(g, 1420, 740, 14, 50, "#141a25"); rect(g, 1550, 740, 14, 50, "#141a25");
  rect(g, 120, 520, 6, 270, "#121821"); rect(g, 1050, 520, 6, 270, "#121821"); path(g, "M123,540 Q590,590 1053,540", "none", { stroke: "#121821", "stroke-width": 3 });
  const cloth = []; [[260, "#3b4a63"], [470, "#52405a"], [690, "#3b5a52"], [880, "#4a4f63"]].forEach(([x, c]) => cloth.push([E("path", { d: `M${x},560 L${x + 70},560 L${x + 76},690 Q${x + 36},706 ${x - 6},690 Z`, fill: c }, g), x]));
  // parapet block to sit on
  rect(g, 640, 700, 260, 100, "#262d39"); rect(g, 630, 690, 280, 16, "#323b49");
  const R = person(g, RAIHAN);
  glow(g, 770, 640, 300, "#9fc2ff", 0.25);
  return {
    cam: [[42.2, 1000, 600, 1.0], [49.5, 820, 640, 1.5]],
    grade: ["#3a5fa8", 0.14], motes: ["#bcd4ff", 0.3],
    upd(t) {
      cloth.forEach(([e, x], i) => e.setAttribute("transform", `rotate(${Math.sin(t * 1.3 + i) * 2.2},${x + 36},560)`));
      const sad = ramp(t, 43.3, 45);
      R.set({ x: 775, y: 700, sc: 1.55, face: "r", sit: true, bob: Math.sin(t * 1.0) * 1.2, lean: 8 + sad * 8, tilt: 10 + sad * 8, armF: [40, -118], armB: [20, -108] });
    },
  };
}, ["#3a5fa8", 0.14]);

// ================= S4 : the morning mother gives the money =================
scene("money", 49.5, 60.85, (g) => {
  rect(g, 0, 0, 1920, 880, lgrad([[0, "#f0d3a0"], [1, "#d9b07c"]]));
  rect(g, 0, 880, 1920, 200, lgrad([[0, "#7a5636"], [1, "#3a2514"]]));
  rect(g, 0, 640, 1920, 240, "#b58655", { opacity: 0.45 });
  // doorway with strong morning light
  rect(g, 1380, 90, 360, 790, "#5a3b22"); rect(g, 1400, 110, 320, 770, lgrad([[0, "#fff6d8"], [1, "#ffe0a0"]]));
  glow(g, 1560, 480, 760, "#ffe7a8", 0.75); path(g, "M1400,880 L760,1080 L1500,1080 L1720,880 Z", "#ffe7a8", { opacity: 0.25 });
  // simple bed edge + little table
  rect(g, 120, 700, 460, 180, "#6a8aa8"); rect(g, 120, 690, 460, 24, "#8aa8c4"); rect(g, 140, 640, 140, 56, "#e9dfc8", { rx: 12 });
  const hM = halo(g, 1230, 700, 260, "#ffd37a");
  const R = person(g, RAIHAN), M = person(g, MOTHER);
  const env = E("g", {}, g);
  rect(env, -48, -30, 96, 62, "#f3ead0", { rx: 4 }); path(env, "M-48,-30 L0,8 L48,-30", "none", { stroke: "#cfc09a", "stroke-width": 3 });
  txt(env, "৩০,০০০", 0, 22, 25, "#7c2f3e", { "text-anchor": "middle", "font-size": 22 });
  const sp = sparkle(g, 10);
  return {
    cam: [[49.5, 1000, 600, 1.05], [55.0, 1060, 620, 1.18], [60.85, 1100, 610, 1.3]],
    grade: ["#ffc766", 0.07],
    upd(t, vis) {
      const give = ramp(t, 51.0, 52.6), take = ramp(t, 59.9, 60.6);
      const tremble = Math.sin(t * 30) * 1.2 * ramp(t, 52, 53);
      R.set({ x: 940, y: 960, sc: 1.4, face: "r", bob: Math.sin(t * 1.1) * 1.2, lean: 6 - take * 4, tilt: 9 - take * 6, armF: [58 + take * 8 + tremble, -150 - take * 18], armB: [-24, -118] });
      const talk = speaking(t, ["u14", "u15"]);
      M.set({ x: 1290, y: 960, sc: 1.4, face: "l", bob: Math.sin(t * 1.3) * 1.2 + (talk ? Math.sin(t * 9) * 2 : 0), lean: -3 + give * 4, tilt: 0, armF: [72 * give + 10, -158 - 16 * give], armB: [-26, -116], bangles: 0 });
      hM.setAttribute("opacity", (talk ? 0.55 : 0).toFixed(2));
      const ex = 1290 - 1.4 * (72 * give + 10) - take * 175, ey = 960 + 1.4 * (-158 - 16 * give) + 14;
      env.setAttribute("transform", `translate(${ex.toFixed(1)},${ey.toFixed(1)}) rotate(${-10 + 8 * give}) scale(${0.85 + 0.1 * Math.sin(t * 2)})`);
      env.setAttribute("opacity", ramp(t, 50.6, 51.0).toFixed(2));
      drawSparkles(sp, 1120, 700, t, 55.9, 1.4, 120);
    },
  };
}, ["#ffc766", 0.07]);
