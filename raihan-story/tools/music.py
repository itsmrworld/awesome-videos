"""Music stems and story SFX for the Raihan film (procedural placeholders; swap for ElevenLabs Music files with the same names)."""
import os, sys, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import synth as S
from synth import SR, tt, mtof, pluck, marimba, pad, place, reverb, lp_fast, bp_fast, save
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
AL = f"{ROOT}/audio-library"
rs = np.random.RandomState(21)
def flute(freq, d, amp=1.0):
    t = tt(d); vib = 1 + 0.005 * np.sin(2 * np.pi * 5.1 * t) * np.clip(t / 0.5, 0, 1)
    ph = 2 * np.pi * np.cumsum(freq * vib) / SR
    x = np.sin(ph) + 0.22 * np.sin(2 * ph) + 0.06 * np.sin(3 * ph) + lp_fast(rs.randn(len(t)), 3200) * 0.07
    return x * S.env_adsr(len(t), 0.09, 0.12, 0.8, min(0.35, d * 0.4)) * amp
def piano(freq, d=2.6, amp=1.0):
    t = tt(d); x = np.zeros_like(t)
    for h, a in enumerate([1, .45, .22, .1, .05], start=1): x += a * np.sin(2 * np.pi * freq * h * (1 + 0.0003 * h * h) * t) * np.exp(-t * (1.6 + 0.9 * h))
    return x * np.minimum(1, t / 0.004) * amp
def fade(x, a, b, dur):
    t = np.arange(len(x)) / SR; return x * np.interp(t, [0, a, dur - b, dur], [0, 1, 1, 0])
def chords(seq, bar, dur, pad_amp=1.0, arp=True, arp_amp=0.5, oct_up=12, step=0.5, bright=1.0, start=0.0):
    out = np.zeros(int(dur * SR)); t0 = start; k = 0
    while t0 < dur - 1:
        root, tones = seq[k % len(seq)]
        place(out, pad([mtof(m) for m in tones[:3]] + [mtof(root - 12)], bar + 1.6, pad_amp, 1.2, 2.0), t0, 0.7)
        if arp:
            n = int(bar / step)
            for i in range(n): place(out, piano(mtof(tones[[0, 1, 2, 1][i % 4]] + oct_up), 1.6, 0.5 * bright), t0 + i * step, arp_amp * (0.55 if i % 2 else 0.85))
        t0 += bar; k += 1
    return out
Am = (45, [57, 60, 64]); F = (41, [53, 57, 60]); C = (48, [60, 64, 67]); G = (43, [55, 59, 62]); Dm = (50, [62, 65, 69]); E7 = (52, [56, 59, 64]); Em = (52, [59, 64, 67])
def m_home(dur=64.0):
    o = chords([C, Am, F, G], 4.0, dur, 0.9, True, 0.4, step=0.67)
    for m, at in ((76, 19), (79, 21), (81, 23.5), (79, 26), (76, 29), (72, 31.5), (76, 41), (79, 43.5), (81, 46), (84, 48.5)): place(o, flute(mtof(m), 2.4, 0.5), at, 0.5)
    return fade(reverb(o, 2.6, 0.32), 3, 4, dur)
def m_sorrow(dur=43.0):
    o = chords([Am, Dm, F, E7], 6.0, dur, 1.0, True, 0.3, step=1.0)
    for m, at in ((69, 3), (67, 6), (64, 10), (60, 14), (64, 20), (65, 24), (69, 27)): place(o, flute(mtof(m), 3.2, 0.5), at, 0.5)
    for i, m in enumerate([57, 60, 64, 69, 72, 76, 81]): place(o, piano(mtof(m), 3.0, 0.8), 31 + i * 1.2, 0.6)  # the promise: rising line
    place(o, pad([mtof(m) for m in [45, 52, 57, 64, 69]], 12, 1.2, 4.0, 3.0), 30, 0.8)
    return fade(reverb(o, 3.4, 0.4), 3, 3, dur)
def m_grind(dur=61.0):
    bpm = 112; beat = 60 / bpm; o = np.zeros(int(dur * SR)); seq = [Am, F, C, G]; t = 0.0; k = 0
    while t < dur - 2:
        root, tn = seq[k % 4]
        place(o, piano(mtof(root - 12), 1.8, 0.9), t, 0.6); place(o, piano(mtof(root - 12), 1.8, 0.9), t + 2 * beat, 0.5)
        for i in range(8): place(o, piano(mtof(tn[[0, 1, 2, 1, 0, 1, 2, 1][i]] + 12), 0.9, 0.7), t + i * beat / 2, 0.35 if i % 2 == 0 else 0.25)
        place(o, pad([mtof(m) for m in tn], 4 * beat + 1, 0.8, 0.5, 1.0), t, 0.45)
        t += 4 * beat; k += 1
    thump = np.sin(2 * np.pi * 55 * tt(0.4)) * np.exp(-tt(0.4) * 9)
    tt_ = 0.0
    while tt_ < dur - 1:
        tension = np.clip((tt_ - 22) / 25, 0, 1); place(o, thump, tt_, 0.5 * (0.2 + tension)); tt_ += beat * (1 - 0.35 * tension)
    place(o, pad([mtof(45), mtof(51), mtof(57)], 38, 1.0, 8.0, 3.0), 22, 0.45)  # dissonant swell as dangers appear
    return fade(reverb(o, 1.6, 0.25), 2, 3, dur)
def m_mentor(dur=39.0):
    o = np.zeros(int(dur * SR))
    for i, (r_, tn) in enumerate([Am, F, Am, Dm]): place(o, pad([mtof(m) for m in tn] + [mtof(r_ - 12)], 7.5, 0.9, 2.0, 2.5), i * 6.0, 0.6)
    for i, m in enumerate([57, 60, 64, 60, 57, 60, 64, 67]): place(o, piano(mtof(m + 12), 2.4, 0.6), 2 + i * 2.2, 0.4)
    w = chords([C, G, Am, F], 4.5, dur - 22.0, 1.1, True, 0.45, step=0.75)
    place(o, w, 22.0, 1.0)
    for m, at in ((79, 24), (81, 26.5), (84, 29), (81, 31.5), (79, 34)): place(o, flute(mtof(m), 2.6, 0.6), at, 0.5)
    return fade(reverb(o, 3.0, 0.35), 2.5, 3, dur)
def m_systems(dur=41.0):
    bpm = 104; beat = 60 / bpm; o = np.zeros(int(dur * SR)); seq = [C, G, Am, F]; t = 0.0; k = 0
    while t < dur - 1:
        root, tn = seq[k % 4]
        place(o, piano(mtof(root - 12), 1.5, 0.8), t, 0.5)
        for i in range(8): place(o, marimba(mtof(tn[[0, 2, 1, 2, 0, 2, 1, 2][i]] + 12 + (12 if i % 4 == 3 else 0)), 0.5, 0.8), t + i * beat / 2, 0.32 if i % 2 == 0 else 0.22)
        place(o, pad([mtof(m) for m in tn], 4 * beat + 0.6, 0.7, 0.4, 0.8), t, 0.4)
        sh = lp_fast(rs.randn(int(0.04 * SR)), 12000) * np.exp(-tt(0.04) * 120)
        for i in range(8): place(o, sh, t + (i + 0.5) * beat / 2, 0.045)
        t += 4 * beat; k += 1
    return fade(reverb(o, 1.3, 0.2), 2, 3, dur)
def m_finale(dur=73.0):
    o = chords([C, G, Am, F], 5.0, dur - 10, 1.1, True, 0.4, step=0.83)
    o2 = np.zeros(int(dur * SR)); o2[:len(o)] = o; o = o2
    mel = [(79, 6), (81, 8.5), (84, 11), (81, 14), (79, 17), (76, 20), (79, 28), (81, 31), (84, 34), (88, 37.5), (84, 41), (81, 44), (79, 47), (84, 52)]
    for m, at in mel: place(o, flute(mtof(m), 3.0, 0.6), at, 0.5)
    for m, at in ((84, 60), (79, 62), (76, 64), (72, 66.5)): place(o, pluck(mtof(m), 6.0, 0.7, 0.8), at, 0.5)
    place(o, pad([mtof(m) for m in [48, 55, 60, 64, 67]], 14, 1.0, 2.5, 6), 58, 0.9)
    return fade(reverb(o, 3.4, 0.4), 3, 6, dur)
# ---- story sfx ----
def door_shut():
    t = tt(0.9); x = np.sin(2 * np.pi * 70 * t) * np.exp(-t * 9) + 0.5 * lp_fast(rs.randn(len(t)), 900) * np.exp(-t * 14)
    c = np.zeros_like(t); i = int(0.12 * SR); c[i:i + 400] = rs.randn(400) * np.exp(-np.arange(400) / 80); return x + 0.3 * c
def clank():
    t = tt(0.7); x = sum(a * np.sin(2 * np.pi * f * t) * np.exp(-t * d) for f, a, d in ((820, 1, 9), (1330, .6, 12), (2170, .4, 18), (3100, .2, 25)))
    return x + 0.4 * rs.randn(len(t)) * np.exp(-t * 90)
def sting():
    t = tt(3.5); x = (np.sin(2 * np.pi * 55 * t) + 0.7 * np.sin(2 * np.pi * 58.3 * t) + 0.4 * np.sin(2 * np.pi * 110 * t)) * np.sin(np.pi * np.clip(t / 3.5, 0, 1)) ** 1.5
    return lp_fast(x, 400)
def heartbeat(dur=24.0):
    o = np.zeros(int(dur * SR)); th = np.sin(2 * np.pi * 52 * tt(0.35)) * np.exp(-tt(0.35) * 11); t = 0.0
    while t < dur - 1: place(o, th, t, 1.0); place(o, th, t + 0.21, 0.7); t += 0.86
    return o
def typing(dur=10.0):
    o = np.zeros(int(dur * SR)); t = 0.2
    while t < dur - 0.2:
        for k in range(rs.randint(3, 9)):
            n = int(0.02 * SR); click = rs.randn(n) * np.exp(-np.arange(n) / (0.004 * SR)); place(o, bp_fast(click, 1500, 6000), t, rs.uniform(0.3, 0.8)); t += rs.uniform(0.07, 0.16)
        t += rs.uniform(0.3, 0.9)
    return o
def plip():
    t = tt(0.4); f = 900 * np.exp(-t * 7) + 250; return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 11)
def buzz():
    t = tt(0.35); return lp_fast(np.sign(np.sin(2 * np.pi * 110 * t)) * 0.6, 1800) * np.exp(-t * 6)
def foot(dur=3.0):
    o = np.zeros(int(dur * SR)); t = 0.1
    while t < dur - 0.3: n = int(0.12 * SR); place(o, lp_fast(rs.randn(n), 500) * np.exp(-np.arange(n) / (0.03 * SR)), t, 0.9); t += 0.52
    return o
if __name__ == "__main__":
    for n, f, d in (("music_M1_home", m_home, 64), ("music_M2_sorrow", m_sorrow, 43), ("music_M3_struggle", m_grind, 61), ("music_M4_mentor", m_mentor, 39), ("music_M5_systems", m_systems, 41), ("music_M6_finale", m_finale, 73)):
        save(f"{AL}/music/{n}.wav", f(d)); print(n)
    for n, x in (("sfx_door_shut", door_shut()), ("sfx_clank", clank()), ("sfx_sting", sting()), ("sfx_heartbeat", heartbeat()), ("sfx_typing", typing()), ("sfx_plip", plip()), ("sfx_buzz", buzz()), ("sfx_foot_soft", foot())):
        save(f"{AL}/synth/{n}.wav", x)
    print("done")
