"""Speech runs + pitch (male narrator vs female mother voice) from the exact decoded audio."""
import numpy as np, wave, json
w = wave.open("vo/vo16.wav"); x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(float); sr = 16000
h = int(.01 * sr); n = len(x) // h
e = np.sqrt((x[:n * h].reshape(n, h) ** 2).mean(1)); db = 20 * np.log10(e + 1); th = db.max() - 44
sp = db > th
runs = []; s = None
for i, v in enumerate(sp):
    if v and s is None: s = i
    if not v and s is not None: runs.append([s, i]); s = None
if s is not None: runs.append([s, n])
m = [runs[0]]
for a, b in runs[1:]:
    if (a - m[-1][1]) * .01 < 0.10: m[-1][1] = b
    else: m.append([a, b])
def f0(seg):
    out = []
    for k in range(0, len(seg) - 800, 320):
        fr = seg[k:k + 800]; fr = fr - fr.mean()
        if np.sqrt((fr ** 2).mean()) < 300: continue
        ac = np.correlate(fr, fr, "full")[len(fr) - 1:]
        lo, hi = int(sr / 400), int(sr / 70)
        j = lo + np.argmax(ac[lo:hi]); 
        if ac[j] > 0.45 * ac[0]: out.append(sr / j)
    return float(np.median(out)) if out else 0.0
R = []
for a, b in m:
    if (b - a) < 8: continue
    R.append({"s": a / 100, "e": b / 100, "f0": round(f0(x[a * h:b * h]), 0)})
json.dump(R, open("vo/runs.json", "w"))
print(len(R), "runs; total", n / 100)
print(" ".join(f"{r['s']:.2f}-{r['e']:.2f}[{int(r['f0'])}]" for r in R))
