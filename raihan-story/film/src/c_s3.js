// ================= shared: Raihan's one-man office =================
function office(g, o) {
  const wall = rect(g, 0, 0, 1920, 900, lgrad([[0, "#1c3046"], [1, "#2a4560"]]));
  rect(g, 0, 880, 1920, 200, lgrad([[0, "#3a2f28"], [1, "#150f0c"]])); rect(g, 0, 872, 1920, 12, "#54473a");
  // window with a sky that can run a whole day
  rect(g, 1300, 90, 360, 440, "#241b16"); const sky = rect(g, 1318, 108, 324, 404, "#0b1424"); rect(g, 1474, 108, 8, 404, "#241b16"); rect(g, 1318, 298, 324, 8, "#241b16");
  const sun = E("circle", { r: 34, fill: "#fff0b8", opacity: 0 }, g), moon = E("circle", { r: 26, fill: "#eef0e0", opacity: 0 }, g);
  const winMask = E("clipPath", { id: "wmask" + o.id }, defs); E("rect", { x: 1318, y: 108, width: 324, height: 404 }, winMask);
  sun.setAttribute("clip-path", `url(#wmask${o.id})`); moon.setAttribute("clip-path", `url(#wmask${o.id})`);
  path(g, "M1318,512 L1318,430 L1370,400 L1420,440 L1470,380 L1530,430 L1590,396 L1642,440 L1642,512 Z", "#101a2a", { opacity: 0.9 });
  const wglow = glow(g, 1480, 300, 460, "#ffe0a0", 0);
  // wall clock
  E("circle", { cx: 330, cy: 250, r: 86, fill: "#2a2018" }, g); E("circle", { cx: 330, cy: 250, r: 76, fill: "#f4ecd8" }, g);
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; path(g, `M${330 + Math.sin(a) * 66},${250 - Math.cos(a) * 66} L${330 + Math.sin(a) * 72},${250 - Math.cos(a) * 72}`, "none", { stroke: "#333", "stroke-width": 3 }); }
  const hh = E("path", { stroke: "#222", "stroke-width": 6, "stroke-linecap": "round", fill: "none" }, g), mh = E("path", { stroke: "#222", "stroke-width": 4, "stroke-linecap": "round", fill: "none" }, g);
  // shelf
  rect(g, 560, 360, 520, 12, "#4a3828"); [[590, "#d96c4a"], [660, "#e4b64a"], [730, "#5aa27a"], [800, "#7a62b8"]].forEach(([x, c]) => rect(g, x, 322, 56, 38, c, { rx: 5 }));
  // parcels (right)
  const parcels = []; [[1440, 810, 150, 100], [1600, 830, 120, 80], [1470, 720, 130, 90], [1630, 760, 110, 70], [1530, 640, 120, 80], [1380, 740, 70, 70]].forEach(([x, y, w, h]) => { const p = E("g", { opacity: 0 }, g); rect(p, x, y, w, h, "#b98a58"); rect(p, x + w / 2 - 6, y, 12, h, "#e6d3a8", { opacity: 0.7 }); parcels.push(p); });
  // desk
  rect(g, 480, 790, 900, 26, "#7a5636", { rx: 3 }); rect(g, 520, 816, 22, 100, "#4a3320"); rect(g, 1320, 816, 22, 100, "#4a3320");
  // notebook
  const nb = E("g", {}, g); rect(nb, 520, 770, 170, 22, "#f3ead0", { rx: 2 }); for (let i = 0; i < 3; i++) path(nb, `M530,${778 + i * 5} L680,${778 + i * 5}`, "none", { stroke: "#9aa", "stroke-width": 1 });
  // laptop (screen toward us)
  path(g, "M810,790 L1010,790 L1030,650 L830,650 Z", "#1a2230");
  const screen = E("g", {}, g); path(screen, "M838,658 L1022,658 L1004,782 L822,782 Z", "#0e1726");
  glow(g, 920, 720, 280, "#8fd0ff", 0.4);
  const scr = E("g", { "clip-path": `url(#scrclip${o.id})` }, g);
  const sclip = E("clipPath", { id: "scrclip" + o.id }, defs); E("path", { d: "M838,658 L1022,658 L1004,782 L822,782 Z" }, sclip);
  const uiG = E("g", {}, scr);
  // lamp
  rect(g, 440, 650, 8, 140, "#222"); path(g, "M400,664 L490,664 L462,620 L428,620 Z", "#e8b04a"); const lampG = glow(g, 450, 664, 300, "#ffbd5a", 0.8);
  const R = person(g, RAIHAN);
  rect(g, 480, 818, 900, 5, "#000", { opacity: 0.22 });
  const phone = E("g", {}, g); rect(phone, 1130, 770, 40, 20, "#1b1b22", { rx: 3 }); const phGlow = glow(phone, 1150, 772, 90, "#bfe3ff", 0);
  return { wall, sky, sun, moon, wglow, hh, mh, parcels, nb, uiG, R, lampG, phGlow, scr };
}
function clockHands(o, hour, minute) {
  const ha = hour * Math.PI / 6, ma = minute * Math.PI / 30;
  o.hh.setAttribute("d", `M330,250 L${330 + Math.sin(ha) * 40},${250 - Math.cos(ha) * 40}`); o.mh.setAttribute("d", `M330,250 L${330 + Math.sin(ma) * 60},${250 - Math.cos(ma) * 60}`);
}
// sky: day in [0..1): 0 night, .15 dawn, .35 noon, .65 dusk, .85 night
function skyAt(o, d) {
  const K = [[0, "#0b1424"], [0.12, "#2b3d63"], [0.2, "#f0a870"], [0.35, "#8cc8f0"], [0.6, "#8cc8f0"], [0.7, "#f08a5a"], [0.8, "#2b3556"], [1, "#0b1424"]];
  let c = K[0][1];
  for (let i = 0; i < K.length - 1; i++) if (d >= K[i][0] && d <= K[i + 1][0]) c = mixc(K[i][1], K[i + 1][1], (d - K[i][0]) / (K[i + 1][0] - K[i][0]));
  o.sky.setAttribute("fill", c);
  const day = d > 0.12 && d < 0.75, a = (d - 0.15) / 0.6 * Math.PI;
  o.sun.setAttribute("opacity", day ? 1 : 0); o.sun.setAttribute("cx", 1318 + 324 * clamp((d - 0.15) / 0.6)); o.sun.setAttribute("cy", 440 - Math.sin(clamp((d - 0.15) / 0.6) * Math.PI) * 300);
  const nightPh = d < 0.15 ? d + 0.25 : d - 0.75; o.moon.setAttribute("opacity", day ? 0 : 1); o.moon.setAttribute("cx", 1318 + 324 * clamp(nightPh / 0.4)); o.moon.setAttribute("cy", 440 - Math.sin(clamp(nightPh / 0.4) * Math.PI) * 280);
  o.wglow.setAttribute("opacity", (day ? 0.5 * Math.sin(clamp((d - 0.12) / 0.63) * Math.PI) : 0).toFixed(3));
}
function bubble(g, w) { const b = E("g", { opacity: 0 }, g); rect(b, 0, 0, w, 46, "#f4ead0", { rx: 14 }); rect(b, 12, 12, w * 0.6, 7, "#9aa7b8", { rx: 3 }); rect(b, 12, 26, w * 0.4, 7, "#b9c3d0", { rx: 3 }); path(b, "M20,46 L10,62 L38,46 Z", "#f4ead0"); return b; }

// ================= S7 : day and night, doing everything alone =================
scene("grind", 101.55, 128.7, (g) => {
  const o = office(g, "a");
  const t24 = (f) => ph("u24", f);
  const bubs = []; for (let i = 0; i < 6; i++) bubs.push(bubble(g, 150 + (i % 3) * 30));
  const ord = txt(g, "অর্ডার ১২", 920, 604, 34, "#ffe08a", { "text-anchor": "middle", opacity: 0 });
  const hearts = []; for (let i = 0; i < 9; i++) hearts.push(E("path", { d: "M0,6 C-14,-8 -6,-18 0,-9 C6,-18 14,-8 0,6 Z", fill: i % 3 ? "#ff7a8a" : "#ffd24a", opacity: 0 }, g));
  const shadows = []; for (let i = 0; i < 5; i++) shadows.push(E("path", { d: "M0,0 Q60,-120 20,-260 Q-40,-140 -70,-60 Z", fill: "#07050c", opacity: 0 }, g));
  const warn = E("g", { opacity: 0 }, g); path(warn, "M0,-46 L44,32 L-44,32 Z", "#e0412f"); txt(warn, "!", 0, 22, 44, "#fff", { "text-anchor": "middle" });
  const rows = []; for (let i = 0; i < 4; i++) rows.push(txt(o.nb, ["TrxID 8K2M41", "TrxID 5P9Q07", "TrxID 3X7A66", "TrxID 9D1C20"][i], 528, 776 + i * 0, 9, "#2b3a66", { opacity: 0, "font-weight": 400 }));
  const scrTxt = []; const sr = (i, w, y, c) => rect(o.uiG, 850, y, w, 10, c, { rx: 3 });
  for (let i = 0; i < 6; i++) { scrTxt.push(sr(i, 120 - (i % 3) * 20, 674 + i * 17, i % 2 ? "#6fb7ff" : "#c9e6ff")); scrTxt[i].setAttribute("opacity", 0); }
  return {
    cam: [[101.55, 960, 560, 1.0], [110.0, 980, 600, 1.15], [119.0, 1000, 600, 1.2], [124.0, 960, 580, 1.0], [128.7, 960, 560, 1.12]],
    grade: ["#3f6fb0", 0.1], motes: ["#cfe0ff", 0.4],
    upd(t) {
      // fast clock + sky cycle for "দিন-রাত এক করা"
      const run = lin(t, 101.9, 123.5);
      const dayP = t < 105.0 ? (0.1 + lin(t, 101.9, 105.0) * 0.1) : (0.12 + ramp(t, 105.2, 119.5) * 0.88);
      skyAt(o, dayP % 1.0001);
      clockHands(o, 5 + (t - 101.55) * 0.28, (t - 101.55) * 9);
      o.lampG.setAttribute("opacity", (0.8 - 0.5 * Math.sin(clamp((dayP - 0.15) / 0.6) * Math.PI) * (dayP < 0.8 ? 1 : 0)).toFixed(2));
      // parcels grow with the orders
      const np = t < 111.5 ? 0 : t < 113 ? 1 : t < 114 ? 2 : t < 117 ? 3 : t < 120.5 ? 4 : t < 122.5 ? 5 : 6;
      o.parcels.forEach((p, i) => p.setAttribute("opacity", i < np ? 1 : 0));
      // poses
      const typing = Math.sin(t * 12);
      let a = [76 + typing * 4, -160], b = [58, -156 + Math.sin(t * 12 + 1) * 3], lean = 2, tilt = 0;
      const wrap = t >= t24(0.22) && t < t24(0.4), note = t >= t24(0.56) && t < 119.6;
      if (wrap) { a = [-34 + Math.sin(t * 7) * 10, -118 + Math.sin(t * 5) * 10]; b = [-60, -112]; lean = 12; }
      if (note) { a = [-72 + Math.sin(t * 9) * 8, -142]; b = [-40, -138]; lean = 10; tilt = 10; }
      if (t > 124.2) { a = [34, -250 + Math.sin(t * 3) * 6]; lean = 10; tilt = 14; }
      o.R.set({ x: 1060, y: 905, sc: 1.55, face: "l", sit: true, bob: Math.sin(t * 1.3) * 1.2, lean, tilt, armF: a, armB: b });
      // messages popping out of the laptop (u24a)
      bubs.forEach((e, i) => { const u = ((t - t24(0.02) - i * 0.28) % 2.2) / 2.2; const on = t >= t24(0.02) && t < t24(0.24) && u >= 0 && u < 1; e.setAttribute("opacity", on ? (Math.sin(u * Math.PI) * 0.95).toFixed(2) : 0); e.setAttribute("transform", `translate(${(1020 + (i % 3) * 56).toFixed(0)},${(640 - u * 150 - (i % 2) * 40).toFixed(0)})`); });
      // laptop shows orders
      const ou = ramp(t, t24(0.4), t24(0.45)) * (1 - ramp(t, t24(0.56), t24(0.6)));
      scrTxt.forEach((e, i) => e.setAttribute("opacity", ((ou > 0.5 || (t > 101.5 && t < 110) || t > 119.5) ? 0.5 + 0.4 * Math.sin(t * 2 + i) : 0.2).toFixed(2)));
      o.phGlow.setAttribute("opacity", (Math.max(0, Math.sin(t * 5)) * (t > t24(0.0) && t < t24(0.25) ? 1 : 0)).toFixed(2));
      rows.forEach((e, i) => { e.setAttribute("opacity", note && t > t24(0.56 + i * 0.1) ? 1 : 0); });
      // reputation + order counter (u25)
      const rep = (t - ph("u25", 0)) / 3.9;
      ord.setAttribute("opacity", (t > ph("u25", 0.45) && t < 124.3 ? 0.95 : 0).toFixed(2)); ord.textContent = "অর্ডার " + toBn(Math.round(12 + 75 * clamp((t - ph("u25", 0.45)) / 3.0)));
      hearts.forEach((e, i) => { const u = ((t - ph("u25", 0.02) - i * 0.3) % 3.0) / 3.0; const on = t >= ph("u25", 0.02) && t < 124.2 && u >= 0 && u < 1; e.setAttribute("opacity", on ? Math.sin(u * Math.PI).toFixed(2) : 0); e.setAttribute("transform", `translate(${(900 + (i - 4) * 46 + Math.sin(u * 6 + i) * 20).toFixed(0)},${(640 - u * 260).toFixed(0)}) scale(${1 + (i % 3) * 0.4})`); });
      // invisible dangers (u26)
      const dg = ramp(t, 124.4, 126.5) * (1 - ramp(t, 128.0, 128.7));
      shadows.forEach((e, i) => { e.setAttribute("opacity", (0.55 * dg).toFixed(2)); const dir = i % 2 ? 1 : -1; e.setAttribute("transform", `translate(${(960 + dir * (900 - 360 * dg) + (i - 2) * 30).toFixed(0)},${(1000 - 80 * dg).toFixed(0)}) scale(${dir * (1.2 + i * 0.15)},1)`); });
      warn.setAttribute("opacity", (dg * (0.6 + 0.4 * Math.sin(t * 9))).toFixed(2)); warn.setAttribute("transform", `translate(1090,520) scale(${1.4 + 0.3 * dg})`);
      o.wall.setAttribute("opacity", 1);
    },
  };
}, ["#3f6fb0", 0.1]);
function toBn(n) { return String(n).replace(/[0-9]/g, (d) => "০১২৩৪৫৬৭৮৯"[d]); }

// ================= S8 : the invisible dangers pile up =================
scene("trouble", 128.7, 160.4, (g) => {
  const o = office(g, "b");
  skyAt(o, 0.02); clockHands(o, 3, 0);
  o.parcels.forEach((p) => p.setAttribute("opacity", 1));
  const spin = E("g", {}, g), spinArc = path(spin, "M0,-26 A26,26 0 1 1 -26,0", "none", { stroke: "#6fb7ff", "stroke-width": 7, "stroke-linecap": "round" });
  const slow = txt(g, "লোড হচ্ছে…", 930, 770, 17, "#9fd0ff", { "text-anchor": "middle", "font-weight": 400 });
  // customers leaving: small faceless figures
  const cust = [0, 1, 2].map((i) => person(g, { skin: ["#b98058", "#c89068", "#a87048"][i], shirt: ["#8a3b3b", "#3b6a8a", "#6a8a3b"][i], pants: "#2a2d36", hair: "#18110d" }));
  const miss = E("g", { opacity: 0 }, g); path(miss, "M-24,-24 L24,24 M24,-24 L-24,24", "none", { stroke: "#e0412f", "stroke-width": 10, "stroke-linecap": "round" });
  const review = E("g", { opacity: 0 }, g); rect(review, -150, -50, 300, 100, "#f6efe0", { rx: 16 }); txt(review, "★☆☆☆☆", -128, -4, 44, "#e0a030", {}); txt(review, "খারাপ সার্ভিস!", -128, 36, 28, "#7a2f2f", {}); path(review, "M-30,50 L-50,76 L0,50 Z", "#f6efe0");
  const bars = E("g", { opacity: 0 }, g); for (let i = 0; i < 13; i++) rect(bars, 40 + i * 150, -20, 22, 1120, "#14141a", { rx: 6 });
  rect(bars, 0, 220, 1920, 26, "#14141a"); rect(bars, 0, 820, 1920, 26, "#14141a");
  const chart = E("g", { opacity: 0 }, g); rect(chart, 0, 0, 340, 200, "#101a2a", { rx: 10, opacity: 0.92 }); path(chart, "M20,160 L20,20 M20,160 L320,160", "none", { stroke: "#9fb4d0", "stroke-width": 2 });
  const line = path(chart, "M20,150 L90,110 L150,70 L210,60 L260,60 L320,60", "none", { stroke: "#7be0a0", "stroke-width": 5, "stroke-linecap": "round" });
  txt(chart, "লাভ", 30, 36, 22, "#cfe2ff", {});
  const night = rect(g, 0, 0, 1920, 1080, "#04060c", { opacity: 0 });
  const lampGlow2 = glow(g, 450, 664, 360, "#ffbd5a", 0.8);
  return {
    cam: [[128.7, 960, 580, 1.05], [137.0, 1000, 620, 1.2], [143.0, 960, 580, 1.0], [148.5, 960, 560, 1.0], [152.9, 1020, 640, 1.2], [160.4, 960, 580, 1.05]],
    grade: ["#4a5f95", 0.14], motes: ["#cfe0ff", 0.25],
    upd(t) {
      const ph27 = (f) => ph("u27", f);
      const slowU = ramp(t, ph27(0.18), ph27(0.3));
      spin.setAttribute("opacity", slowU.toFixed(2)); slow.setAttribute("opacity", slowU.toFixed(2)); spin.setAttribute("transform", `translate(920,716) rotate(${(t * 220 % 360).toFixed(0)})`);
      o.uiG.setAttribute("opacity", 1 - slowU);
      // customers leave
      cust.forEach((p, i) => { const t0 = ph27(0.52) + i * 0.7; const u = clamp((t - t0) / 3.2); const turn = t < t0; const vis = t > ph27(0.46) && t < 144 ? 1 : 0;
        p.g.setAttribute("opacity", vis);
        p.set({ x: 560 + i * 110 + (turn ? 0 : u * 1300 * (i % 2 ? -1 : 1) * 0 + u * 1400), y: 1040, sc: 0.62, face: turn ? "l" : "r", walk: turn ? null : t * 10, bob: 0, lean: turn ? 0 : 6, tilt: 0, armF: turn ? [26, -150] : null }); });
      // missed payment (u28)
      const ph28 = (f) => ph("u28", f);
      miss.setAttribute("opacity", (ramp(t, ph28(0.12), ph28(0.2)) * (1 - ramp(t, ph28(0.5), ph28(0.6)))).toFixed(2)); miss.setAttribute("transform", `translate(640,780) scale(${1.2 + 0.4 * Math.sin(t * 3)})`);
      review.setAttribute("opacity", (ramp(t, ph28(0.55), ph28(0.65)) * (1 - ramp(t, 142.6, 143.0))).toFixed(2)); review.setAttribute("transform", `translate(1060,${(520 - 12 * Math.sin(t * 2)).toFixed(0)})`);
      // prisoner of the business (u29)
      const jail = ramp(t, ph("u29", 0.55), ph("u29", 0.85));
      bars.setAttribute("opacity", jail.toFixed(2)); bars.setAttribute("transform", `translate(0,${(-1100 * (1 - easeOut(jail))).toFixed(0)})`);
      clockHands(o, 3, 0);
      o.lampG.setAttribute("opacity", 0.8); lampGlow2.setAttribute("opacity", (0.7 + 0.2 * Math.sin(t * 8) * (t > 152 ? 1 : 0)).toFixed(2));
      // 3 AM, flat profit (u30)
      const slump = ramp(t, 153.2, 155.0);
      night.setAttribute("opacity", (0.36 * ramp(t, 152.5, 154.5)).toFixed(2));
      chart.setAttribute("opacity", (ramp(t, ph("u30", 0.55), ph("u30", 0.62))).toFixed(2)); chart.setAttribute("transform", "translate(1000,250) scale(1.2)");
      let a = [76 + Math.sin(t * 12) * 4, -160], b = [58, -156], lean = 2, tilt = 0;
      if (t > 137 && t < 143) { a = [76 + Math.sin(t * 14) * 6, -160]; lean = 6; }
      if (t > 143 && t < 150) { a = [40, -240]; b = [-20, -230]; lean = 10; tilt = 10; }
      if (t > 150) { a = [60 - 20 * slump, -170 + 60 * slump]; b = [40, -150]; lean = 8 + 18 * slump; tilt = 14 + 20 * slump; }
      o.R.set({ x: 1060, y: 905, sc: 1.55, face: "l", sit: true, bob: Math.sin(t * 1.0) * 1.0, lean, tilt, armF: a, armB: b });
      o.phGlow.setAttribute("opacity", (t > 137.5 && t < 141 ? Math.max(0, Math.sin(t * 8)) : 0).toFixed(2));
    },
  };
}, ["#4a5f95", 0.14]);
