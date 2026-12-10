// ---------- core: timing, scene registry, light, motes ----------
const TM = /*TIMING*/;
const TMI = {}; TM.forEach((u) => (TMI[u.id] = u));
const tS = (id) => TMI[id].start, tE = (id) => TMI[id].end;
// time at fraction f (0..1) of the speech inside unit id (pauses excluded)
function ph(id, f) {
  const R = TMI[id].runs; let tot = 0; R.forEach((r) => (tot += r[1] - r[0]));
  let want = clamp(f) * tot;
  for (const r of R) { const d = r[1] - r[0]; if (want <= d) return r[0] + want; want -= d; }
  return R[R.length - 1][1];
}
const speaking = (t, ids) => ids.some((id) => TMI[id].runs.some((r) => t >= r[0] && t <= r[1] + 0.05));
const defs = document.querySelector("#scene defs");
const world = document.getElementById("world");
const _gr = {};
function lgrad(stops, x2 = 0, y2 = 1) {
  const key = "L" + stops.join("|") + x2 + y2;
  if (_gr[key]) return _gr[key];
  const id = "lg" + Object.keys(_gr).length; _gr[key] = `url(#${id})`;
  const g = E("linearGradient", { id, x1: 0, y1: 0, x2, y2 }, defs);
  stops.forEach((s, i) => E("stop", { offset: s[0], "stop-color": s[1], "stop-opacity": s[2] == null ? 1 : s[2] }, g));
  return _gr[key];
}
function rgrad(color, a0 = 0.9, mid = 0.35) {
  const key = "R" + color + a0 + mid;
  if (_gr[key]) return _gr[key];
  const id = "rg" + Object.keys(_gr).length; _gr[key] = `url(#${id})`;
  const g = E("radialGradient", { id }, defs);
  E("stop", { offset: 0, "stop-color": color, "stop-opacity": a0 }, g);
  E("stop", { offset: 0.4, "stop-color": color, "stop-opacity": mid }, g);
  E("stop", { offset: 1, "stop-color": color, "stop-opacity": 0 }, g);
  return _gr[key];
}
function glow(g, x, y, r, color, op = 1) { return E("circle", { cx: x, cy: y, r, fill: rgrad(color), opacity: op }, g); }
function rect(g, x, y, w, h, fill, extra) { return E("rect", Object.assign({ x, y, width: w, height: h, fill }, extra || {}), g); }
function path(g, d, fill, extra) { return E("path", Object.assign({ d, fill }, extra || {}), g); }
function txt(g, s, x, y, size, fill, extra) {
  const e = E("text", Object.assign({ x, y, "font-size": size, fill, "font-family": "Hind Siliguri, Tiro Bangla, sans-serif", "font-weight": 700 }, extra || {}), g);
  e.textContent = s; return e;
}

// scenes ---------------------------------------------------------------
const SCN = [];
function scene(id, t0, t1, build, grade) {
  const g = E("g", { opacity: 0, id: "S_" + id }, world);
  const o = build(g) || {};
  SCN.push({ id, t0, t1, g, upd: o.upd || (() => {}), cam: o.cam || [[t0, 960, 540, 1]], grade: grade || ["#ffb25a", 0.06], motes: o.motes || ["#ffe2a8", 0.5] });
}
// a faceless person with a tiny state helper
function person(g, o) { const p = makePerson(g, o); return p; }
// soft halo behind whoever is speaking
function halo(g, x, y, r, color) { return glow(g, x, y, r, color, 0); }

// ---------- floating light motes (global, seeded) ----------
const overSvg = document.getElementById("over");
const moteG = E("g", {}, overSvg); overSvg.insertBefore(moteG, document.getElementById("vigR"));
const MOTES = [];
{ const r = rng(404); for (let i = 0; i < 46; i++) MOTES.push({ el: E("circle", { r: 1.5 + r() * 3.2, fill: "#ffe2a8", opacity: 0 }, moteG), x: r() * 1920, y: r() * 1080, vx: -8 + r() * 16, vy: -6 - r() * 14, ph: r() * 6.28, a: 0.25 + r() * 0.5 }); }
const gradeR = E("rect", { x: 0, y: 0, width: 1920, height: 1080, fill: "#ffb25a", opacity: 0 }, overSvg);
overSvg.insertBefore(gradeR, moteG);
function hexRgb(h) { return [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)]; }

// ---------- grain ----------
{
  const c = document.getElementById("grain"), gx = c.getContext("2d");
  const im = gx.createImageData(480, 270), r = rng(12345);
  for (let i = 0; i < im.data.length; i += 4) { const v = 90 + r() * 120; im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = 255; }
  gx.putImageData(im, 0, 0); c.style.width = "1920px"; c.style.height = "1080px";
}
