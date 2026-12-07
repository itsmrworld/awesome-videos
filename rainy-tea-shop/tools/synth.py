"""Procedural sounds and music beds (numpy only). Outputs 44.1 kHz mono wavs into audio-library/synth and audio-library/music.
These are placeholders you can swap for ElevenLabs-generated files with the same names."""
import numpy as np, os, wave
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SR = 44100
rs = np.random.RandomState(7)

def save(path, x, peak=0.9):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    x = np.asarray(x, dtype=np.float64)
    m = np.max(np.abs(x)) or 1.0
    y = np.int16(np.clip(x / m * peak, -1, 1) * 32767)
    with wave.open(path, "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(y.tobytes())

def tt(d): return np.arange(int(d * SR)) / SR
def env_adsr(n, a, d, s, r):
    e = np.ones(n) * s
    na, nd, nr = int(a * SR), int(d * SR), int(r * SR)
    if na: e[:na] = np.linspace(0, 1, na)
    if nd: e[na:na + nd] = np.linspace(1, s, nd)
    if nr: e[-nr:] *= np.linspace(1, 0, nr)
    return e
def fftconv(x, h):
    n = len(x) + len(h) - 1; N = 1 << (n - 1).bit_length()
    return np.fft.irfft(np.fft.rfft(x, N) * np.fft.rfft(h, N), N)[:n]
def reverb(x, secs=2.6, wet=0.35, seed=3):
    r = np.random.RandomState(seed)
    n = int(secs * SR); h = r.randn(n) * np.exp(-np.arange(n) / SR * (6.9 / secs))
    h[:int(0.012 * SR)] *= np.linspace(0, 1, int(0.012 * SR))
    # darken the tail
    k = np.exp(-np.arange(200) / 50.0); k /= k.sum(); h = np.convolve(h, k, mode="same")
    y = fftconv(x, h / np.sqrt((h ** 2).sum()))[:len(x)]
    return x * (1 - wet) + y * wet
def lowpass(x, fc):
    a = np.exp(-2 * np.pi * fc / SR); y = np.zeros_like(x); s = 0.0
    for i in range(len(x)):
        s = (1 - a) * x[i] + a * s; y[i] = s
    return y
def lp_fast(x, fc):  # FFT brickwall-ish for long buffers
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR)
    X *= 1 / (1 + (f / fc) ** 4); return np.fft.irfft(X, len(x))
def bp_fast(x, lo, hi):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR)
    X *= (1 / (1 + (lo / np.maximum(f, 1)) ** 4)) * (1 / (1 + (f / hi) ** 4)); return np.fft.irfft(X, len(x))
def mtof(m): return 440.0 * 2 ** ((m - 69) / 12.0)

def pluck(freq, d, amp=1.0, bright=1.0):
    t = tt(d); x = np.zeros_like(t)
    for h, a in enumerate([1, .5, .25, .12, .06], start=1):
        x += a * bright ** (h - 1) * np.sin(2 * np.pi * freq * h * (1 + 0.0004 * h * h) * t)
    e = np.exp(-t * 2.8) * np.minimum(1, t / 0.006)
    return x * e * amp
def marimba(freq, d=0.7, amp=1.0):
    t = tt(d); x = np.sin(2 * np.pi * freq * t) * np.exp(-t * 7) + 0.35 * np.sin(2 * np.pi * freq * 4 * t) * np.exp(-t * 22)
    return x * np.minimum(1, t / 0.003) * amp
def pad(freqs, d, amp=1.0, a=1.8, r=2.5):
    t = tt(d); x = np.zeros_like(t)
    for f in freqs:
        for det in (-0.004, 0.0, 0.005):
            for h, ha in ((1, 1), (2, .35), (3, .15), (4, .05)):
                x += ha * np.sin(2 * np.pi * f * h * (1 + det) * t + rs.rand() * 6.28)
    x *= 1 + 0.12 * np.sin(2 * np.pi * 0.23 * t + rs.rand() * 6.28)
    return x * env_adsr(len(t), a, 0.5, 0.9, r) * amp / max(1, len(freqs))
def place(buf, snd, at, gain=1.0):
    i = int(at * SR); n = min(len(snd), len(buf) - i)
    if n > 0 and i >= 0: buf[i:i + n] += snd[:n] * gain

# ------------------------------------------------------------- music
def music_rain(dur=97.0):
    out = np.zeros(int(dur * SR)); ch = [[45, 52, 57, 60], [41, 48, 53, 57], [48, 55, 60, 64], [43, 50, 55, 59]]
    t0 = 0.0; k = 0
    while t0 < dur:
        place(out, pad([mtof(m) for m in ch[k % 4]], 9.0, 1.0), t0, 1.0); t0 += 8.0; k += 1
    notes = [69, 72, 74, 76, 79, 67]; t = 3.0; r = np.random.RandomState(11)
    while t < dur - 4:
        place(out, pluck(mtof(notes[r.randint(len(notes))]), 3.2, 0.5), t, 0.6); t += r.uniform(2.6, 5.2)
    out = reverb(out, 3.2, 0.4) * np.interp(np.arange(len(out)) / SR, [0, 4, dur - 6, dur], [0, 1, 1, 0.0])
    return out
def music_night(dur=27.0):
    out = np.zeros(int(dur * SR))
    place(out, pad([mtof(33), mtof(40)], dur, 1.0, a=4, r=3), 0, 1.0)
    for i, (m, at) in enumerate([(81, 3.0), (80, 8.5), (76, 14.0), (69, 19.5), (81, 23.0)]):
        place(out, pluck(mtof(m), 4.0, 0.5, 0.7), at, 0.5)
    t = tt(dur); swell = np.clip((t - 18) / 8, 0, 1) ** 2
    out += lp_fast(rs.randn(len(t)), 900) * 0.02 * swell
    out = reverb(out, 3.6, 0.45) * np.interp(t, [0, 3, dur - 2, dur], [0, 1, 1, 0.0])
    return out
def music_lesson(dur=90.0):
    bpm = 100.0; beat = 60 / bpm; out = np.zeros(int(dur * SR))
    prog = [(48, [60, 64, 67, 69]), (43, [55, 59, 62, 67]), (45, [57, 60, 64, 69]), (41, [53, 57, 60, 65])]
    arp = [0, 1, 2, 3, 2, 1, 2, 1]
    bar = 0; t = 0.0
    while t < dur - beat:
        root, tones = prog[bar % 4]
        place(out, marimba(mtof(root - 12), 0.9, 0.9), t, 0.5); place(out, marimba(mtof(root - 12), 0.9, 0.7), t + 2 * beat, 0.4)
        for i in range(8):
            place(out, marimba(mtof(tones[arp[i]] + 12), 0.5, 0.8), t + i * beat / 2, 0.30 if i % 2 == 0 else 0.22)
        place(out, pad([mtof(m) for m in tones[:3]], 4 * beat + 0.8, 0.6, 0.4, 0.8), t, 0.5)
        sh = lp_fast(rs.randn(int(0.04 * SR)), 12000) * np.exp(-tt(0.04) * 120)
        for i in range(4): place(out, sh, t + (i + 0.5) * beat, 0.05)
        t += 4 * beat; bar += 1
    out = reverb(out, 1.4, 0.22) * np.interp(np.arange(len(out)) / SR, [0, 2, dur - 4, dur], [0, 1, 1, 0.0])
    return out
def music_dawn(dur=82.0):
    out = np.zeros(int(dur * SR)); ch = [[48, 55, 60, 64], [43, 50, 55, 59], [45, 52, 57, 60], [41, 48, 53, 57]]
    t0 = 0.0; k = 0
    while t0 < dur - 6:
        place(out, pad([mtof(m) for m in ch[k % 4]], 9.5, 1.0, 2.0, 3.0), t0, 1.0); t0 += 8.0; k += 1
    r = np.random.RandomState(5); arp = [0, 1, 2, 3, 2, 1]
    t = 6.0; i = 0
    while t < 66:
        c = ch[int(t // 8) % 4]; place(out, pluck(mtof(c[arp[i % 6]] + 12), 2.2, 0.6, 1.2), t, 0.5 * np.clip((t - 6) / 20, 0.3, 1)); t += 0.5; i += 1
    # resolved ending: bell tones over a held C chord
    for m, at in ((84, 67.5), (79, 69.5), (76, 71.5), (72, 74.0)): place(out, pluck(mtof(m), 6.0, 0.7, 0.8), at, 0.5)
    place(out, pad([mtof(m) for m in [48, 55, 60, 64, 67]], 14, 1.0, 2.5, 6), 66, 1.0)
    out = reverb(out, 3.4, 0.4) * np.interp(np.arange(len(out)) / SR, [0, 4, dur - 9, dur], [0, 1, 1, 0.0])
    return out

# ------------------------------------------------------------- sfx
def crickets(dur=30.0):
    t = tt(dur); out = np.zeros_like(t); r = np.random.RandomState(2)
    for c in range(5):
        f = r.uniform(4100, 5000); rate = r.uniform(26, 34); per = r.uniform(0.55, 0.9); ph = r.rand() * per
        gate = ((t + ph) % per) < r.uniform(0.18, 0.28)
        pulse = np.maximum(0, np.sin(2 * np.pi * rate * t)) ** 2
        x = np.sin(2 * np.pi * f * t) * pulse * gate
        out += lp_fast(x, 6500) * r.uniform(0.4, 1.0)
    return out * np.interp(t, [0, 2, dur - 2, dur], [0, 1, 1, 0])
def birds(dur=34.0):
    t = tt(dur); out = np.zeros_like(t); r = np.random.RandomState(9)
    for b in range(11):
        at = r.uniform(0.5, dur - 3); kind = r.randint(3); base = r.uniform(2200, 4200); n = r.randint(3, 7)
        for k in range(n):
            d = r.uniform(0.07, 0.17); tc = tt(d); sweep = r.uniform(-1400, 2000)
            f = base + sweep * tc / d + 250 * np.sin(2 * np.pi * 28 * tc) * (kind == 1)
            ph = 2 * np.pi * np.cumsum(f) / SR
            snd = np.sin(ph) * np.sin(np.pi * tc / d) ** 1.5
            if kind == 2: snd += 0.4 * np.sin(2 * ph)
            place(out, snd, at + k * (d + r.uniform(0.04, 0.09)), r.uniform(0.35, 0.9))
    out = reverb(out, 1.6, 0.3)
    return out * np.interp(t, [0, 3, dur - 3, dur], [0, 1, 1, 0])
def wind(dur=30.0):
    t = tt(dur); n = lp_fast(rs.randn(len(t)), 500)
    return n * (0.6 + 0.4 * np.sin(2 * np.pi * 0.11 * t + 1)) * (0.7 + 0.3 * np.sin(2 * np.pi * 0.27 * t))
def scribble(dur=4.0):
    t = tt(dur); n = bp_fast(rs.randn(len(t)), 1800, 7000)
    stroke = np.abs(np.sin(2 * np.pi * (6 + 3 * np.sin(2 * np.pi * 0.7 * t)) * t)) ** 0.6
    return n * stroke * np.minimum(1, t / 0.03) * np.minimum(1, (dur - t) / 0.05)
def erase(dur=0.6):
    t = tt(dur); n = bp_fast(rs.randn(len(t)), 400, 3500)
    return n * np.sin(np.pi * t / dur) ** 1.4
def chime(dur=1.1):
    t = tt(dur); return (np.sin(2 * np.pi * 988 * t) + 0.6 * np.sin(2 * np.pi * 1480 * t) * np.exp(-t * 2)) * np.exp(-t * 4.5) * np.minimum(1, t / 0.004)
def thud(dur=0.5):
    t = tt(dur); return np.sin(2 * np.pi * (95 - 40 * t) * t) * np.exp(-t * 11) + 0.25 * lp_fast(rs.randn(len(t)), 900) * np.exp(-t * 40)
def tick(dur=0.12):
    t = tt(dur); return np.sin(2 * np.pi * 2200 * t) * np.exp(-t * 90) + 0.3 * rs.randn(len(t)) * np.exp(-t * 200)
def pop(dur=0.25):
    t = tt(dur); return np.sin(2 * np.pi * (700 * np.exp(-t * 14) + 150) * t) * np.exp(-t * 18)
def whoosh2(dur=1.2):
    t = tt(dur); n = bp_fast(rs.randn(len(t)), 500, 5000)
    return n * np.sin(np.pi * t / dur) ** 2

if __name__ == "__main__":
    M = f"{ROOT}/audio-library/music/"; S = f"{ROOT}/audio-library/synth/"
    save(M + "music_A_rain.wav", music_rain()); save(M + "music_B_night.wav", music_night())
    save(M + "music_C_lesson.wav", music_lesson()); save(M + "music_D_dawn.wav", music_dawn())
    for n, f in (("amb_crickets_night", crickets), ("amb_birds_dawn", birds), ("amb_wind_soft", wind), ("sfx_marker_scribble", scribble),
                 ("sfx_eraser_swipe", erase), ("sfx_chime_ok", chime), ("sfx_thud_no", thud), ("sfx_tick", tick), ("sfx_pop", pop), ("sfx_whoosh2", whoosh2)):
        save(S + n + ".wav", f())
    print("synth done")
