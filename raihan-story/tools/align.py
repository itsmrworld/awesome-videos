"""Script units -> audio times. Speech runs + pitch give exact anchors for the mother's lines; the rest is a
monotone DP over the pauses between runs (unit length ~ letters), so every unit starts/ends on a real pause."""
import json, math, re, os
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from tools.script import U
R = json.load(open("vo/runs.json"))
n = len(R)
fem = [i for i, r in enumerate(R) if r["f0"] >= 195]
print("female runs:", [(R[i]["s"], R[i]["e"], R[i]["f0"]) for i in fem])
def w(t): return len(re.findall(r"[ঀ-৿]", t)) - len(re.findall(r"[ঁ-ঃ়া-্]", t)) * 0.0
W = [w(t) for _, _, t in U]
tot_sp = sum(r["e"] - r["s"] for r in R); rate = tot_sp / sum(W)
gap = [0] + [R[i]["s"] - R[i - 1]["e"] for i in range(1, n)] + [0]  # gap[i] = pause before run i
def cost(i, a, b):  # unit i covers runs a..b-1
    D = R[b - 1]["e"] - R[a]["s"]; E = W[i] * rate * 1.12
    return 6 * math.log(D / E) ** 2 if D > 0.2 else 99
def bonus(i, b):  # ending unit i at run boundary b (a pause)
    g = min(gap[b], 1.2) if b < n else 1.2
    t = U[i][2]; strong = t.rstrip().endswith(("।", "?", "...", "."))
    return -(2.2 if strong else 0.8) * g
# anchors: units that must be exactly specific female runs
ANCH = {}
fm = [i for i in fem]
def runidx(s): return min(range(n), key=lambda i: abs(R[i]["s"] - s))
FEM_UNITS = {"u07": (23.71, 25.62), "u08": (26.32, 28.95), "u14": (55.89, 58.94), "u15": (59.65, 60.62), "u47": (256.09, 257.64)}
for u, (s, e) in FEM_UNITS.items():
    a = runidx(s); b = min(range(n), key=lambda i: abs(R[i]["e"] - e)) + 1; ANCH[u] = (a, b)
ids = [u[0] for u in U]
# DP between anchors
bounds = {}  # unit idx -> (a,b)
for u, ab in ANCH.items(): bounds[ids.index(u)] = ab
INF = 1e9
def solve(u0, u1, r0, r1):  # units u0..u1-1 over runs r0..r1-1
    k = u1 - u0
    if k == 0: return
    dp = [[INF] * (r1 + 1) for _ in range(k + 1)]; bp = [[0] * (r1 + 1) for _ in range(k + 1)]
    dp[0][r0] = 0
    for i in range(k):
        for a in range(r0, r1):
            if dp[i][a] >= INF: continue
            for b in range(a + 1, min(r1, a + 14) + 1):
                if any(r0 <= f < r1 and a <= f < b for f in fem) and False: pass
                c = dp[i][a] + cost(u0 + i, a, b) + (bonus(u0 + i, b) if b < r1 or u1 < len(U) else 0)
                if c < dp[i + 1][b]: dp[i + 1][b] = c; bp[i + 1][b] = a
    b = r1; res = []
    for i in range(k, 0, -1):
        a = bp[i][b]; res.append((u0 + i - 1, a, b)); b = a
    for ui, a, b in res: bounds[ui] = (a, b)
order = sorted(bounds)
prev_u, prev_r = 0, 0
for ui in order:
    a, b = bounds[ui]; solve(prev_u, ui, prev_r, a); prev_u, prev_r = ui + 1, b
solve(prev_u, len(U), prev_r, n)
out = []
for i, (uid, sp, t) in enumerate(U):
    a, b = bounds[i]; out.append({"id": uid, "sp": sp, "start": R[a]["s"], "end": R[b - 1]["e"], "text": t, "runs": [[R[j]["s"], R[j]["e"]] for j in range(a, b)]})
json.dump(out, open("timing.json", "w"), ensure_ascii=False, separators=(",", ":"))
for o in out: print(o["id"], o["sp"], f"{o['start']:.2f}-{o['end']:.2f}", f"{o['end']-o['start']:.1f}s", o["text"][:40])
