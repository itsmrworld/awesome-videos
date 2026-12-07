"""Whiteboard lesson spec (the seven tips) + the audio events that go with it.
Writes film/src/wb_spec.json (read by the film) and audio-library/_wb_events.json (read by tools/mix.py).
Only Bengali letters/digits/spaces are used on screen: the handwriting font has no Latin symbols."""
import json, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
T = {r["id"]: r for r in json.load(open(f"{ROOT}/timing.json"))}

def circ(cx, cy, r):
    return f"M{cx+r},{cy} A{r},{r} 0 1 1 {cx-r},{cy} A{r},{r} 0 1 1 {cx+r},{cy}"

INK, BLUE, RED, GREEN, ORANGE = "#1d2433", "#1f5fbf", "#d6402f", "#1f9a5a", "#e98a15"
GLYPHS = [
    ["M0,90 L0,-84", "M0,-62 L72,-62 M72,-62 L58,-74 M72,-62 L58,-50", "M0,-22 L-72,-22 M-72,-22 L-58,-34 M-72,-22 L-58,-10", "M0,22 L62,22 M62,22 L48,10 M62,22 L48,34"],
    ["M-52,92 L-52,-66 Q0,-96 52,-66 L52,92 Z", "M-52,92 L52,92", circ(0,-10,30), "M0,-10 L0,-32 M0,-10 L18,0", circ(34,30,5)],
    ["M-78,0 L-32,-52 L72,-52 L72,52 L-32,52 Z", circ(-42,0,6), "M0,-24 L50,-24", "M0,0 L50,0", "M0,24 L36,24"],
    ["M0,56 C-86,-4 -54,-64 0,-26 C54,-64 86,-4 0,56 Z", "M74,44 L74,-50 M58,-34 L74,-50 L90,-34"],
    ["M-84,74 L-84,-18 L-98,-18 L-72,-70 L72,-70 L98,-18 L84,-18 L84,74 Z", "M-30,74 L-30,10 L30,10 L30,74", circ(60,-28,8)],
    ["M-46,42 Q-46,-30 0,-52 Q46,-30 46,42 Z", "M-58,42 L58,42", "M0,-60 L0,-52", "M-12,54 A12,12 0 1 0 12,54", "M-68,-22 Q-76,0 -68,22", "M68,-22 Q76,0 68,22", "M-84,-34 Q-96,0 -84,34", "M84,-34 Q96,0 84,34"],
    ["M-52,-6 L52,-6 L52,76 L-52,76 Z", "M-30,-6 L-30,-42 Q0,-90 30,-42 L30,-6", circ(0,26,9), "M0,36 L0,54"],
]
CROSS = "M-78,-78 L78,78 M78,-78 L-78,78"  # drawn over the doodle for the 'wrong way' tips
SYM = {
    "ok": ("M-14,2 L-4,15 L17,-15", GREEN),
    "no": ("M-13,-13 L13,13 M13,-13 L-13,13", RED),
    "go": ("M-15,0 L15,0 M4,-11 L15,0 L4,11", BLUE),
}
BN = ["১", "২", "৩", "৪", "৫", "৬", "৭"]
TIPS = [
    ("পরিচয় ঠিক করুন", [("go", "ক্রিয়েটর হলে গল্প আর ওয়াচ টাইম"), ("ok", "বিক্রেতা হলে প্রথম ৩ সেকেন্ডে সমাধান")]),
    ("সঠিক সময়ে দরজা খুলুন", [("ok", "দুপুর ১টা আর রাত ৮টা থেকে ১১টা"), ("go", "প্রবাসী ক্রেতা হলে তাদের দেশের সময়")]),
    ("দাম খোলাখুলি লিখুন", [("ok", "দাম আর ডেলিভারি চার্জ লিখে দিন"), ("no", "সময় নষ্টকারীরা সরে যাবে"), ("ok", "ইনবক্সে আসবে আসল ক্রেতা")]),
    ("বুস্ট নয়, সেলস অ্যাড", [("no", "শুধু বুস্টে আসে লাইকার"), ("ok", "সঠিক সেলস অবজেক্টিভ"), ("ok", "সঠিক অডিয়েন্স বেছে নিন")]),
    ("প্রথম ভরসা তৈরি করুন", [("go", "ক্রেতা আগে পেজে উঁকি দেয়"), ("go", "দেখে আর কেউ ভরসা করেছে কি না"), ("no", "ফাঁকা নীরব পেজে সন্দেহ জাগে")]),
    ("দ্রুত সাড়া দিন", [("ok", "দুই মিনিটে উত্তর দিন"), ("ok", "কুইক রিপ্লাই সাজিয়ে রাখুন"), ("ok", "আসল ভিডিও আর সত্যিকারের রিভিউ"), ("no", "সাজানো ছবির ভরসা নয়")]),
    ("ব্যাকআপ রাখুন", [("no", "একটাই পার্সোনাল আইডিতে ভরসা"), ("ok", "ভেরিফায়েড বিজনেস ম্যানেজার"), ("ok", "মজবুত অ্যাড অ্যাকাউন্ট")]),
]
KEYS = ["W1", "W2", "W3", "W4", "W5", "W6", "W7"]
ev = []  # audio events: [t, kind, dur]

def path(d, t0, t1, color, w=7, tr=None, sx=1.0):
    it = {"k": "path", "d": d, "color": color, "w": round(w / sx, 2), "t0": round(t0, 2), "t1": round(t1, 2)}
    if tr: it["tr"] = tr
    ev.append([round(t0, 2), "scribble", round(t1 - t0, 2)])
    return it

def text(s, x, y, size, color, t0, t1, anchor="start"):
    ev.append([round(t0, 2), "scribble", round(t1 - t0, 2)])
    return {"k": "text", "s": s, "x": x, "y": y, "size": size, "color": color, "anchor": anchor, "t0": round(t0, 2), "t1": round(t1, 2)}

pages = []
# ---- title page ----
ts, te = 122.3, T["W1"]["start"]
it = [text("সাতটি অদৃশ্য দেয়াল", 960, 470, 168, BLUE, ts + 0.9, ts + 2.7, "middle"),
      path("M300,520 Q700,545 960,520 T1620,525", ts + 2.7, ts + 3.2, ORANGE, 9)]
for i in range(7):
    x = 600 + i * 120
    it.append(path(f"M{x},650 L{x+84},650 L{x+84},730 L{x},730 Z", ts + 3.0 + i * 0.12, ts + 3.4 + i * 0.12, INK, 6))
    it.append(text(BN[i], x + 42, 712, 56, RED, ts + 3.3 + i * 0.12, ts + 3.55 + i * 0.12, "middle"))
pages.append({"ts": ts, "te": te, "items": it})
# ---- seven tips ----
for i, k in enumerate(KEYS):
    ts, te = T[k]["start"], T[k]["end"]
    L = te - ts
    title, bullets = TIPS[i]
    it = []
    # number badge
    it.append(path(circ(230,230,95), ts + 0.35, ts + 1.0, RED, 8))
    ev.append([round(ts + 0.35, 2), "pop", 0.3])
    it.append(text(BN[i], 230, 280, 128, RED, ts + 0.9, ts + 1.4, "middle"))
    it.append(text(title, 395, 268, 108, BLUE, ts + 1.2, ts + 2.7))
    it.append(path("M395,310 Q700,326 1000,308 T1500,312", ts + 2.7, ts + 3.2, GREEN, 8))
    # doodle on the right
    g = GLYPHS[i]
    s = 2.4
    tr = f"translate(1480,690) scale({s})"
    for j, d in enumerate(g):
        a = ts + 1.6 + j * 0.55
        it.append(path(d, a, a + 0.8, [INK, BLUE, ORANGE, INK][j % 4], 7, tr, s))
    if i in (3, 5):  # boost-for-likes and the staged photo: crossed out in red, the old way
        pass
    n = len(bullets)
    top = 560 if n <= 3 else 520
    gap = 135 if n <= 3 else 118
    span = L - 3.4 - 1.5
    for b, (sym, s_txt) in enumerate(bullets):
        a = ts + 3.3 + span * b / n
        y = top + b * gap
        d, col = SYM[sym]
        it.append(path(d, a, a + 0.45, col, 9, f"translate(225,{y-24})", 1.0))
        ev.append([round(a + 0.45, 2), {"ok": "chime", "no": "thud", "go": "tick"}[sym], 0.4])
        it.append(text(s_txt, 290, y, 62, INK, a + 0.3, a + 1.7))
    pages.append({"ts": round(ts, 2), "te": round(te, 2), "items": it})
    ev.append([round(te - 0.55, 2), "erase", 0.55])
ev.append([round(pages[0]["te"] - 0.55, 2), "erase", 0.55])
ev.append([122.3, "whoosh", 1.0])
json.dump({"pages": pages}, open(f"{ROOT}/film/src/wb_spec.json", "w"), ensure_ascii=False)
json.dump(sorted(ev), open(f"{ROOT}/audio-library/_wb_events.json", "w"))
print(len(pages), "pages,", sum(len(p["items"]) for p in pages), "items,", len(ev), "audio events")
