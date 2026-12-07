// ---------- camera ----------
const CAM = [
  [0, 3060, 640, 1.0], [8, 2880, 640, 1.04], [17, 2380, 650, 1.12], [26, 2160, 650, 1.22], [34, 2000, 650, 1.32],
  [45, 1815, 640, 1.72], [52, 1795, 662, 2.15], [69, 1800, 668, 2.32], [88, 1810, 662, 2.46],
  [92.5, 1950, 650, 1.38], [97.5, 1960, 650, 1.2], [112, 1180, 640, 1.06], [126.7, 1050, 650, 1.12],
  [150, 1450, 650, 1.18], [175, 1700, 650, 1.26], [200, 1760, 652, 1.36], [211, 1775, 655, 1.44],
  [226, 1790, 660, 1.46], [240, 1810, 652, 1.3], [262, 1830, 648, 1.2], [275, 1950, 648, 1.1], [292.32, 2150, 640, 0.92],
];
const shakes = []; // [t0, amp, dur]

function shakeAt(t) {
  let sx = 0, sy = 0;
  for (const s of shakes) {
    const u = t - s[0];
    if (u < 0 || u > s[2]) continue;
    const e = Math.pow(1 - u / s[2], 2) * s[1];
    sx += Math.sin(u * 61) * e; sy += Math.cos(u * 53) * e * 0.7;
  }
  return [sx, sy];
}

// ---------- rain ----------
const rainCv = document.getElementById("rain"), rctx = rainCv.getContext("2d");
const drops = [];
{
  const r = rng(3);
  const mk = (n, len, spd, a, wd) => { for (let i = 0; i < n; i++) drops.push({ x: r() * 2400 - 200, y: r() * 1300, len, spd, a, wd, k: r() }); };
  mk(130, 22, 1100, 0.24, 1.2); mk(110, 38, 1700, 0.33, 1.6); mk(50, 78, 2400, 0.45, 2.2);
  drops.sort((a, b) => a.k - b.k);
}
const splashes = [];
{ const r = rng(8); for (let i = 0; i < 70; i++) splashes.push({ x: r() * 1920, y: r(), ph: r() * 3, k: r() }); }
function drawRain(t, inten, gys) {
  rctx.clearRect(0, 0, 1920, 1080);
  if (inten < 0.01) return;
  const n = Math.floor(drops.length * inten);
  rctx.lineCap = "round";
  for (let i = 0; i < n; i++) {
    const d = drops[i];
    const y = (d.y + t * d.spd) % 1300 - 110;
    const x = ((d.x - (y + 110) * 0.2) % 2400 + 2400) % 2400 - 240;
    rctx.strokeStyle = `rgba(190,215,240,${d.a * (0.5 + 0.5 * inten)})`;
    rctx.lineWidth = d.wd;
    rctx.beginPath(); rctx.moveTo(x, y); rctx.lineTo(x - d.len * 0.2, y + d.len); rctx.stroke();
  }
  const ns = Math.floor(splashes.length * inten);
  for (let i = 0; i < ns; i++) {
    const s = splashes[i], ph = ((t * 1.6 + s.ph) % 1);
    const yy = Math.max(gys + 24, 640) + s.y * (1080 - Math.max(gys + 24, 640) - 10);
    rctx.strokeStyle = `rgba(200,225,250,${(1 - ph) * 0.35})`; rctx.lineWidth = 1.4;
    rctx.beginPath(); rctx.ellipse(s.x, yy, 3 + ph * 16 * (0.6 + s.k), (3 + ph * 16 * (0.6 + s.k)) * 0.28, 0, 0, 6.283); rctx.stroke();
  }
}

// ---------- grain (static noise, seeded) ----------
{
  const c = document.getElementById("grain"), g = c.getContext("2d");
  const im = g.createImageData(480, 270), r = rng(12345);
  for (let i = 0; i < im.data.length; i += 4) { const v = 90 + r() * 120; im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = 255; }
  g.putImageData(im, 0, 0);
  c.style.width = "1920px"; c.style.height = "1080px";
}

// ---------- state helpers ----------
const walkPh = (t, t0, f) => (t - t0) * f;
function narState(t) {
  let s = { x: 3040, y: 852, face: "l", walk: null, run: false, lean: 0, sit: false, bob: Math.sin(t * 1.6) * 1.4, tilt: 0, armF: null, armB: null, cup: false };
  if (t < 5.6) {
    const u = t / 5.6;
    s.x = 3980 - 940 * (1 - Math.pow(1 - u, 2.2)); s.walk = t * 14; s.run = true; s.lean = 9; s.bob = Math.abs(Math.sin(t * 14)) * -5;
  } else if (t < 12) {
    const u = t - 5.6;
    s.lean = 8 * Math.exp(-u * 0.7); s.bob = Math.sin(u * 6) * 4 * Math.exp(-u * 0.6);
    s.armF = [26, -112]; s.armB = [-22, -114];
  } else if (t < 36) { /* idle under the shelter */ }
  else if (t < 45) {
    const u = sm((t - 36) / 8.6);
    s.x = 3040 + (1885 - 3040) * u; s.walk = (t - 36) * 8.4; s.bob = Math.abs(Math.sin((t - 36) * 8.4)) * -3;
    if (u > 0.98) s.walk = null;
    s.y = 852 + (846 - 852) * u;
  } else if (t < 90) {
    s.x = 1885; s.y = 846;
    s.bob = Math.sin(t * 1.3) * 1.2;
    if (t >= 52.4 && t < 59) { // takes the cup, sips
      const up = ramp(t, 52.4, 53.2) * (1 - ramp(t, 55.4, 57.5));
      s.cup = t >= 53.0 && t < 58.6;
      s.armF = [26 + 14 * up, -126 - 66 * up];
      s.tilt = -9 * ramp(t, 53.4, 54.2) * (1 - ramp(t, 55.2, 56.4));
      s.lean = -3 * up;
    }
    if (t >= 61 && t < 69.2) { s.tilt = 4 + Math.sin(t * 3.3) * 2.2; s.bob = Math.sin(t * 3.3) * 1.6; }
    if (t >= 69.3) { s.lean = -2; s.tilt = 5 * ramp(t, 69.3, 70.5); }
  } else if (t < 108) {
    const u = (t - 90) / 17;
    s.face = "r"; s.x = 1885 + (3700 - 1885) * sm(u * 1.0); s.walk = (t - 90) * 6.6; s.y = 850 + 8 * u; s.bob = Math.abs(Math.sin((t - 90) * 6.6)) * -3;
    if (t < 91.2) { s.walk = null; s.x = 1885; s.bob = Math.sin(t * 1.3); s.face = "r"; }
  } else if (t < 219) { s.x = 3900; }
  else if (t < 224.6) {
    const u = sm((t - 219) / 4.4);
    s.x = 2500 + (1935 - 2500) * u; s.y = 848; s.walk = (t - 219) * 8; s.bob = Math.abs(Math.sin((t - 219) * 8)) * -3; if (u > 0.985) s.walk = null;
  } else {
    s.x = 1935; s.y = 848; s.bob = Math.sin(t * 1.2) * 1.2;
    if (t >= 226.2) { const up = ramp(t, 226.2, 227) * (1 - ramp(t, 231, 233.5)); s.cup = t < 234; s.armF = [26 + 12 * up, -124 - 62 * up]; s.tilt = -7 * ramp(t, 227.2, 228) * (1 - ramp(t, 230, 231)); }
  }
  return s;
}

function chaiState(t) {
  const s = { x: 1760, y: 800, face: "r", bob: Math.sin(t * 1.1) * 1.2, tilt: 0, lean: 0, armF: [30, -124], armB: [-30, -124], walk: null, sc: 1.0 };
  s.hx = 0;
  if (t < 33.6) { s.tilt = -2; s.armF = [26, -123]; }
  else if (t < 44.5) {
    const w = (t - 33.64) * 5.6;
    s.armF = [34 + Math.sin(w) * 46, -124];
    s.armB = [-40, -124];
    s.lean = 3;
    const sg = ramp(t, 42.2, 43.4) * (1 - ramp(t, 44.4, 45.2));
    s.bob = -7 * sg + Math.sin(t * 1.1);
    s.tilt = 11 * sg;
  } else if (t < 52.6) {
    s.armB = [-30, -124];
    const kp = kettleState(t);
    s.armF = [clamp(kp.x - 1760 - 26, 22, 130), clamp(kp.y - 800 + 6, -190, -112)];
    s.tilt = 5 * ramp(t, 47, 48);
  } else if (t < 69.3) {
    s.tilt = 3 * Math.sin(t * 0.7);
    if (t >= 51.6 && t < 52.8) s.armF = [80 - 30 * ramp(t, 51.6, 52.8), -126];
  } else if (t < 88) { // telling the story
    const u = t - 69.3;
    const talk = Math.sin(u * 4.3) * 1.6 + Math.sin(u * 2.1) * 1.2;
    s.bob = talk * 0.8; s.tilt = talk * 1.2 + 2;
    const g = (Math.sin(u * 1.35) + 1) / 2;
    s.armF = [46 + g * 14, -128 - g * 52];
    if (t >= 82.7) { // last line: eyes down, still
      const d = ramp(t, 82.7, 84.0);
      s.tilt = 14 * d; s.bob = -4 * d; s.armF = [40 + Math.sin((t - 82.7) * 1.4) * 14, -123];
    }
  } else if (t < 211) { s.tilt = 6 * (1 - ramp(t, 88, 92)); }
  else if (t < 227) {
    const w = ramp(t, 220.5, 221.4) * (1 - ramp(t, 225.2, 226.4));
    s.armF = [34 + w * 28 + Math.sin(t * 8) * 8 * w, -124 - w * 76];
    s.tilt = -4 * w; s.bob = Math.sin(t * 1.1) * 1.2;
  } else {
    const w = Math.sin(t * 2.2) * 0.5 + 0.5;
    s.armF = [48 + w * 30, -126 - Math.sin(t * 1.4) * 14]; s.tilt = Math.sin(t * 1.3) * 3;
  }
  return s;
}
function kettleState(t) {
  const home = { x: 1500 + 116, y: 676, rot: 0, show: 1 };
  if (t < 46.4) return home;
  if (t < 47.9) { const u = sm((t - 46.4) / 1.5); return { x: home.x + (1840 - 36 - home.x) * u, y: 676 - 36 * u, rot: 8 * u, show: 1 }; }
  if (t < 51.0) { const u = ramp(t, 47.9, 48.7); return { x: 1804, y: 640 - 4 * Math.sin(t * 2), rot: 8 + 30 * u, show: 1, pour: ramp(t, 48.2, 48.7) * (1 - ramp(t, 50.6, 51.0)) }; }
  if (t < 52.6) { const u = sm((t - 51.0) / 1.6); return { x: 1804 + (home.x - 1804) * u, y: 640 + 36 * u, rot: 38 * (1 - u), show: 1 }; }
  return home;
}
function cupState(t) {
  // counter cup: appears at pour, slides to the customer, hidden while held
  let x = 1840, y = 684, vis = 0;
  if (t >= 47.9 && t < 53.0) { vis = ramp(t, 47.9, 48.2); x = 1840 + 40 * sm((t - 51.4) / 1.0); }
  if (t >= 53.0 && t < 58.6) vis = 0;
  if (t >= 58.6 && t < 211) { vis = 1; x = 1885; }
  if (t >= 211 && t < 222.6) vis = 0;
  if (t >= 222.6 && t < 226.2) { vis = ramp(t, 222.6, 222.9); x = 1905; }
  if (t >= 226.2 && t < 234) vis = 0;
  if (t >= 234) { vis = 1; x = 1905; }
  return { x, y, vis };
}

const darkRect = E("rect", { x: X0, y: -900, width: X1 - X0, height: 2000, fill: "#050912", opacity: 0 }, layers.dark);
const fadeR = document.getElementById("fadeR"), vigR = document.getElementById("vigR"), grainEl = document.getElementById("grain");
// ---------- the frame ----------
let lastT = -1;
function tick(t) {
  lastT = t;
  // camera
  const [cx, cy, k] = spline(t, CAM);
  const [sx, sy] = shakeAt(t);
  cam.setAttribute("transform", `translate(${(960 - cx * k + sx).toFixed(2)},${(540 - cy * k + sy).toFixed(2)}) scale(${k.toFixed(4)})`);

  // time of day
  const night = ramp(t, 92, 100) * (1 - ramp(t, 211, 227));
  const dawn = ramp(t, 211, 219);
  skyDusk.setAttribute("opacity", (1 - Math.max(night, dawn)).toFixed(3));
  skyNight.setAttribute("opacity", night.toFixed(3));
  skyDawn.setAttribute("opacity", dawn.toFixed(3));
  starG.setAttribute("opacity", (night * 0.8).toFixed(3));
  hazeR.setAttribute("opacity", (0.55 * dawn).toFixed(3)); dayLight.setAttribute("opacity", (0.16 * dawn).toFixed(3)); sunG.setAttribute("opacity", dawn.toFixed(3));
  dayCloudG.setAttribute("opacity", dawn.toFixed(3)); dayGround.setAttribute("opacity", (0.5 * dawn).toFixed(3));
  cloudG.setAttribute("opacity", (0.55 * (1 - ramp(t, 84, 96)) * (1 - dawn)).toFixed(3));
  winLights.forEach((w, i) => w.setAttribute("opacity", (0.25 + 0.5 * Math.max(night, 0.25) + 0.15 * Math.sin(i * 1.7 + 0.1 * t) * 0.0).toFixed(3)));
  const dk = 0.14 + 0.18 * ramp(t, 40, 48) * (1 - ramp(t, 86, 90)) + 0.22 * night + 0.1 * (1 - dawn) * ramp(t, 100, 110) - 0.14 * dawn;
  darkRect.setAttribute("opacity", clamp(dk, 0, 0.6).toFixed(3));

  // stall lights
  const lvL = 0.5 + 0.38 * ramp(t, 44, 50) * (1 - ramp(t, 86, 91)) + 0.5 * ramp(t, 213, 218);
  const lvR = 1.0 - 0.1 * night;
  [[L, lvL], [R, lvR]].forEach(([st, lv]) => {
    st.dim.setAttribute("opacity", ((1 - lv) * 0.6 * (1 - 0.8 * dawn)).toFixed(3));
    st.wash.setAttribute("opacity", (0.35 + 0.6 * lv).toFixed(3));
    st.interiorGlow.setAttribute("opacity", (lv * (1 - 0.5 * dawn) * 0.42 * (1 - 0.7 * ramp(k, 1.4, 1.9))).toFixed(3));
    st.refl.setAttribute("opacity", (lv * 0.55).toFixed(3));
    st.glowEls.forEach((g, i) => g.setAttribute("opacity", (lv * (1 - 0.55 * dawn) * (0.78 + 0.1 * Math.sin(t * 7.3 + i * 1.9 + (st.id === "L" ? 0 : 2)))).toFixed(3)));
    st.bulbs.forEach((b) => b.el.setAttribute("fill", mixc("#7a6a52", "#fff0c4", lv)));
  });
  // wall clock hands (slowly turning for the ticking)
  [L, R].forEach((st, i) => {
    const a = (t * 0.6 + i) * 0.1, m = (t * 0.6) * 1.2;
    st.clockM.setAttribute("d", `M${st.clockX},${st.clockY} L${st.clockX + Math.sin(m) * 17},${st.clockY - Math.cos(m) * 17}`);
    st.clockH.setAttribute("d", `M${st.clockX},${st.clockY} L${st.clockX + Math.sin(a + 2.6) * 11},${st.clockY - Math.cos(a + 2.6) * 11}`);
  });
  lampGlow.setAttribute("opacity", ((0.3 + 0.25 * night + 0.03 * Math.sin(t * 9)) * (1 - dawn)).toFixed(3));
  wetShine.setAttribute("opacity", ((0.07 + 0.08 * ramp(t, 88, 96)) * (1 - dawn)).toFixed(3));

  // rain
  const rin = t < 44 ? 1 : t < 70 ? 0.7 : t < 88 ? 0.55 : 0.55 * (1 - ramp(t, 88, 95.5));
  const gys = 540 + (GY - cy) * k;
  drawRain(t, clamp(rin, 0, 1), gys);
  const dripAmt = ramp(t, 82, 88) * (1 - ramp(t, 96, 112)) * 0.9 + 0.15 * (rin > 0.5 ? 1 : 0);
  [L, R].forEach((st) => st.drips.forEach((d, i) => {
    const ph = ((t * (1.1 + (i % 3) * 0.17) + i * 0.37) % 1);
    d.setAttribute("cy", 470 + ph * ph * 330);
    d.setAttribute("opacity", (dripAmt * (1 - ph * 0.7) * 0.8).toFixed(3));
  }));

  // kettle, cup, steam
  const ks = kettleState(t);
  kettle.setAttribute("transform", `translate(${ks.x.toFixed(1)},${ks.y.toFixed(1)}) rotate(${ks.rot.toFixed(1)})`);
  if (ks.pour) {
    const tipX = ks.x + 52 * Math.cos(ks.rot * 0.0175) , tipY = ks.y - 50 + 52 * Math.sin(ks.rot * 0.0175) + 6;
    pourStream.setAttribute("d", `M${tipX},${tipY} L${1840 + Math.sin(t * 20) * 1.2},${684 - 22}`);
    pourStream.setAttribute("opacity", ks.pour.toFixed(2));
  } else pourStream.setAttribute("opacity", 0);
  steamKettle.set(t, ks.x + 52, ks.y - 56, (t < 46 || t > 48) ? 0.7 : 0.3, 80);
  const cs = cupState(t);
  cup.setAttribute("transform", `translate(${cs.x.toFixed(1)},${cs.y})`); cup.setAttribute("opacity", cs.vis.toFixed(2));
  steamCup.set(t + 3, cs.x, cs.y - 26, cs.vis * 0.9, 70);

  // chai wala + vendor
  const cs0 = chaiState(t);
  chai.set(cs0);
  const wiping = t >= 33.64 && t < 44.4;
  cloth.setAttribute("opacity", wiping ? (ramp(t, 33.64, 34.2) * (1 - ramp(t, 43.6, 44.4))).toFixed(2) : 0);
  cloth.setAttribute("transform", `translate(${1760 + cs0.armF[0]},${800 + cs0.armF[1] + 12})`);
  vendorR.set({ x: 2320, y: 800, face: "l", bob: Math.sin(t * 1.3 + 1) * 1.5, tilt: Math.sin(t * 0.9) * 3, armF: [34 + Math.sin(t * 2.2) * 16, -124 - Math.max(0, Math.sin(t * 1.1)) * 30], armB: [-32, -124] });

  // narrator
  nar.set(narState(t));

  // crowd
  crowd.forEach((c, i) => {
    const laugh = Math.max(0, Math.sin(t * 0.6 + c.laugh) - 0.55) * 2.2;
    const b = Math.sin(t * 2.1 + c.ph) * 2 + Math.sin(t * 13 + c.ph) * laugh * 2.4;
    const talk = c.face === "b" ? 0 : Math.sin(t * 3 + c.ph) * 2;
    c.p.set({ x: c.x, y: c.y, sc: c.sc, face: c.face, bob: b, tilt: talk + Math.sin(t * 1.1 + c.ph) * 3, lean: laugh * -2, armF: c.cup ? [28, -150 + Math.sin(t * 1.4 + c.ph) * 10] : null, cup: c.cup });
  });

  // lonely owners (night)
  lonely.forEach((l, i) => {
    l.p.set({ x: l.x - 18, y: 796, sc: 0.62, face: "r", sit: true, bob: Math.sin(t * 0.8 + i) * 0.8, tilt: 10 + Math.sin(t * 0.5 + i) * 2, armF: [34, -112], armB: [20, -108], rim: 0 });
    l.cs.glow.setAttribute("opacity", (night * 1.0 * (0.8 + 0.2 * Math.sin(t * 2.3 + i))).toFixed(3));
  });
  lonely.forEach((l) => l.p.g.setAttribute("opacity", 1));

  // morning stools + visitors
  stools.forEach((s) => s.g.setAttribute("opacity", ramp(t, 212.5, 214, 0, 1).toFixed(2)));
  visitors.forEach((v) => {
    const d = v.d;
    if (d.seat != null) {
      const o = ramp(t, 212.5, 214);
      v.p.g.setAttribute("opacity", o.toFixed(2));
      v.p.set({ x: d.x, y: 836, sit: true, face: d.face, bob: Math.sin(t * 1.4 + d.x) * 1.1, tilt: Math.sin(t * 0.8 + d.x) * 4, armF: [30, -126 - Math.max(0, Math.sin(t * 0.9 + d.x)) * 20], cup: t > 220 });
      return;
    }
    const u = clamp((t - d.t) / 4.2);
    if (t < d.t) { v.p.g.setAttribute("opacity", 0); return; }
    v.p.g.setAttribute("opacity", 1);
    const e = sm(u);
    const moving = u < 1;
    v.p.set({ x: d.fx + (d.x - d.fx) * e, y: d.y, face: u < 1 ? (d.x > d.fx ? "r" : "l") : d.face, walk: moving ? (t - d.t) * 8 : null, bob: moving ? Math.abs(Math.sin((t - d.t) * 8)) * -3 : Math.sin(t * 1.5 + d.x) * 1.4, tilt: moving ? 0 : Math.sin(t * 1.1 + d.x) * 3, armF: !moving && t > d.t + 6 ? [30, -140] : null, cup: !moving && t > d.t + 5 });
  });

  // morning props
  const lp = ramp(t, 214.9, 217.8);
  lantern.setAttribute("transform", `translate(1520,${(472).toFixed(1)}) rotate(${(Math.sin(t * 1.8) * 3 * lp).toFixed(2)},0,-34)`);
  lantern.setAttribute("opacity", ramp(t, 212.5, 214.5));
  flame.setAttribute("opacity", lp.toFixed(2)); flame.setAttribute("ry", (9 + Math.sin(t * 15) * 1.2).toFixed(2));
  lanternGlow.setAttribute("opacity", (lp * (0.65 + 0.08 * Math.sin(t * 11))).toFixed(3));
  lanternGlow.setAttribute("cy", 508);
  const pp = ramp(t, 216.2, 217);
  paper.setAttribute("opacity", pp.toFixed(2));
  paper.setAttribute("transform", `translate(1660,748) rotate(${(-3 + 4 * (1 - easeBack((t - 216.2) / 0.8))).toFixed(2)})`);

  // TrendShip board
  const bp = clamp((t - 255) / 1.5);
  const sw = Math.sin((t - 255) * 2.6) * 6 * Math.exp(-(t - 255) * 0.35);
  const bo = ramp(t, 255, 255.8) * (1 - ramp(t, 288.5, 291));
  board.setAttribute("opacity", bo.toFixed(2));
  board.setAttribute("transform", `translate(1400,${(440 - 260 * (1 - easeBack(bp))).toFixed(1)}) rotate(${(t >= 255 ? sw : 0).toFixed(2)})`);
  boardGlow.setAttribute("opacity", (ramp(t, 257.5, 260) * 0.8 * bo * (0.9 + 0.1 * Math.sin(t * 9))).toFixed(3));

  boardTick(t);
  vigR.setAttribute("opacity", (1 - 0.8 * boardAmt) * (1 - 0.55 * dawn).toFixed(3));
  grainEl.style.opacity = (0.10 * (1 - 0.8 * boardAmt)).toFixed(3);
  // walls
  let wi = -1;
  for (let i = 0; i < WALLT.length; i++) if (t >= WALLT[i][0] - 0.2 && t < WALLT[i][1] + 0.25) wi = i;
  if (wi < 0) { wallRoot.setAttribute("opacity", 0); wallDim.setAttribute("opacity", 0); leak.setAttribute("opacity", 0); }
  else {
    const [ts, te] = WALLT[wi];
    const rise = easeOut((t - ts - 0.4) / 1.4);
    const alive = ramp(t, ts + 0.3, ts + 0.8) * (1 - ramp(t, te - 0.6, te + 0.15));
    wallRoot.setAttribute("opacity", alive.toFixed(3));
    wallRoot.setAttribute("transform", `translate(960,${(150 + 900 * (1 - rise)).toFixed(1)})`);
    wallDim.setAttribute("opacity", (0.34 * ramp(t, ts + 0.2, ts + 1.2) * (1 - ramp(t, te - 0.8, te + 0.2))).toFixed(3));
    leak.setAttribute("opacity", (0.95 * ramp(t, te - 3.3, te - 1.9) * (1 - ramp(t, te - 0.6, te + 0.2))).toFixed(3));
    const bc = BRICKC[wi];
    wallBack.setAttribute("fill", mixc(mixc(bc, "#000000", 0.55), "#ffd48a", ramp(t, te - 2.2, te - 0.9)));
    const tc = te - 2.3; // crumble start
    bricks.forEach((b) => {
      const dt = t - (tc + b.d * 0.35 + Math.abs(b.cx) * 0.0012);
      if (dt <= 0) { b.el.setAttribute("transform", ""); b.el.setAttribute("opacity", 1); }
      else {
        const fy = 0.5 * 2000 * dt * dt, fx = b.vx * dt * 110;
        b.el.setAttribute("transform", `translate(${(fx).toFixed(1)},${fy.toFixed(1)}) rotate(${(b.rot * dt * 260).toFixed(1)},${b.cx.toFixed(1)},${b.cy.toFixed(1)})`);
        b.el.setAttribute("opacity", (1 - ramp(dt, 0.55, 0.95)).toFixed(2));
      }
      b.el.setAttribute("fill", mixc(bc, b.shade > 0 ? "#ffffff" : "#000000", Math.abs(b.shade)));
    });
    const cr = lin(t, te - 3.3, te - 2.3);
    crack.setAttribute("stroke-dashoffset", (crackLen * (1 - cr)).toFixed(1));
    crack.setAttribute("opacity", cr > 0 ? (1 - ramp(t, te - 1.4, te - 0.8)).toFixed(3) : 0);
    numeral.textContent = BN[wi];
    numeral.setAttribute("opacity", (ramp(t, ts + 1.2, ts + 1.9) * (1 - ramp(t, te - 2.6, te - 2.0))).toFixed(3));
    glyphPaths.forEach((gp, gi) => gp.forEach((p, pi) => {
      if (gi !== wi) { p.setAttribute("opacity", 0); return; }
      const u = lin(t, ts + 1.7 + pi * 0.28, ts + 2.7 + pi * 0.28);
      p.setAttribute("opacity", u > 0 ? (1 - ramp(t, te - 2.6, te - 2.0)).toFixed(3) : 0);
      p.setAttribute("stroke-dashoffset", (1 - sm(u)).toFixed(3));
    }));
  }

  // contact badge
  const cb = ramp(t, 241.4, 242.2) * (1 - ramp(t, 253.4, 254.3));
  contact.setAttribute("opacity", cb.toFixed(3));
  const pop = 0.7 + 0.3 * easeBack((t - 241.4) / 0.9);
  contact.setAttribute("transform", `translate(250,880) scale(${pop.toFixed(3)})`);
  [ring1, ring2].forEach((r, i) => {
    const ph = ((t * 0.5 + i * 0.5) % 1);
    r.setAttribute("r", (70 + ph * 60).toFixed(1)); r.setAttribute("opacity", (cb > 0 ? (1 - ph) * 0.45 : 0).toFixed(3));
  });
  dots.forEach((d, i) => d.setAttribute("opacity", (0.35 + 0.65 * Math.max(0, Math.sin(t * 4 - i * 0.9))).toFixed(2)));

  endLine.setAttribute("opacity", (ramp(t, 288.9, 290.2) * (1 - ramp(t, 291.6, 292.3))).toFixed(3));
  fadeR.setAttribute("opacity", (0.6 * (1 - ramp(t, 0.1, 1.9)) + ramp(t, 291.2, 292.32)).toFixed(3));
}

const tl = gsap.timeline({ paused: true });
const PROXY = { t: 0 };
tl.to(PROXY, { t: DUR, duration: DUR, ease: "none", onUpdate: () => tick(PROXY.t) }, 0);
window.__timelines = window.__timelines || {};
window.__timelines["main"] = tl;
tick(0);
tl.seek(0);
