// ================= S11 : six months later — the red velvet box =================
scene("return", 237.5, 257.9, (g) => {
  const sky = rect(g, 0, 0, 1920, 760, lgrad([[0, "#7fb2e0"], [0.5, "#ffd39a"], [1, "#ffb86a"]]));
  const sun = glow(g, 1420, 560, 700, "#fff0b8", 0.9); E("circle", { cx: 1420, cy: 560, r: 60, fill: "#fff6d0" }, g);
  // lane with houses, left to right
  { const r = rng(55); let x = -40; while (x < 2000) { const w = 140 + r() * 120, h = 160 + r() * 140; rect(g, x, 640 - h, w, h + 160, ["#d9b48a", "#c99c78", "#e0c29a", "#b98a6a"][Math.floor(r() * 4)]); rect(g, x, 640 - h, w, 14, "#8a5a3a"); for (let i = 0; i < 2; i++) rect(g, x + 20 + i * (w / 2 - 6), 640 - h + 44, 34, 46, "#5a4a3a", { opacity: 0.8 }); x += w + 10; } }
  rect(g, 0, 780, 1920, 300, lgrad([[0, "#b79a7a"], [1, "#6a5240"]])); rect(g, 0, 774, 1920, 10, "#8a6e52");
  // the home on the right with a kitchen door
  rect(g, 1280, 330, 560, 460, "#e8cfa5"); rect(g, 1260, 310, 600, 40, "#8a4a38"); rect(g, 1500, 470, 190, 320, "#2e1f16"); const doorGlow = rect(g, 1514, 484, 162, 306, "#ffd27a", { opacity: 0.9 }); glow(g, 1595, 600, 300, "#ffcf7a", 0.7);
  rect(g, 1320, 420, 100, 120, "#5a3b22"); rect(g, 1334, 434, 72, 92, "#ffe3a8");
  const titleCard = E("g", { opacity: 0 }, g); rect(titleCard, 0, 0, 1920, 1080, "#08101c", { opacity: 0.0 });
  const tt = txt(titleCard, "ঠিক ছয় মাস পর", 960, 560, 120, "#ffe9b8", { "text-anchor": "middle", "font-family": "Tiro Bangla, Hind Siliguri, serif", "font-weight": 400 });
  const dimC = rect(g, 0, 0, 1920, 1080, "#08101c", { opacity: 0 });
  const R = person(g, RAIHAN), M = person(g, MOTHER);
  const box = E("g", { opacity: 1 }, g); rect(box, -26, -16, 52, 32, "#a3182e", { rx: 5 }); rect(box, -26, -16, 52, 9, "#7a1022", { rx: 4 }); E("circle", { cx: 0, cy: -2, r: 4, fill: "#e8c060" }, box);
  const lid = E("path", { d: "M-26,-16 L26,-16 L22,-30 L-22,-30 Z", fill: "#7a1022", opacity: 0 }, box);
  const sp = sparkle(g, 16);
  const hM = halo(g, 1500, 700, 260, "#ffd37a");
  return {
    cam: [[237.5, 900, 560, 1.0], [240.0, 900, 580, 1.0], [245.2, 1200, 620, 1.12], [249.5, 1330, 640, 1.5], [255.6, 1330, 640, 1.9], [257.9, 1330, 660, 1.8]],
    grade: ["#ffc766", 0.07],
    upd(t) {
      const tc = ramp(t, 237.6, 238.1) * (1 - ramp(t, 239.0, 239.9)); titleCard.setAttribute("opacity", tc.toFixed(2)); dimC.setAttribute("opacity", (0.7 * tc).toFixed(2)); tt.setAttribute("opacity", tc.toFixed(2));
      // Raihan walks home with the box
      const wk = ramp(t, 239.9, 246.0); const rx = 300 + wk * 950; const arrived = t > 246.0;
      const hold = [44, -150];
      let ra = hold, rface = "r", rwalk = arrived ? null : t * 8, rlean = 2, rtilt = 0;
      const give = ramp(t, 249.5, 250.6); // takes her hand and puts the bangles on
      if (arrived) { ra = [64 + 12 * give, -170]; rlean = 4; }
      R.set({ x: rx, y: 960, sc: 1.5, face: rface, walk: rwalk, bob: arrived ? Math.sin(t * 1.2) * 1.2 : Math.abs(Math.sin(t * 8)) * -3, lean: rlean, tilt: rtilt, armF: ra, armB: [-24, -120] });
      // mother steps out of the kitchen wiping her hands on the aanchol
      const mo = ramp(t, 245.7, 247.4);
      const mx = 1595 - 120 * mo, wipe = t >= 245.7 && t < 249.4 ? Math.sin(t * 7) * 10 : 0;
      const bg = ramp(t, 252.0, 253.0);
      let ma = [28, -126 + wipe * 0.3], mb = [-14 + wipe, -130];
      if (t >= 249.4) { ma = [70 - 14 * ramp(t, 249.4, 250.2), -176]; mb = [-30, -120]; }
      const talk = speaking(t, ["u47"]);
      M.set({ x: mx, y: 960, sc: 1.5, face: "l", bob: Math.sin(t * 1.3) * 1.0 + (talk ? Math.sin(t * 9) * 2 : 0), lean: talk ? -2 : 0, tilt: talk ? -4 : 0, armF: ma, armB: mb, bangles: bg });
      M.g.setAttribute("opacity", mo.toFixed(2));
      hM.setAttribute("opacity", (talk ? 0.55 : 0).toFixed(2)); hM.setAttribute("transform", `translate(${mx - 1500},0)`);
      // the box: carried, then opened
      const bx = arrived ? rx + 1.5 * 62 : rx + 1.5 * hold[0], by = 960 + 1.5 * (arrived ? -176 : hold[1]) - 12;
      box.setAttribute("transform", `translate(${bx.toFixed(0)},${(by - 6 * ramp(t, 250.2, 251.0)).toFixed(0)}) scale(${(1.2 + 0.4 * ramp(t, 250.2, 251.2)).toFixed(2)})`);
      lid.setAttribute("opacity", ramp(t, 250.6, 251.2).toFixed(2));
      box.setAttribute("opacity", t < 252.6 ? 1 : 0);
      drawSparkles(sp, mx - 110, 960 - 1.5 * 176, t, 252.0, 1.8, 120);
      sky.setAttribute("opacity", 1);
    },
  };
}, ["#ffc766", 0.07]);

// ================= S12 : the blessing, and the end =================
scene("end", 257.9, 308.35, (g) => {
  rect(g, 0, 0, 1920, 880, lgrad([[0, "#e9c98e"], [1, "#f4dfb3"]]));
  rect(g, 0, 880, 1920, 200, lgrad([[0, "#a98152"], [1, "#5a3c22"]]));
  rect(g, 0, 640, 1920, 240, "#c9a36e", { opacity: 0.35 });
  // big window, golden light
  rect(g, 1180, 80, 520, 640, "#7a5636"); rect(g, 1200, 100, 480, 600, lgrad([[0, "#fff6d6"], [1, "#ffd98a"]])); rect(g, 1436, 100, 8, 600, "#7a5636"); rect(g, 1200, 396, 480, 8, "#7a5636");
  const sun2 = glow(g, 1440, 400, 980, "#ffe3a0", 0.8); path(g, "M1200,700 L760,1080 L1500,1080 L1680,700 Z", "#fff1c0", { opacity: 0.24 });
  // calligraphic-geometry frame and plant
  rect(g, 240, 190, 200, 200, "#5a3b22"); rect(g, 252, 202, 176, 176, "#f1e2c0"); { let d = ""; for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8 - Math.PI / 2, r = i % 2 ? 36 : 74; d += (i ? "L" : "M") + (340 + Math.cos(a) * r).toFixed(1) + "," + (290 + Math.sin(a) * r).toFixed(1); } path(g, d + "Z", "#c99a3e"); }
  rect(g, 640, 700, 80, 180, "#7a4a2c", { rx: 8 }); for (let i = 0; i < 6; i++) path(g, `M680,700 Q${640 + i * 20},${620 - i * 14} ${600 + i * 36},${580 - i * 8}`, "none", { stroke: "#4a7a3a", "stroke-width": 10, "stroke-linecap": "round" });
  const hR = halo(g, 760, 700, 280, "#ffe3a0"), hM = halo(g, 1060, 700, 260, "#ffd37a");
  const R = person(g, RAIHAN), M = person(g, MOTHER);
  const drop = E("path", { d: "M0,-14 Q10,2 0,12 Q-10,2 0,-14 Z", fill: "#cfeaff", opacity: 0 }, g);
  const sp = sparkle(g, 18);
  // closing UI: contact icon pill (details live in the description)
  const ct = E("g", { opacity: 0 }, g);
  rect(ct, -170, -52, 340, 104, "#12203a", { rx: 52, opacity: 0.88 }); E("circle", { cx: -110, cy: 0, r: 34, fill: "#ffd24a" }, ct);
  path(ct, "M-124,-14 Q-124,-24 -114,-24 L-106,-24 L-100,-8 L-108,-2 Q-104,10 -92,16 L-86,8 L-70,14 L-70,22 Q-70,30 -80,30 Q-132,26 -124,-14 Z", "#12203a");
  txt(ct, "যোগাযোগ", -56, -6, 30, "#fff", {}); txt(ct, "ডেসক্রিপশনে দেখুন", -56, 30, 22, "#ffd9a0", { "font-weight": 400 });
  const endLine = txt(g, "দেখা হবে পরের গল্পে", 960, 500, 96, "#fff3d0", { "text-anchor": "middle", "font-family": "Tiro Bangla, Hind Siliguri, serif", "font-weight": 400, opacity: 0 });
  const dimE = rect(g, 0, 0, 1920, 1080, "#0a1020", { opacity: 0 });
  return {
    cam: [[257.9, 1380, 660, 1.9], [259.0, 1380, 660, 1.9], [262.6, 1100, 640, 1.5], [270.0, 1040, 640, 1.3], [278.0, 1040, 620, 1.2], [287.9, 960, 560, 1.05], [296.0, 960, 560, 1.0], [308.35, 960, 540, 1.0]],
    grade: ["#ffd37a", 0.08], motes: ["#fff0c0", 0.75],
    upd(t) {
      const spkR = speaking(t, ["u48", "u49"]), spkM = false;
      const hold = ramp(t, 258.2, 259.8) * (1 - ramp(t, 262.0, 263.0));
      // mother seated beside him; her hand to his forehead
      const forehead = ramp(t, 259.4, 260.8) * (1 - ramp(t, 262.6, 263.4));
      M.set({ x: 1060, y: 985, sc: 1.5, face: "l", sit: true, bob: Math.sin(t * 1.3) * 1.2, lean: -2 + 4 * forehead, tilt: 3, armF: [66 - 6 * forehead, -178 + 24 * forehead], armB: [-30, -150], bangles: 1 });
      R.set({ x: 760, y: 985, sc: 1.5, face: "r", sit: true, bob: Math.sin(t * 1.2) * 1.2 + (speaking(t, ["u49"]) ? Math.sin(t * 8) * 1.5 : 0), lean: 6 * forehead, tilt: 12 * forehead - (speaking(t, ["u49"]) ? 3 : 0), armF: [62 + 4 * forehead, -176 - 48 * forehead], armB: [36, -150] });
      hR.setAttribute("opacity", (spkR ? 0.45 : 0).toFixed(2));
      // the tear of joy lands on the bangle (u50)
      const tp = ph("u50", 0.15), tu = clamp((t - tp) / 1.8);
      const bx = 1060 - 1.5 * 56, by = 985 + 1.5 * (48 - 176);
      drop.setAttribute("opacity", (t > tp && t < tp + 1.8 ? 1 - ramp(t, tp + 1.5, tp + 1.8) : 0).toFixed(2));
      drop.setAttribute("transform", `translate(${(bx + 6).toFixed(0)},${(by - 250 + 230 * tu * tu).toFixed(0)})`);
      drawSparkles(sp, bx, by - 10, t, tp + 1.6, 1.4, 100);
      sun2.setAttribute("opacity", (0.7 + 0.1 * Math.sin(t * 0.7)).toFixed(2));
      // contact icon (u53) and the end line (u54)
      const c53 = ramp(t, ph("u53", 0.5), ph("u53", 0.56)) * (1 - ramp(t, 305.0, 305.6));
      ct.setAttribute("opacity", c53.toFixed(2)); ct.setAttribute("transform", `translate(${(300).toFixed(0)},${(960 - 8 * Math.sin(t * 2)).toFixed(0)}) scale(${(1 + 0.03 * Math.sin(t * 3)).toFixed(3)})`);
      const el = ramp(t, 305.6, 306.6); endLine.setAttribute("opacity", el.toFixed(2)); dimE.setAttribute("opacity", (0.45 * el).toFixed(2));
    },
  };
}, ["#ffd37a", 0.08]);
