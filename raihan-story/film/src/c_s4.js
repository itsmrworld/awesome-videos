// ================= S9 : the evening mentor =================
function gear(g, r, color) { let d = ""; const n = 10; for (let i = 0; i < n * 2; i++) { const a = i * Math.PI / n, rr = i % 2 ? r * 0.8 : r; d += (i ? "L" : "M") + (Math.cos(a) * rr).toFixed(1) + "," + (Math.sin(a) * rr).toFixed(1); } const e = E("g", {}, g); path(e, d + "Z", color); E("circle", { r: r * 0.3, fill: "#1b1f2a" }, e); return e; }
const MENTOR2 = Object.assign({}, MENTOR, { dress: "#d9cdb0", dressHem: "#b3a47e", rim: 0.5 });
scene("mentor", 160.4, 197.8, (g) => {
  const sky = rect(g, 0, 0, 1920, 820, lgrad([[0, "#2a2a52"], [0.55, "#b25f6a"], [1, "#f2a86a"]]));
  const skyW = rect(g, 0, 0, 1920, 820, lgrad([[0, "#6fa0d8"], [0.5, "#f7c58a"], [1, "#ffe9b8"]]), { opacity: 0 });
  glow(g, 1500, 640, 520, "#ffcf8a", 0.4);
  // far trees and river
  { const r = rng(21); for (let i = 0; i < 16; i++) { const x = i * 130 + r() * 40, h = 180 + r() * 140; E("ellipse", { cx: x, cy: 760 - h * 0.35, rx: 90 + r() * 40, ry: h * 0.5, fill: "#2c2a40" }, g); rect(g, x - 8, 700, 16, 140, "#231f33"); } }
  rect(g, 0, 780, 1920, 300, lgrad([[0, "#4a4a58"], [1, "#25252f"]])); rect(g, 0, 776, 1920, 10, "#6a6a78");
  // lamp post
  rect(g, 1500, 220, 14, 560, "#23232b"); path(g, "M1470,230 L1544,230 L1520,190 L1494,190 Z", "#2a2a33"); const lamp = glow(g, 1507, 240, 420, "#ffd28a", 0.9); glow(g, 1507, 240, 120, "#fff2c8", 0.9);
  // bench
  rect(g, 560, 700, 360, 22, "#5a3b22"); rect(g, 560, 610, 360, 18, "#5a3b22"); rect(g, 560, 610, 14, 160, "#3a2514"); rect(g, 906, 610, 14, 160, "#3a2514"); rect(g, 590, 722, 14, 70, "#3a2514"); rect(g, 876, 722, 14, 70, "#3a2514");
  const hM = halo(g, 1200, 700, 260, "#ffe3a0");
  const R = person(g, RAIHAN), M = person(g, MENTOR2);
  const club = E("g", { opacity: 0 }, g); path(club, "M-8,-90 L8,-90 L12,70 L-12,70 Z", "#6a4a2a"); path(club, "M-8,-90 L8,-90 L10,-70 L-10,-70 Z", "#8a6a3a"); const clubRed = glow(club, 0, 0, 160, "#ff5a3a", 0);
  const gears = []; for (let i = 0; i < 5; i++) gears.push(gear(g, 40 + (i % 3) * 14, ["#8a95a8", "#6f7b90", "#a7b0c0"][i % 3]));
  const one = txt(g, "১ সেকেন্ড", 1180, 470, 46, "#cfe2ff", { "text-anchor": "middle", opacity: 0 });
  const bp = E("g", { opacity: 0 }, g);
  rect(bp, 360, 140, 1200, 560, "#0e2a52", { rx: 18, opacity: 0.88 }); { for (let i = 0; i < 24; i++) path(bp, `M${360 + i * 50},140 L${360 + i * 50},700`, "none", { stroke: "#2c5a98", "stroke-width": 1, opacity: 0.5 }); for (let i = 0; i < 12; i++) path(bp, `M360,${140 + i * 50} L1560,${140 + i * 50}`, "none", { stroke: "#2c5a98", "stroke-width": 1, opacity: 0.5 }); }
  const bpBoxes = [[440, 260, 220, 110], [780, 260, 220, 110], [1120, 260, 220, 110], [610, 480, 220, 110], [950, 480, 220, 110]].map(([x, y, w, h]) => { const b = rect(bp, x, y, w, h, "none", { stroke: "#9fd0ff", "stroke-width": 4, rx: 12, "stroke-dasharray": 2 * (w + h), "stroke-dashoffset": 2 * (w + h) }); return [b, 2 * (w + h)]; });
  const bpArr = [["M660,315 L780,315", 120], ["M1000,315 L1120,315", 120], ["M890,370 L720,480", 200], ["M1230,370 L1060,480", 200]].map(([d, L]) => [path(bp, d, "none", { stroke: "#ffd24a", "stroke-width": 5, "stroke-dasharray": L, "stroke-dashoffset": L, "stroke-linecap": "round" }), L]);
  const dim = rect(g, 0, 0, 1920, 1080, "#050810", { opacity: 0 });
  return {
    cam: [[160.4, 900, 600, 1.0], [166.5, 1000, 610, 1.18], [171.0, 1040, 600, 1.35], [176.0, 960, 590, 1.2], [183.0, 900, 640, 1.38], [187.5, 960, 560, 1.1], [193.0, 960, 520, 1.0], [197.8, 960, 540, 1.0]],
    grade: ["#d98a7a", 0.1], motes: ["#ffd9a0", 0.5],
    upd(t) {
      const warm = ramp(t, 184.0, 190.0);
      skyW.setAttribute("opacity", warm.toFixed(2)); lamp.setAttribute("opacity", (0.9 - 0.4 * warm).toFixed(2));
      // Raihan arrives and sits
      let rx = 700, sit = true, rlean = 14, rtilt = 20, ra = [34, -128], rb = [18, -120], walk = null, face = "r", ry = 780;
      if (t < 163.4) { rx = 330 + lin(t, 160.4, 163.4) * 370; sit = false; walk = t * 7; rlean = 10; rtilt = 16; ra = [20, -118]; rb = [-18, -118]; ry = 960; }
      else if (t < 171.0) { rlean = 14 - 4 * ramp(t, 167.8, 170.5); rtilt = 20 - 8 * ramp(t, 167.8, 170.5); }
      else if (t < 176.6) { sit = false; ry = 960; rx = 760; rlean = 4; rtilt = 4; ra = [70, -190 - 14 * Math.sin(t * 3)]; rb = [40, -170]; }
      else if (t < 184) { sit = false; ry = 960; rx = 760; const bend = ramp(t, ph("u34", 0.5), ph("u34", 0.7)); rlean = 4 + 20 * bend; rtilt = 4 + 14 * bend; ra = [50, -180 + 30 * bend]; rb = [30, -170 + 30 * bend]; }
      else { sit = false; ry = 960; rx = 760; const up = ramp(t, 184.4, 188.5); rlean = 24 * (1 - up); rtilt = 18 * (1 - up) - 6 * up; ra = [56 + 20 * up, -150 - 60 * up]; rb = [30, -150 - 40 * up]; }
      R.set({ x: rx, y: ry, sc: 1.5, face, sit, walk, bob: Math.sin(t * 1.2) * 1.2, lean: rlean, tilt: rtilt, armF: ra, armB: rb });
      // mentor walks in at "আমার দেখা হলো"
      const mi = ramp(t, 163.0, 167.0);
      const talkM = speaking(t, ["u33", "u34"]);
      let mx = 1700 - 520 * mi, ma = [30, -126], mb = [-30, -126];
      if (t >= 167.0) { const s = Math.sin(t * 3); ma = [70 + 6 * s, -176 - 16 * Math.abs(s)]; if (talkM) { ma = [80 + 14 * Math.sin(t * 4), -190 - 18 * Math.abs(Math.sin(t * 2.7))]; mb = [-40, -140]; } }
      M.set({ x: mx, y: 960, sc: 1.52, face: "l", walk: mi < 1 ? t * 7 : null, bob: Math.sin(t * 1.1) * 1.0, lean: -2, tilt: talkM ? Math.sin(t * 3.3) * 3 : 0, armF: ma, armB: mb });
      hM.setAttribute("opacity", (speaking(t, ["u33", "u34"]) ? 0.4 : 0).toFixed(2)); hM.setAttribute("transform", `translate(${mx - 1200},0)`);
      // the wrong weapon (u33)
      const cw = ramp(t, 171.4, 172.2) * (1 - ramp(t, 175.8, 176.6));
      club.setAttribute("opacity", cw.toFixed(2)); club.setAttribute("transform", `translate(${rx + 1.5 * 78},${ry + 1.5 * (-200)}) rotate(${(20 + 10 * Math.sin(t * 2.5)).toFixed(0)}) scale(1.4)`);
      clubRed.setAttribute("opacity", (ramp(t, ph("u33", 0.55), ph("u33", 0.7)) * cw * 0.8).toFixed(2));
      // technology does it in one second, but he carries the gears on his shoulders (u34)
      const g1 = ph("u34", 0.0), g2 = ph("u34", 0.5);
      gears.forEach((e, i) => {
        let x = 1150 + (i - 2) * 90, y = 330 + (i % 2) * 70 - 20 * Math.sin(t * 2 + i), s = 1, op = 0, rot = t * (i % 2 ? 40 : -30);
        if (t > g1 && t < g2) { op = ramp(t, g1, g1 + 0.4); }
        else if (t >= g2 && t < 187) { const u = easeOut((t - g2) / 1.4); op = 1; x = x + (rx + 1.5 * (-10 + (i - 2) * 22) - x) * u; y = y + (ry - 1.5 * (250 + i * 18) - y) * u; }
        else if (t >= 187) { const u = ramp(t, 187, 190.5); op = 1 - u; x = rx + 1.5 * (-10 + (i - 2) * 22); y = ry - 1.5 * (250 + i * 18) - u * 520; }
        e.setAttribute("opacity", op.toFixed(2)); e.setAttribute("transform", `translate(${x.toFixed(0)},${y.toFixed(0)}) rotate(${rot.toFixed(0)}) scale(${(0.8 + 0.1 * i).toFixed(2)})`);
      });
      one.setAttribute("opacity", (ramp(t, ph("u34", 0.12), ph("u34", 0.2)) * (1 - ramp(t, ph("u34", 0.42), ph("u34", 0.5)))).toFixed(2));
      // the blueprint (u36)
      const bu = ramp(t, 192.6, 193.4) * (1 - ramp(t, 197.0, 197.7));
      bp.setAttribute("opacity", bu.toFixed(2));
      bpBoxes.forEach(([b, L], i) => b.setAttribute("stroke-dashoffset", (L * (1 - ramp(t, 193.4 + i * 0.55, 194.2 + i * 0.55))).toFixed(1)));
      bpArr.forEach(([b, L], i) => b.setAttribute("stroke-dashoffset", (L * (1 - ramp(t, 194.2 + i * 0.5, 195.0 + i * 0.5))).toFixed(1)));
      dim.setAttribute("opacity", (0.3 * bu).toFixed(2));
    },
  };
}, ["#d98a7a", 0.1]);

// ================= S10 : the systems — stable servers, automatic payments, custom flows =================
function panel(g, title, sub, color) {
  const p = E("g", { opacity: 0 }, g);
  rect(p, 360, 150, 1200, 720, "#0f1a2c", { rx: 20 }); rect(p, 360, 150, 1200, 70, "#17263d", { rx: 20 }); rect(p, 360, 200, 1200, 20, "#17263d");
  [["#ff6a5a", 396], ["#ffc84a", 424], ["#4acb6a", 452]].forEach(([c, x]) => E("circle", { cx: x, cy: 185, r: 8, fill: c }, p));
  txt(p, title, 520, 196, 30, color, {}); txt(p, sub, 1520, 194, 22, "#8aa0c0", { "text-anchor": "end", "font-weight": 400 });
  return p;
}
scene("systems", 197.8, 237.5, (g) => {
  const bg = rect(g, 0, 0, 1920, 1080, lgrad([[0, "#10223a"], [1, "#1b3454"]]));
  glow(g, 960, 520, 900, "#6fb7ff", 0.18);
  // layer A: dashboards
  const A = E("g", {}, g);
  // 1 SatisfyCloud
  const P1 = panel(A, "SatisfyCloud", "Server Status", "#7be0a0");
  E("circle", { cx: 460, cy: 300, r: 12, fill: "#4acb6a" }, P1); txt(P1, "Fast Server", 490, 312, 34, "#e8f2ff", {}); const up = txt(P1, "Uptime 99.99%", 1500, 312, 34, "#7be0a0", { "text-anchor": "end" });
  rect(P1, 420, 360, 1080, 4, "#22385a");
  const bars1 = []; for (let i = 0; i < 28; i++) { const b = rect(P1, 440 + i * 37, 780, 24, 0, "#4acb6a", { rx: 4 }); bars1.push(b); }
  [0, 1, 2].forEach((i) => { rect(P1, 440 + i * 360, 400, 330, 90, "#17263d", { rx: 14 }); });
  txt(P1, "ওয়েবসাইট স্টেবল", 460, 462, 30, "#cfe2ff", {}); txt(P1, "০ ডাউনটাইম", 820, 462, 30, "#7be0a0", {}); txt(P1, "দ্রুত লোড", 1180, 462, 30, "#cfe2ff", {});
  // 2 TwittPay
  const P2 = panel(A, "TwittPay", "Auto Payment Verified", "#6fb7ff");
  const rows2 = [], chks = []; ["bKash", "Nagad", "bKash", "Nagad", "bKash"].forEach((n, i) => { const r = E("g", { opacity: 0 }, P2); rect(r, 420, 260 + i * 112, 1080, 92, "#17263d", { rx: 14 }); txt(r, n, 450, 318 + i * 112, 32, "#cfe2ff", {}); txt(r, "TrxID " + ["8K2M41", "5P9Q07", "3X7A66", "9D1C20", "7H4B55"][i], 640, 318 + i * 112, 26, "#8aa0c0", { "font-weight": 400 }); txt(r, "৳" + toBn([1250, 890, 2400, 640, 1790][i]), 1180, 318 + i * 112, 32, "#e8f2ff", {}); const ck = E("g", { opacity: 0 }, r); E("circle", { cx: 1440, cy: 306 + i * 112, r: 24, fill: "#1f9a5a" }, ck); path(ck, `M1428,${306 + i * 112} L1438,${316 + i * 112} L1456,${292 + i * 112}`, "none", { stroke: "#fff", "stroke-width": 6, "stroke-linecap": "round", "stroke-linejoin": "round" }); E("circle", { cx: 1440, cy: 306 + i * 112, r: 24, fill: "none", stroke: "#e0a030", "stroke-width": 4, "stroke-dasharray": "6 6" }, r); rows2.push(r); chks.push(ck); });
  const plug = E("g", { opacity: 0 }, P2); rect(plug, -40, -22, 80, 44, "#ffd24a", { rx: 8 }); rect(plug, 40, -12, 30, 8, "#ffd24a"); rect(plug, 40, 4, 30, 8, "#ffd24a");
  // 3 CodeBlender
  const P3 = panel(A, "CodeBlender", "Automated Order Flow", "#ffd24a");
  const nodes = ["অর্ডার", "পেমেন্ট ✓", "প্যাকিং", "কুরিয়ার"].map((s, i) => { const n = E("g", { opacity: 0.25 }, P3); rect(n, 410 + i * 270, 400, 230, 160, "#17263d", { rx: 18, stroke: "#ffd24a", "stroke-width": 3 }); txt(n, s, 525 + i * 270, 490, 30, "#e8f2ff", { "text-anchor": "middle" }); E("circle", { cx: 440 + i * 270, cy: 430, r: 10, fill: "#4acb6a" }, n); return n; });
  const arrows = [0, 1, 2].map((i) => path(P3, `M${640 + i * 270},480 L${680 + i * 270},480 M${668 + i * 270},466 L${680 + i * 270},480 L${668 + i * 270},494`, "none", { stroke: "#ffd24a", "stroke-width": 6, opacity: 0.25, "stroke-linecap": "round" }));
  txt(P3, "নিজের ব্যবসার কাস্টম সিস্টেম", 960, 700, 40, "#ffe9a8", { "text-anchor": "middle" });
  // layer B: the office, calmer, six hours become zero
  const B = E("g", { opacity: 0 }, g); const o = office(B, "c"); skyAt(o, 0.45); clockHands(o, 10, 10); o.parcels.forEach((p) => p.setAttribute("opacity", 1));
  o.wall.setAttribute("fill", lgrad([[0, "#27465f"], [1, "#3f6a86"]]));
  const tick6 = E("g", { opacity: 0 }, B); E("circle", { cx: 960, cy: 300, r: 120, fill: "#0f1a2c", opacity: 0.9 }, tick6); E("circle", { cx: 960, cy: 300, r: 120, fill: "none", stroke: "#22385a", "stroke-width": 14 }, tick6);
  const ring = E("circle", { cx: 960, cy: 300, r: 120, fill: "none", stroke: "#7be0a0", "stroke-width": 14, "stroke-linecap": "round", transform: "rotate(-90 960 300)", "stroke-dasharray": 754, "stroke-dashoffset": 0 }, tick6);
  const big = txt(tick6, "৬", 960, 332, 110, "#e8f2ff", { "text-anchor": "middle" }); txt(tick6, "ঘণ্টা / দিন", 960, 400, 28, "#8aa0c0", { "text-anchor": "middle", "font-weight": 400 });
  const gc = E("g", { opacity: 0 }, B); rect(gc, 0, 0, 420, 260, "#0f1a2c", { rx: 16, opacity: 0.94 }); path(gc, "M24,230 L24,30 M24,230 L396,230", "none", { stroke: "#4a6a95", "stroke-width": 2 });
  const gline = path(gc, "M24,220 C100,200 150,190 210,150 S300,60 396,26", "none", { stroke: "#7be0a0", "stroke-width": 7, "stroke-linecap": "round", "stroke-dasharray": 520, "stroke-dashoffset": 520 }); txt(gc, "নতুন পণ্য ও মার্কেটিং", 24, 28, 24, "#cfe2ff", {});
  const mega = E("g", { opacity: 0 }, B); path(mega, "M-34,-14 L24,-40 L24,40 L-34,14 Z", "#ffd24a"); rect(mega, -52, -14, 22, 28, "#e8b04a", { rx: 4 });
  const wave = [0, 1, 2].map((i) => path(mega, `M${44 + i * 22},-${14 + i * 10} Q${62 + i * 22},0 ${44 + i * 22},${14 + i * 10}`, "none", { stroke: "#ffd24a", "stroke-width": 5, "stroke-linecap": "round" }));
  const sp = sparkle(B, 12);
  return {
    cam: [[197.8, 960, 540, 1.0], [210, 960, 520, 1.06], [222, 960, 540, 1.0], [225, 960, 560, 1.0], [237.5, 1000, 580, 1.12]],
    grade: ["#5a8fd0", 0.1], motes: ["#cfe6ff", 0.4],
    upd(t) {
      const a1 = ramp(t, 197.9, 198.6) * (1 - ramp(t, 204.9, 205.5)), a2 = ramp(t, 205.0, 205.6) * (1 - ramp(t, 213.4, 214.0)), a3 = ramp(t, 213.6, 214.2) * (1 - ramp(t, 222.4, 223.1));
      P1.setAttribute("opacity", a1.toFixed(2)); P2.setAttribute("opacity", a2.toFixed(2)); P3.setAttribute("opacity", a3.toFixed(2));
      const aShow = Math.max(a1, a2, a3); A.setAttribute("opacity", (1 - ramp(t, 223.4, 224.4)).toFixed(2)); B.setAttribute("opacity", ramp(t, 223.4, 224.6).toFixed(2));
      bars1.forEach((b, i) => { const h = 40 + 24 * Math.sin(i * 0.8 + t * 1.2) + 20; const hh = h * ramp(t, 198.4 + i * 0.03, 199.6 + i * 0.03); b.setAttribute("height", hh.toFixed(1)); b.setAttribute("y", (860 - hh).toFixed(1)); });
      up.textContent = "Uptime " + (99 + 0.99 * clamp((t - 198.5) / 2)).toFixed(2).replace(/\d/g, (d) => d) + "%";
      rows2.forEach((r, i) => r.setAttribute("opacity", ramp(t, ph("u38", 0.05 + i * 0.09), ph("u38", 0.1 + i * 0.09)).toFixed(2)));
      chks.forEach((r, i) => r.setAttribute("opacity", ramp(t, ph("u38", 0.55 + i * 0.06), ph("u38", 0.6 + i * 0.06)).toFixed(2)));
      nodes.forEach((n, i) => n.setAttribute("opacity", (0.25 + 0.75 * ramp(t, ph("u39", 0.12 + i * 0.12), ph("u39", 0.17 + i * 0.12))).toFixed(2)));
      arrows.forEach((a, i) => a.setAttribute("opacity", (0.25 + 0.75 * ramp(t, ph("u39", 0.2 + i * 0.12), ph("u39", 0.26 + i * 0.12))).toFixed(2)));
      plug.setAttribute("opacity", (ramp(t, ph("u38", 0.78), ph("u38", 0.84)) * (1 - ramp(t, ph("u38", 0.97), ph("u38", 1.0)))).toFixed(2)); plug.setAttribute("transform", `translate(${(1100 + 300 * (1 - easeOut((t - ph("u38", 0.78)) / 0.8))).toFixed(0)},210)`);
      // six hours -> zero (u41)
      const z = clamp((t - ph("u41", 0.45)) / 3.0);
      tick6.setAttribute("opacity", (ramp(t, 224.8, 225.6) * (1 - ramp(t, 231.0, 232.0))).toFixed(2)); big.textContent = toBn(Math.max(0, Math.round(6 * (1 - z)))); ring.setAttribute("stroke-dashoffset", (754 * z).toFixed(1));
      ring.setAttribute("stroke", mixc("#7be0a0", "#ffd24a", z));
      drawSparkles(sp, 960, 300, t, ph("u41", 0.88), 1.2, 170);
      // relaxed owner
      const rel = ramp(t, 226.5, 229.0);
      o.R.set({ x: 1060, y: 905, sc: 1.55, face: "l", sit: true, bob: Math.sin(t * 1.0) * 1.4, lean: -8 * rel, tilt: -6 * rel, armF: [-8 * rel + 30, -250 * rel - 170 * (1 - rel) + 0], armB: [-20, -230 * rel - 150 * (1 - rel)] });
      skyAt(o, 0.42 + 0.02 * Math.sin(t * 0.2));
      gc.setAttribute("opacity", ramp(t, ph("u42", 0.55), ph("u42", 0.62)).toFixed(2)); gc.setAttribute("transform", "translate(1060,430)");
      gline.setAttribute("stroke-dashoffset", (520 * (1 - ramp(t, ph("u42", 0.6), ph("u42", 0.98)))).toFixed(1));
      mega.setAttribute("opacity", (ramp(t, ph("u42", 0.15), ph("u42", 0.25)) * (1 - ramp(t, ph("u42", 0.5), ph("u42", 0.56)))).toFixed(2)); mega.setAttribute("transform", `translate(560,560) rotate(-12) scale(${(1.4 + 0.1 * Math.sin(t * 6)).toFixed(2)})`);
    },
  };
}, ["#5a8fd0", 0.1]);
