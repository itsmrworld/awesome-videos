// ---------- helpers ----------
const NS = "http://www.w3.org/2000/svg";
const W = 1920, H = 1080, DUR = 308.35, GY = 800;
function E(tag, attrs, parent) {
  const e = document.createElementNS(NS, tag);
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  if (parent) parent.appendChild(e);
  return e;
}
function rng(seed) {
  return function () {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
const ramp = (t, t0, t1, a = 0, b = 1) => a + (b - a) * sm((t - t0) / (t1 - t0));
const lin = (t, t0, t1, a = 0, b = 1) => a + (b - a) * clamp((t - t0) / (t1 - t0));
const easeOut = (x) => 1 - Math.pow(1 - clamp(x), 3);
const easeBack = (x) => { x = clamp(x); const c = 1.4; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
// Hermite spline through keyframes [[t, v0, v1, ...], ...] — continuous camera velocity
function spline(t, K) {
  const n = K.length;
  if (t <= K[0][0]) return K[0].slice(1);
  if (t >= K[n - 1][0]) return K[n - 1].slice(1);
  let i = 0;
  while (t > K[i + 1][0]) i++;
  const k0 = K[i], k1 = K[i + 1];
  const dt = k1[0] - k0[0];
  const u = (t - k0[0]) / dt, u2 = u * u, u3 = u2 * u;
  const h00 = 2 * u3 - 3 * u2 + 1, h10 = u3 - 2 * u2 + u, h01 = -2 * u3 + 3 * u2, h11 = u3 - u2;
  const out = [];
  for (let c = 1; c < k0.length; c++) {
    const pm = i > 0 ? (k1[c] - K[i - 1][c]) / (k1[0] - K[i - 1][0]) : 0;
    const pn = i + 2 < n ? (K[i + 2][c] - k0[c]) / (K[i + 2][0] - k0[0]) : 0;
    out.push(h00 * k0[c] + h10 * dt * pm + h01 * k1[c] + h11 * dt * pn);
  }
  return out;
}
function mixc(a, b, u) {
  const p = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
  const A = p(a), B = p(b);
  return "#" + A.map((v, i) => Math.round(v + (B[i] - v) * u).toString(16).padStart(2, "0")).join("");
}

// ---------- faceless person ----------
// feet at (0,0), up is negative y. No eyes, nose or mouth — ever.
function makePerson(parent, o) {
  const g = E("g", {}, parent);
  const body = E("g", {}, g);
  const lw = 26;
  const legB = E("path", { fill: "none", stroke: mixc(o.pants, "#000000", 0.25), "stroke-width": lw, "stroke-linecap": "round" }, body);
  const legF = E("path", { fill: "none", stroke: o.pants, "stroke-width": lw, "stroke-linecap": "round" }, body);
  const dressEl = o.dress ? E("path", { fill: o.dress }, body) : null;
  const dressHem = o.dress ? E("path", { fill: "none", stroke: o.dressHem || "#d9b36a", "stroke-width": 4, opacity: 0.8 }, body) : null;
  const upper = E("g", {}, body);
  const armB = E("path", { fill: "none", stroke: mixc(o.shirt, "#000000", 0.28), "stroke-width": 20, "stroke-linecap": "round", "stroke-linejoin": "round" }, upper);
  const handB = E("circle", { r: 10, fill: o.skin, opacity: 0.85 }, upper);
  const torso = E("path", { d: "M-36,-203 Q-40,-221 -18,-223 L18,-223 Q40,-221 36,-203 L31,-112 Q0,-100 -31,-112 Z", fill: o.shirt }, upper);
  if (o.apron) E("path", { d: "M-23,-192 L23,-192 L26,-102 Q0,-94 -26,-102 Z", fill: o.apron }, upper);
  if (o.strap) E("path", { d: "M-34,-203 L-24,-210 L36,-112 L24,-106 Z", fill: o.strap }, upper);
  if (o.scarf) E("path", { d: "M-34,-208 Q-6,-186 30,-214 L38,-201 Q2,-168 -30,-190 Z", fill: o.scarf }, upper);
  if (o.scarf) for (let i = 0; i < 4; i++) E("path", { d: `M${-26 + i * 14},-200 L${-20 + i * 14},-182`, stroke: "#f0d6a0", "stroke-width": 2, opacity: 0.5 }, upper);
  const head = E("g", {}, upper);
  E("rect", { x: -9, y: -238, width: 18, height: 22, rx: 6, fill: mixc(o.skin, "#000000", 0.12) }, head);
  const skull = E("ellipse", { cx: 0, cy: -252, rx: 25, ry: 28, fill: o.skin }, head);
  if (o.cap) {
    E("path", { d: "M-26,-258 Q0,-300 26,-258 L25,-250 Q0,-258 -25,-250 Z", fill: o.cap }, head);
    E("rect", { x: -25.5, y: -254, width: 51, height: 5, fill: mixc(o.cap, "#ffffff", 0.15) }, head);
  } else {
    E("path", { d: "M-26.5,-248 Q-30,-288 0,-288 Q30,-288 26.5,-248 Q22,-236 0,-232 Q-22,-236 -26.5,-248 Z", fill: o.hair || "#15110e" }, head);
  }
  const veil = o.veil ? E("path", { d: "M-30,-252 Q-36,-298 0,-299 Q36,-298 30,-252 Q38,-222 52,-190 Q0,-176 -52,-190 Q-38,-222 -30,-252 Z M-24,-252 a24,27 0 1,0 48,0 a24,27 0 1,0 -48,0", fill: o.veil, "fill-rule": "evenodd" }, head) : null;
  if (o.veil && o.veilTrim) E("path", { d: "M-34,-262 Q0,-306 34,-262", fill: "none", stroke: o.veilTrim, "stroke-width": 3, opacity: 0.7 }, head);
  if (o.beard) E("path", { d: "M-20,-240 Q0,-206 20,-240 Q10,-228 0,-226 Q-10,-228 -20,-240 Z", fill: o.beard }, head);
  const rim = E("path", { d: "M24,-262 Q30,-246 20,-230", fill: "none", stroke: "#ffbf6a", "stroke-width": 3, opacity: o.rim == null ? 0.0 : o.rim, "stroke-linecap": "round" }, head);
  const armF = E("path", { fill: "none", stroke: o.shirt, "stroke-width": 20, "stroke-linecap": "round", "stroke-linejoin": "round" }, upper);
  const handF = E("circle", { r: 10.5, fill: o.skin }, upper);
  const mk = o.bandMark ? E("g", { opacity: 0.55 }, upper) : null;
  if (mk) { E("ellipse", { rx: 12, ry: 3.4, fill: "none", stroke: "#f3d9b8", "stroke-width": 3 }, mk); E("ellipse", { rx: 12, ry: 3.4, fill: "none", stroke: "#f3d9b8", "stroke-width": 3 }, mk); }
  const ban = o.bangles ? E("g", { opacity: 0 }, upper) : null;
  if (ban) { E("ellipse", { cx: 0, cy: 0, rx: 12.5, ry: 4.2, fill: "none", stroke: "#ffd24a", "stroke-width": 3.2 }, ban); E("ellipse", { cx: 0, cy: 7, rx: 12, ry: 4, fill: "none", stroke: "#ffe08a", "stroke-width": 3 }, ban); }
  const held = E("g", { opacity: 0 }, upper); // optional cup in the front hand
  E("path", { d: "M-9,-8 L9,-8 L7,10 Q0,13 -7,10 Z", fill: "#f1e7d3" }, held);
  const P = {
    g, o, head, upper,
    set(s) {
      const sc = s.sc || 1, fl = s.face === "l" ? -1 : 1;
      g.setAttribute("transform", `translate(${s.x.toFixed(1)},${s.y.toFixed(1)}) scale(${sc})`);
      body.setAttribute("transform", `scale(${fl},1)`);
      const prof = s.face === "l" || s.face === "r";
      torso.setAttribute("transform", `scale(${prof ? 0.8 : 1},1)`);
      const sit = !!s.sit;
      const hipY = sit ? -70 : -118;
      const sh = sit ? 48 : 0;
      const bob = s.bob || 0;
      upper.setAttribute("transform", `translate(0,${(sh + bob).toFixed(2)}) rotate(${(s.lean || 0).toFixed(2)},0,-118)`);
      head.setAttribute("transform", `translate(${(s.hx || 0).toFixed(1)},0) rotate(${(s.tilt || 0).toFixed(2)},0,-236)`);
      rim.setAttribute("opacity", s.rim == null ? (o.rim == null ? 0 : o.rim) : s.rim);
      const k = prof ? 0.8 : 1;
      // legs
      if (sit) {
        legF.setAttribute("d", `M${6 * k},-72 L${58 * k},-72 L${60 * k},-2`);
        legB.setAttribute("d", `M${-6 * k},-72 L${44 * k},-76 L${46 * k},-2`);
      } else {
        const ph = s.walk == null ? null : s.walk;
        const run = s.run ? 1.35 : 1;
        const swing = ph == null ? 0 : Math.sin(ph) * 30 * run;
        const lift = ph == null ? 0 : Math.max(0, Math.cos(ph)) * 15 * run;
        const swing2 = ph == null ? 0 : -Math.sin(ph) * 30 * run;
        const lift2 = ph == null ? 0 : Math.max(0, -Math.cos(ph)) * 15 * run;
        const sp = 11 * k;
        legF.setAttribute("d", `M${sp},-118 Q${sp + swing * 0.5 + 6},-62 ${sp + swing},${-lift}`);
        legB.setAttribute("d", `M${-sp},-118 Q${-sp + swing2 * 0.5 + 6},-62 ${-sp + swing2},${-lift2}`);
      }
      // arms: shoulders at (±32k,-206)
      const aw = s.walk == null ? 0 : Math.sin(s.walk) * 24 * (s.run ? 1.3 : 1);
      const hF = s.armF || [30 * k + aw * 0.4, -126 + Math.abs(aw) * 0.15];
      const hB = s.armB || [-30 * k - aw * 0.4, -126 + Math.abs(aw) * 0.15];
      const sF = [30 * k, -206], sB = [-30 * k, -206];
      const el = (sp0, hp, sgn) => `M${sp0[0]},${sp0[1]} Q${(sp0[0] + hp[0]) / 2 + sgn * 10},${(sp0[1] + hp[1]) / 2 + 12} ${hp[0]},${hp[1]}`;
      armF.setAttribute("d", el(sF, hF, 1));
      armB.setAttribute("d", el(sB, hB, -1));
      handF.setAttribute("cx", hF[0]); handF.setAttribute("cy", hF[1]);
      handB.setAttribute("cx", hB[0]); handB.setAttribute("cy", hB[1]);
      held.setAttribute("transform", `translate(${hF[0]},${hF[1] - 6})`);
      { const ang = Math.atan2(hF[1] - sF[1], hF[0] - sF[0]) * 180 / Math.PI + 90, wx = hF[0] - (hF[0] - sF[0]) * 0.12, wy = hF[1] - (hF[1] - sF[1]) * 0.12;
        if (ban) { ban.setAttribute("transform", `translate(${wx.toFixed(1)},${wy.toFixed(1)}) rotate(${ang.toFixed(1)})`); ban.setAttribute("opacity", (s.bangles || 0).toFixed(3)); }
        if (mk) { mk.setAttribute("transform", `translate(${wx.toFixed(1)},${(wy + 3).toFixed(1)}) rotate(${ang.toFixed(1)})`); mk.setAttribute("opacity", (0.55 * (1 - (s.bangles || 0))).toFixed(3)); } }
      if (dressEl) {
        if (sit) { dressEl.setAttribute("d", `M${-30 * k},-108 L${52 * k},-86 L${74 * k},-2 L${-8 * k},-2 Z`); dressHem.setAttribute("d", `M${-8 * k},-3 L${74 * k},-3`); }
        else { dressEl.setAttribute("d", `M${-36 * k},-122 Q${-50 * k},-52 ${-46 * k},-6 L${46 * k},-6 Q${50 * k},-52 ${36 * k},-122 Z`); dressHem.setAttribute("d", `M${-46 * k},-9 L${46 * k},-9`); }
      }
      held.setAttribute("opacity", s.cup ? 1 : 0);
    },
  };
  return P;
}

// ---------- steam ----------
function makeSteam(parent, n, color) {
  const arr = [];
  for (let i = 0; i < n; i++) arr.push(E("path", { fill: "none", stroke: color || "#f3ece0", "stroke-width": 5, "stroke-linecap": "round", opacity: 0 }, parent));
  return {
    set(t, x, y, amt, h) {
      h = h || 90;
      arr.forEach((p, i) => {
        const ph = (t * 0.55 + i / n) % 1;
        const yy = y - ph * h;
        const sw = Math.sin(t * 1.7 + i * 2.1) * 9;
        p.setAttribute("d", `M${x + i * 7 - 7 + sw * 0.2},${y - ph * h * 0.2} C${x + sw + i * 7 - 7},${yy + 22} ${x - sw + i * 7},${yy + 10} ${x + sw * 0.5 + i * 7 - 7},${yy}`);
        p.setAttribute("opacity", (Math.sin(ph * Math.PI) * 0.5 * amt).toFixed(3));
      });
    },
  };
}
