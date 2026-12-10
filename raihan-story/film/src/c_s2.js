// ================= S5 : Friday noon — the wardrobe and the receipt =================
function receipt(g, cx, cy, sc) {
  const r = E("g", { transform: `translate(${cx},${cy}) scale(${sc})` }, g);
  rect(r, -150, -200, 300, 400, "#fbf8ee", { rx: 6 }); rect(r, -150, -200, 300, 400, "none", { stroke: "#d8d0b8", "stroke-width": 2 });
  for (let i = 0; i < 12; i++) E("circle", { cx: -150 + i * 27.3, cy: 200, r: 7, fill: "#e9dfc8" }, r);
  txt(r, "সোনালী জুয়েলার্স", 0, -150, 30, "#7c2f3e", { "text-anchor": "middle" });
  txt(r, "ক্রয় রসিদ", 0, -112, 22, "#555", { "text-anchor": "middle", "font-weight": 400 });
  path(r, "M-120,-96 L120,-96", "none", { stroke: "#cbbf9f", "stroke-width": 2, "stroke-dasharray": "6 5" });
  const dateT = txt(r, "তারিখ: ১২/০৯/২৬", -120, -58, 22, "#333", { "font-weight": 400 });
  txt(r, "সোনার বালা (২ টি)", -120, 2, 24, "#333", { "font-weight": 400 });
  txt(r, "ওজন: ২ ভরি", -120, 40, 20, "#666", { "font-weight": 400 });
  path(r, "M-120,70 L120,70", "none", { stroke: "#cbbf9f", "stroke-width": 2 });
  const amt = txt(r, "মোট: ৳৩০,০০০", -120, 116, 30, "#1f5a3a", {});
  path(r, "M20,168 Q40,140 52,170 T84,158 T118,166", "none", { stroke: "#2b3a66", "stroke-width": 2.5 });
  const circle = E("ellipse", { cx: 8, cy: -64, rx: 142, ry: 20, fill: "none", stroke: "#d6402f", "stroke-width": 3.2, "stroke-dasharray": 560, "stroke-dashoffset": 560, opacity: 0.9 }, r);
  const gl = glow(r, 0, 100, 240, "#ffe08a", 0);
  return { r, circle, gl, amt };
}
scene("wardrobe", 60.85, 86.85, (g) => {
  rect(g, 0, 0, 1920, 880, lgrad([[0, "#f6e8c8"], [1, "#e3c896"]]));
  rect(g, 0, 880, 1920, 200, lgrad([[0, "#a98152"], [1, "#6a4a2a"]]));
  rect(g, 0, 640, 1920, 240, "#c9a36e", { opacity: 0.4 });
  // window with a hard noon beam
  rect(g, 140, 90, 320, 420, "#7a5636"); rect(g, 158, 108, 284, 384, lgrad([[0, "#fffbe6"], [1, "#ffeab0"]])); rect(g, 292, 108, 8, 384, "#7a5636"); rect(g, 158, 296, 284, 8, "#7a5636");
  path(g, "M158,492 L100,880 L640,880 L442,492 Z", "#fff3c4", { opacity: 0.26 }); glow(g, 300, 300, 560, "#fff0b8", 0.55);
  // Friday calendar
  rect(g, 560, 150, 130, 160, "#fbf5e4"); rect(g, 560, 150, 130, 40, "#2e7d5a"); txt(g, "শুক্র", 625, 182, 28, "#fff", { "text-anchor": "middle" }); txt(g, "১২", 625, 268, 66, "#333", { "text-anchor": "middle" });
  // wardrobe
  rect(g, 1080, 130, 520, 760, "#5a3720", { rx: 10 }); rect(g, 1100, 150, 480, 700, "#2a1a10");
  for (let i = 0; i < 4; i++) rect(g, 1100, 270 + i * 150, 480, 10, "#6a4428");
  const papers = []; [[1130, 232, 150, 34], [1300, 222, 130, 44], [1450, 236, 110, 30], [1140, 384, 170, 40], [1340, 376, 150, 48], [1130, 534, 130, 38], [1290, 526, 180, 46], [1480, 540, 80, 32], [1160, 684, 200, 40], [1400, 676, 140, 50]].forEach(([x, y, w, h], i) => { papers.push(rect(g, x, y, w, h, ["#efe6d0", "#d9cfb2", "#e9dfc4", "#cdbf9c"][i % 4], { rx: 2 })); });
  path(g, "M1100,130 L1030,170 L1030,850 L1100,890 Z", "#6b4128"); path(g, "M1580,130 L1650,170 L1650,850 L1580,890 Z", "#7a4a2c"); E("circle", { cx: 1046, cy: 520, r: 8, fill: "#d9b36a" }, g);
  // floor papers
  const stack = rect(g, 880, 840, 120, 40, "#e9dfc4"); rect(g, 888, 820, 110, 20, "#d9cfb2");
  const fall = E("g", {}, g); rect(fall, -22, -16, 44, 32, "#fffdf3", { rx: 2 }); path(fall, "M-22,0 L22,0", "none", { stroke: "#d8d0b8", "stroke-width": 2 });
  const flyers = []; for (let i = 0; i < 6; i++) flyers.push(rect(g, 0, 0, 40, 28, "#efe6d0", { rx: 2, opacity: 0 }));
  const R = person(g, RAIHAN);
  const held = E("g", {}, g); rect(held, -20, -15, 40, 30, "#fffdf3", { rx: 2 });
  const rdim = rect(g, -2000, -1500, 6000, 4000, "#0a0c14", { opacity: 0 });
  const rc = receipt(g, 840, 540, 0.34);
  const bigPaper = rc.r;
  const sp = sparkle(g, 10);
  glow(g, 600, 700, 320, "#fff0b8", 0.18);
  return {
    cam: [[60.85, 960, 560, 1.0], [65.4, 1020, 600, 1.12], [72.0, 960, 640, 1.32], [76.5, 860, 560, 1.55], [77.2, 840, 548, 3.0], [81.8, 840, 548, 3.1], [83.2, 960, 600, 1.2], [86.85, 960, 600, 1.15]],
    grade: ["#ffe9a0", 0.05], motes: ["#fff4cc", 0.6],
    upd(t) {
      const reach = ramp(t, 65.4, 66.0), sortPh = Math.sin(t * 4);
      let a = [70, -230], b = [40, -214];
      let x = 1000, lean = 3 * reach, tilt = 0, face = "r";
      if (t < 65.4) { a = [34, -122]; b = [-28, -118]; lean = 0; }
      else if (t < 71.8) { a = [74 + sortPh * 8, -236 + Math.sin(t * 2.3) * 14]; b = [48, -208 + Math.cos(t * 3.1) * 10]; }
      else if (t < 74.17) { const u = ramp(t, 71.8, 72.8); a = [70 - 38 * u, -236 + 100 * u]; b = [44 - 20 * u, -208 + 70 * u]; tilt = 8 * u; lean = 5 * u; }
      else if (t < 82.2) { a = [56, -176]; b = [34, -168]; tilt = 10; lean = 6; }
      else { const sh = Math.sin(t * 26) * ramp(t, 82.4, 83.2) * 2.2; a = [54 + sh, -170 + sh]; b = [34 - sh, -164]; tilt = 14; lean = 8 + Math.sin(t * 3) * 1; x = 1000 - ramp(t, 83, 86) * 24; }
      R.set({ x, y: 960, sc: 1.5, face, bob: Math.sin(t * 1.4) * 1.2, lean, tilt, armF: a, armB: b });
      // the small folded paper
      const fu = ramp(t, 71.6, 72.2), rest = 1 - fu;
      const dropY = 880 - 40 - 260 * (1 - easeOut((t - 71.6) / 0.7)), fallVis = t >= 71.6 && t < 72.4 ? 1 : 0;
      fall.setAttribute("opacity", fallVis); fall.setAttribute("transform", `translate(${(1010 - 10 * (1 - easeOut((t - 71.6) / 0.7))).toFixed(1)},${dropY.toFixed(1)}) rotate(${(30 * (1 - easeOut((t - 71.6) / 0.7))).toFixed(1)})`);
      const hx = x + 1.5 * a[0], hy = 960 + 1.5 * a[1];
      const open = ramp(t, 74.17, 74.9);
      held.setAttribute("opacity", (t >= 72.4 && t < 76.2 ? 1 : 0)); held.setAttribute("transform", `translate(${hx.toFixed(1)},${(hy - 8).toFixed(1)}) scale(${(1 + open * 0.9).toFixed(2)},${(1 + open * 1.5).toFixed(2)})`);
      // papers flying while sorting
      flyers.forEach((f, i) => { const u = ((t - 66 - i * 0.9) % 5.4) / 5.4; const on = t > 66 && t < 71.5 && u >= 0 && u < 0.9; f.setAttribute("opacity", on ? (0.9 * Math.sin(u / 0.9 * Math.PI)).toFixed(2) : 0); f.setAttribute("transform", `translate(${(1060 - 260 * u + i * 20).toFixed(0)},${(520 + 300 * u * u + i * 14).toFixed(0)}) rotate(${(u * 160 + i * 40).toFixed(0)})`); });
      // receipt reveal
      const rv = ramp(t, 76.1, 76.8);
      bigPaper.setAttribute("opacity", (t >= 76.1 && t < 83.4 ? rv : 0).toFixed(2));
      const sc = 0.34 + 0.0 * rv; bigPaper.setAttribute("transform", `translate(840,${(548 + (1 - rv) * 40).toFixed(0)}) scale(${(0.34 + 0.06 * rv).toFixed(3)})`);
      rdim.setAttribute("opacity", (0.62 * ramp(t, 76.1, 76.8) * (1 - ramp(t, 82.4, 83.2))).toFixed(2));
      const dr = ramp(t, 77.0, 78.4); rc.circle.setAttribute("stroke-dashoffset", (560 * (1 - dr)).toFixed(1));
      rc.gl.setAttribute("opacity", (ramp(t, 79.4, 80.4) * (1 - ramp(t, 81.6, 82.6)) * 0.9).toFixed(3));
      drawSparkles(sp, 840, 600, t, 80.0, 1.4, 100);
      // hold the paper in his hands once we pull back
      if (t >= 83) { held.setAttribute("opacity", 1); held.setAttribute("transform", `translate(${hx.toFixed(1)},${(hy - 8).toFixed(1)}) scale(1.6,2.1)`); bigPaper.setAttribute("opacity", 0); }
    },
  };
}, ["#ffe9a0", 0.05]);

// ================= S6 : the closed door — the promise =================
scene("cry", 86.85, 101.55, (g) => {
  const sky = rect(g, 0, 0, 1920, 880, lgrad([[0, "#33405a"], [1, "#4a5878"]]));
  rect(g, 0, 880, 1920, 200, lgrad([[0, "#3b3038"], [1, "#1a1418"]]));
  // window (light shifts cold -> warm as he decides)
  rect(g, 1260, 120, 340, 440, "#2a2230"); const win = rect(g, 1278, 138, 304, 404, "#6f8cc0"); rect(g, 1426, 138, 8, 404, "#2a2230"); rect(g, 1278, 326, 304, 8, "#2a2230");
  const beam = path(g, "M1278,542 L1100,880 L1700,880 L1582,542 Z", "#ffd38a", { opacity: 0 });
  const wglow = glow(g, 1430, 340, 520, "#ffcf7a", 0);
  // bed
  rect(g, 1080, 700, 620, 190, "#6a4a58"); rect(g, 1080, 690, 620, 24, "#8a6376"); rect(g, 1590, 590, 110, 110, "#5a3e4a", { rx: 8 });
  // doorway on the left, hall light
  rect(g, 130, 140, 330, 740, "#3a2a24"); const hall = rect(g, 150, 160, 290, 720, "#e9d6a4");
  glow(g, 300, 560, 520, "#ffe3a0", 0.45);
  const door = E("g", { transform: "translate(450,0)" }, g); const doorLeaf = rect(door, -290, 160, 290, 720, "#7a5030", { rx: 4 }); E("circle", { cx: -36, cy: 520, r: 11, fill: "#d9b36a" }, door);
  const R = person(g, RAIHAN);
  const held = E("g", {}, g); rect(held, -22, -16, 44, 32, "#fffdf3", { rx: 2 });
  const tears = []; for (let i = 0; i < 5; i++) tears.push(E("path", { d: "M0,-9 Q7,2 0,8 Q-7,2 0,-9 Z", fill: "#bfe3ff", opacity: 0 }, g));
  const dark = rect(g, 0, 0, 1920, 1080, "#050810", { opacity: 0 });
  // ghost of the bangles
  const gb = E("g", { opacity: 0 }, g);
  E("ellipse", { cx: 0, cy: 0, rx: 64, ry: 22, fill: "none", stroke: "#ffd24a", "stroke-width": 9 }, gb); E("ellipse", { cx: 0, cy: 34, rx: 62, ry: 21, fill: "none", stroke: "#ffe08a", "stroke-width": 8 }, gb);
  const gbGlow = glow(gb, 0, 16, 200, "#ffdf80", 0.9);
  const sp = sparkle(g, 14);
  return {
    cam: [[86.85, 900, 600, 1.0], [89.5, 1100, 640, 1.25], [93.0, 1200, 650, 1.35], [98.0, 1240, 640, 1.5], [101.55, 1260, 630, 1.4]],
    grade: ["#4a6fb0", 0.12], motes: ["#cfe0ff", 0.3],
    upd(t) {
      const warm = ramp(t, 94.0, 100.5);
      sky.setAttribute("fill", lgrad([[0, "#33405a"], [1, "#4a5878"]])); win.setAttribute("fill", mixc("#6f8cc0", "#ffd98a", warm));
      beam.setAttribute("opacity", (0.28 * warm).toFixed(3)); wglow.setAttribute("opacity", (0.8 * warm).toFixed(3));
      // door: open -> shut
      const cl = ramp(t, 87.4, 88.5); door.setAttribute("transform", `translate(450,0)`); doorLeaf.setAttribute("x", -290 * (0.18 + 0.82 * cl)); doorLeaf.setAttribute("width", 290 * (0.18 + 0.82 * cl));
      hall.setAttribute("opacity", (1 - 0.9 * cl).toFixed(2));
      // walk to the bed, sit, cry, stand
      let x, y = 960, sit = false, a = [56, -170], b = [34, -164], lean = 6, tilt = 12, face = "r", walk = null, sc = 1.5;
      if (t < 87.4) { x = 900 - ramp(t, 86.85, 87.4) * 330; face = "l"; walk = t * 9; lean = 4; }
      else if (t < 88.6) { x = 570; face = "l"; a = [70, -190]; lean = 4 * Math.sin((t - 87.4) * 2.6); }
      else if (t < 89.8) { x = 570 + ramp(t, 88.6, 89.8) * 760; face = "r"; walk = t * 9; lean = 6; tilt = 10; }
      else {
        x = 1330; sit = true; face = "r"; y = 965; a = [34, -130]; b = [18, -122];
        const cry = ramp(t, 90.0, 91.6) * (1 - ramp(t, 93.0, 94.0));
        lean = 18 * Math.max(cry, 0.25) * (1 - ramp(t, 96.0, 97.0)); tilt = 22 * Math.max(cry, 0.25) * (1 - ramp(t, 96.0, 97.0));
        a = [34 + 6 * Math.sin(t * 20) * cry, -130]; if (t > 93.0 && t < 95.4) { const w = Math.sin(ramp(t, 93.0, 95.4) * Math.PI); a = [24 + 12 * w, -176 - 76 * w]; }
        if (t >= 96.2) { sit = false; y = 960; x = 1330; lean = 0; tilt = -4; const f = ramp(t, 96.2, 97.2); a = [46 * f + 34 * (1 - f), -178 * f - 130 * (1 - f)]; if (t >= 98.4) a = [66, -214]; }
      }
      R.set({ x, y, sc, face, sit, walk, bob: Math.sin(t * 1.2) * 1.0 + (sit && t > 90 && t < 93.4 ? Math.sin(t * 17) * 2.4 : 0), lean, tilt, armF: a, armB: b });
      // the receipt in his hand, tears
      const hx = x + (face === "r" ? 1 : -1) * 1.5 * a[0], hy = y + 1.5 * ((sit ? 48 : 0) + a[1]);
      held.setAttribute("transform", `translate(${hx.toFixed(0)},${(hy - 6).toFixed(0)}) scale(1.5,2)`); held.setAttribute("opacity", t < 98.4 ? 1 : 0);
      tears.forEach((e, i) => { const u = ((t - 90.2 - i * 0.55) % 2.6) / 2.6; const on = t > 90.2 && t < 94 && u >= 0 && u < 0.7; e.setAttribute("opacity", on ? 0.9 : 0); e.setAttribute("transform", `translate(${(1362 + i * 4).toFixed(0)},${(770 + u * 150).toFixed(0)}) scale(${0.8 + 0.3 * (i % 2)})`); });
      dark.setAttribute("opacity", (0.38 * ramp(t, 88.0, 89.6) * (1 - ramp(t, 95.0, 99.0))).toFixed(3));
      // bangles appear above his palm at the promise
      const ge = ramp(t, 98.6, 99.6) * (1 - ramp(t, 101.0, 101.5));
      gb.setAttribute("opacity", ge.toFixed(3)); gb.setAttribute("transform", `translate(${(x + 1.5 * 66).toFixed(0)},${(y + 1.5 * -250).toFixed(0)}) scale(${(0.5 + 0.2 * ge).toFixed(2)})`);
      drawSparkles(sp, x + 100, y - 380, t, 99.2, 1.6, 110);
    },
  };
}, ["#4a6fb0", 0.12]);
