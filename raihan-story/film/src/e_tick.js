// ---------- the frame ----------
const fadeR = document.getElementById("fadeR"), vigR = document.getElementById("vigR"), grainEl = document.getElementById("grain");
function camAt(t, K) {  // eased, overshoot-free camera between keyframes [t,cx,cy,zoom]
  if (t <= K[0][0]) return K[0].slice(1);
  for (let i = 0; i < K.length - 1; i++) if (t <= K[i + 1][0]) { const u = sm((t - K[i][0]) / (K[i + 1][0] - K[i][0])); return [0, 1, 2].map((c) => K[i][c + 1] + (K[i + 1][c + 1] - K[i][c + 1]) * u); }
  return K[K.length - 1].slice(1);
}
function tick(t) {
  let gr = [0, 0, 0], ga = 0, wsum = 0, mc = [0, 0, 0], ma = 0;
  SCN.forEach((s) => {
    const vis = ramp(t, s.t0 - 0.5, s.t0 + 0.5) * (1 - ramp(t, s.t1 - 0.5, s.t1 + 0.5));
    if (vis <= 0.001) { s.g.setAttribute("opacity", 0); s.g.setAttribute("display", "none"); return; }
    s.g.removeAttribute("display"); s.g.setAttribute("opacity", vis.toFixed(3));
    const c = camAt(t, s.cam); c[0] = clamp(c[0], 960 / c[2], 1920 - 960 / c[2]); c[1] = clamp(c[1], 540 / c[2], 1080 - 540 / c[2]); s.g.setAttribute("transform", `translate(960,540) scale(${c[2].toFixed(4)}) translate(${(-c[0]).toFixed(1)},${(-c[1]).toFixed(1)})`);
    s.upd(t, vis);
    const rgb = hexRgb(s.grade[0]); for (let i = 0; i < 3; i++) gr[i] += rgb[i] * vis; ga += s.grade[1] * vis; wsum += vis;
    const m = hexRgb(s.motes[0]); for (let i = 0; i < 3; i++) mc[i] += m[i] * vis; ma += s.motes[1] * vis;
  });
  if (wsum > 0) {
    gradeR.setAttribute("fill", `rgb(${gr.map((v) => Math.round(v / wsum)).join(",")})`); gradeR.setAttribute("opacity", (ga / wsum).toFixed(3));
    const mcol = `rgb(${mc.map((v) => Math.round(v / wsum)).join(",")})`;
    MOTES.forEach((m, i) => {
      const x = ((m.x + m.vx * t) % 2000 + 2000) % 2000 - 40, y = ((m.y + m.vy * t) % 1200 + 1200) % 1200 - 60;
      m.el.setAttribute("cx", x.toFixed(1)); m.el.setAttribute("cy", y.toFixed(1)); m.el.setAttribute("fill", mcol);
      m.el.setAttribute("opacity", (m.a * (0.5 + 0.5 * Math.sin(t * 0.9 + m.ph)) * (ma / wsum)).toFixed(3));
    });
  }
  grainEl.style.opacity = "0.09";
  fadeR.setAttribute("opacity", (0.7 * (1 - ramp(t, 0.05, 1.4)) + ramp(t, 307.2, 308.35)).toFixed(3));
}
const tl = gsap.timeline({ paused: true });
const PROXY = { t: 0 };
tl.to(PROXY, { t: DUR, duration: DUR, ease: "none", onUpdate: () => tick(PROXY.t) }, 0);
window.__timelines = window.__timelines || {};
window.__timelines["main"] = tl;
tick(0);
tl.seek(0);
