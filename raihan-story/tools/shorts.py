"""Vertical teasers (YouTube Shorts / Reels, 1080x1920) cut from the finished film. Overlays are drawn by Chromium (Bengali shaping)."""
import subprocess, os, json, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(ROOT)
SRC = "out/raihan-story_v1.mp4"; O = "out/shorts"; os.makedirs(O + "/_ov", exist_ok=True)
SH = [
 dict(id="short1_almarir_roshid", chip="পার্ট ১", hook="মায়ের হাতে বালা নেই…<br>আলমারিতে কী লুকানো?", low="রসিদে কী লেখা ছিল?", cta1="আলমারির সেই রসিদের পর", cta2="পুরো গল্প দেখুন", cta=True, cuts=[(0.20, 101.45)]),
 dict(id="short2_rat_3tar_lorai", chip="পার্ট ২", hook="রাত ৩টা, একা রায়হান…<br>ভুল অস্ত্রে লড়াই?", low="মেন্টর কী বললেন?", cta1="ভুল অস্ত্র বদলাতেই", cta2="পুরো গল্প দেখুন", cta=True, cuts=[(101.75, 183.55)]),
 dict(id="short3_6_mash_por", chip="পার্ট ৩", hook="ঠিক ৬ মাস পর…<br>লাল বাক্সে কী ছিল?", low="মা কী করলেন?", cta1="", cta2="", cta=False, cuts=[(183.85, 308.35)]),
]
FONT = os.path.abspath("film/assets/fonts/HindSiliguri-700.woff2"); FONT2 = os.path.abspath("film/assets/fonts/TiroBangla-400.woff2")
def html(s, kind):
    css = f"""@font-face{{font-family:H;src:url('file://{FONT}');font-weight:700}}@font-face{{font-family:T;src:url('file://{FONT2}')}}
    html,body{{margin:0;width:1080px;height:1920px;background:transparent;font-family:H}}
    .t{{position:absolute;left:0;width:1080px;text-align:center;color:#fff;text-shadow:0 4px 18px #000c,0 0 4px #000}}"""
    if kind == "top":
        b = f"""<div style="position:absolute;left:60px;top:150px;background:#e98a15;color:#fff;font-size:46px;padding:6px 34px 12px;border-radius:40px;box-shadow:0 6px 18px #0008">{s['chip']}</div>
        <div class=t style="top:250px;font-size:96px;line-height:1.22;padding:0 50px;box-sizing:border-box">{s['hook']}</div>
        <div class=t style="top:1420px;font-size:74px;color:#ffd36a;padding:0 120px 0 60px;box-sizing:border-box;text-align:left">{s['low']}</div>
        <div class=t style="top:1560px;font-size:44px;color:#fff;opacity:.85;padding:0 120px 0 60px;box-sizing:border-box;text-align:left">▶ পুরো গল্প আমাদের চ্যানেলে</div>"""
    else:
        b = f"""<div style="position:absolute;inset:0;background:#0a0f1ad9"></div>
        <div class=t style="top:690px;font-size:70px;color:#ffd36a;padding:0 60px;box-sizing:border-box">{s['cta1']}…</div>
        <div class=t style="top:820px;font-size:118px;line-height:1.2;padding:0 40px;box-sizing:border-box">{s['cta2']}</div>
        <div class=t style="top:1080px;font-size:50px;opacity:.9">পিন করা কমেন্টে পুরো ভিডিওর লিংক</div>"""
    return f"<html><head><meta charset=utf-8><style>{css}</style></head><body>{b}</body></html>"
js = ["const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});"]
for s in SH:
    for k in (("top", "cta") if s["cta"] else ("top",)):
        h = f"{O}/_ov/{s['id']}_{k}.html"; open(h, "w").write(html(s, k))
        js.append(f"await p.goto('file://{os.path.abspath(h)}');await p.waitForTimeout(400);await p.screenshot({{path:'{os.path.abspath(O)}/_ov/{s['id']}_{k}.png',omitBackground:true}});")
js.append("await b.close()})()")
open(f"{O}/_ov/shot.js", "w").write("".join(js))
subprocess.run(["node", f"{O}/_ov/shot.js"], check=True, env={**os.environ, "NODE_PATH": subprocess.run(["npm", "root", "-g"], capture_output=True, text=True).stdout.strip()})
for s in SH:
    n = len(s["cuts"]); fg = []; vl = ""; 
    for i, (a, b) in enumerate(s["cuts"]):
        fg.append(f"[0:v]trim={a}:{b},setpts=PTS-STARTPTS[v{i}]")
        d = b - a
        fg.append(f"[0:a]atrim={a}:{b},asetpts=PTS-STARTPTS,afade=t=in:st=0:d=0.12,afade=t=out:st={d-0.15:.2f}:d=0.15[a{i}]")
        vl += f"[v{i}][a{i}]"
    tot = sum(b - a for a, b in s["cuts"])
    fg.append(f"{vl}concat=n={n}:v=1:a=1[vc][ac]")
    fg.append("[vc]split[bgs][fgs]")
    fg.append("[bgs]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,boxblur=28:4,eq=brightness=-0.42:saturation=1.1[bg]")
    fg.append("[fgs]scale=1080:-2[fg]")
    fg.append("[bg][fg]overlay=0:(H-h)/2[c0]")
    fg.append("[c0][1:v]overlay=0:0[c1]")
    if s["cta"]:
        fg.append(f"[2:v]format=rgba,fade=t=in:st={tot-3.2:.2f}:d=0.4:alpha=1[ctaf]")
        fg.append(f"[c1][ctaf]overlay=0:0:enable='gte(t,{tot-3.2:.2f})',format=yuv420p[vout]")
    else:
        fg.append("[c1]format=yuv420p[vout]")
    out = f"{O}/{s['id']}.mp4"
    cmd = ["ffmpeg", "-v", "error", "-y", "-i", SRC, "-loop", "1", "-t", f"{tot:.2f}", "-i", f"{O}/_ov/{s['id']}_top.png", "-loop", "1", "-t", f"{tot:.2f}", "-i", f"{O}/_ov/{s['id']}_{'cta' if s['cta'] else 'top'}.png",
           "-filter_complex", ";".join(fg), "-map", "[vout]", "-map", "[ac]", "-r", "30", "-c:v", "libx264", "-crf", "20", "-preset", "medium", "-c:a", "aac", "-b:a", "192k", "-t", f"{tot:.2f}", out]
    subprocess.run(cmd, check=True); print(out, round(tot, 1), "s")
