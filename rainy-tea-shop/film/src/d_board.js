// ---------- whiteboard lesson (the seven tips) ----------
const WBS = /*WBS*/;
const overSvg = document.getElementById("over");
const boardG = E("g", { opacity: 0 }, overSvg);
overSvg.insertBefore(boardG, overSvg.firstChild.nextSibling); // under walls/ui, above defs
E("rect", { x: 0, y: 0, width: 1920, height: 1080, fill: "#f6f3ea" }, boardG);
{ const r = rng(61); for (let i = 0; i < 26; i++) E("ellipse", { cx: r() * 1920, cy: 60 + r() * 900, rx: 60 + r() * 220, ry: 10 + r() * 40, fill: "#d9d6cc", opacity: 0.18 + r() * 0.2, transform: `rotate(${(r() - 0.5) * 20} 960 540)` }, boardG); }
E("rect", { x: 9, y: 9, width: 1902, height: 1062, fill: "none", stroke: "#aeb4bc", "stroke-width": 18, rx: 6 }, boardG);
E("rect", { x: 0, y: 1032, width: 1920, height: 48, fill: "#c4c9cf" }, boardG);
E("rect", { x: 0, y: 1030, width: 1920, height: 4, fill: "#9aa0a8" }, boardG);
[["#1d2433", 760], ["#1f5fbf", 800], ["#d6402f", 840], ["#1f9a5a", 880], ["#e98a15", 920]].forEach(([c, x]) => {
  E("rect", { x: x, y: 1018, width: 34, height: 14, rx: 6, fill: c }, boardG);
});
const pageEls = WBS.pages.map((pg, pi) => {
  const g = E("g", {}, boardG);
  const cp = E("clipPath", { id: "wbclip" + pi }, g);
  const cr = E("rect", { x: 0, y: 0, width: 1920, height: 1080 }, cp);
  const inner = E("g", { "clip-path": `url(#wbclip${pi})` }, g);
  const items = pg.items.map((it, ii) => {
    if (it.k === "path") {
      const el = E("path", { d: it.d, fill: "none", stroke: it.color, "stroke-width": it.w, "stroke-linecap": "round", "stroke-linejoin": "round", pathLength: 1, "stroke-dasharray": 1, "stroke-dashoffset": 1, opacity: 0 }, inner);
      if (it.tr) el.setAttribute("transform", it.tr);
      return { it, el, len: 1 };
    }
    const tcp = E("clipPath", { id: `wbt${pi}_${ii}` }, g);
    const tr = E("rect", { x: 0, y: 0, width: 0, height: 0 }, tcp);
    const tg = E("g", { "clip-path": `url(#wbt${pi}_${ii})` }, inner);
    const el = E("text", { x: it.x, y: it.y, "font-size": it.size, fill: it.color, "text-anchor": it.anchor, class: "wb", opacity: 0 }, tg);
    el.textContent = it.s;
    return { it, el, tr, tg, bb: null };
  });
  return { pg, g, cr, items };
});
const eraser = E("g", { opacity: 0 }, boardG);
E("rect", { x: -70, y: 300, width: 140, height: 560, rx: 18, fill: "#dfe3e8", stroke: "#a9b0b8", "stroke-width": 4 }, eraser);
E("rect", { x: -70, y: 300, width: 140, height: 90, rx: 18, fill: "#3d4a5c" }, eraser);
const marker = E("g", { opacity: 0 }, boardG);
const mBody = E("rect", { x: 0, y: -9, width: 120, height: 18, rx: 6, fill: "#1d2433" }, marker);
E("rect", { x: 96, y: -9, width: 24, height: 18, rx: 4, fill: "#f6f3ea", opacity: 0.85 }, marker);
E("path", { d: "M0,-7 L-16,0 L0,7 Z", fill: "#2a2f3a" }, marker);

let boardAmt = 0;
function boardTick(t) {
  const bo = ramp(t, 122.2, 122.9) * (1 - ramp(t, 210.9, 211.7));
  boardAmt = bo;
  boardG.setAttribute("opacity", bo.toFixed(3));
  if (bo < 0.002) return;
  let tipX = null, tipY = 0, tipC = "#1d2433";
  let sweepActive = false;
  pageEls.forEach((P, pi) => {
    const vis = t >= P.pg.ts - 0.2 && t < P.pg.te + 0.04;
    P.g.setAttribute("display", vis ? "inline" : "none");
    if (!vis) return;
    const last = pi === pageEls.length - 1;
    const eu = last ? 0 : clamp((t - (P.pg.te - 0.4)) / 0.4);
    const sx = eu * 2100 - 90;
    if (eu > 0) {
      P.cr.setAttribute("x", sx); P.cr.setAttribute("width", Math.max(0, 1920 - sx));
      eraser.setAttribute("transform", `translate(${sx.toFixed(1)},0)`); sweepActive = true;
    } else { P.cr.setAttribute("x", 0); P.cr.setAttribute("width", 1920); }
    P.items.forEach((I) => {
      const it = I.it, p = clamp((t - it.t0) / (it.t1 - it.t0));
      if (it.k === "path") {
        I.el.setAttribute("opacity", p > 0 ? 1 : 0);
        I.el.setAttribute("stroke-dashoffset", (1 - p).toFixed(4));
        if (p > 0 && p < 1 && eu === 0) {
          const L = I.el.getTotalLength ? I.el.getTotalLength() : 0;
          const pt = I.el.getPointAtLength(L * p), m = I.el.getCTM();
          tipX = m.a * pt.x + m.c * pt.y + m.e; tipY = m.b * pt.x + m.d * pt.y + m.f; tipC = it.color;
        }
      } else {
        I.el.setAttribute("opacity", p > 0 ? 1 : 0);
        if (p > 0) {
          const b = I.el.getBBox();
          const e = easeOut(p);
          I.tr.setAttribute("x", b.x - 6); I.tr.setAttribute("y", b.y - 10);
          I.tr.setAttribute("width", (b.width + 12) * e); I.tr.setAttribute("height", b.height + 20);
          if (p < 1 && eu === 0) { tipX = b.x + (b.width + 6) * e; tipY = b.y + b.height * 0.72; tipC = it.color; }
        }
      }
    });
  });
  eraser.setAttribute("opacity", sweepActive ? 1 : 0);
  if (tipX !== null) {
    marker.setAttribute("opacity", 1);
    marker.setAttribute("transform", `translate(${tipX.toFixed(1)},${tipY.toFixed(1)}) rotate(-32)`);
    mBody.setAttribute("fill", tipC);
  } else {
    marker.setAttribute("opacity", 0);
  }
}

const dayLight = E("rect", { x: 0, y: 0, width: 1920, height: 1080, fill: "#ffe7b0", opacity: 0, style: "mix-blend-mode:screen" }, overSvg);
overSvg.insertBefore(dayLight, document.getElementById("vigR"));
