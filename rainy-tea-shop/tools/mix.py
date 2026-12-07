"""Final audio mix v2 -> out/mix_v2.wav (one continuous file; the film is muxed with it afterwards).
Scene-appropriate beds only: rain just in the rain scenes, night/whiteboard/dawn get their own sound + music.
Mixed in numpy so there is exactly ONE continuous audio stream (no per-segment audio, no seams)."""
import json, subprocess, os, numpy as np
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(ROOT)
SR = 48000; TOTAL = 292.32
T = {r["id"]: r for r in json.load(open("timing.json"))}
EV = json.load(open("audio-library/_wb_events.json"))
_c = {}
def load(p):
    if p not in _c:
        raw = subprocess.run(["ffmpeg", "-v", "error", "-i", p, "-f", "f32le", "-ac", "2", "-ar", str(SR), "-"], capture_output=True, check=True).stdout
        _c[p] = np.frombuffer(raw, np.float32).reshape(-1, 2).copy()
    return _c[p]
N = int(TOTAL * SR) + SR
bus = np.zeros((N, 2), np.float32)
db = lambda g: 10 ** (g / 20)
def loopto(x, n, xf=int(1.5 * SR)):
    if len(x) >= n: return x[:n]
    out = x.copy(); fade = np.linspace(0, 1, xf)[:, None].astype(np.float32)
    while len(out) < n:
        out = np.concatenate([out[:-xf], out[-xf:] * (1 - fade) + x[:xf] * fade, x[xf:]])
    return out[:n]
def put(p, a, b=None, g=-6, fi=0.0, fo=0.2, loop=False, lp=None):
    x = load(p)
    if b is not None:
        n = int((b - a) * SR); x = loopto(x, n) if loop else x[:n]
    if lp:
        X = np.fft.rfft(x, axis=0); f = np.fft.rfftfreq(len(x), 1 / SR)[:, None]; x = np.fft.irfft(X / (1 + (f / lp) ** 4), len(x), axis=0).astype(np.float32)
    n = len(x); x = x * db(g)
    if fi > 0: k = min(int(fi * SR), n); x[:k] *= np.linspace(0, 1, k)[:, None]
    if fo > 0: k = min(int(fo * SR), n); x[n - k:] *= np.linspace(1, 0, k)[:, None]
    i = int(a * SR); j = min(i + n, N); bus[i:j] += x[: j - i]
A, S, Y, M = "audio-library/ambience/", "audio-library/sfx/", "audio-library/synth/", "audio-library/music/"
# ---- rain scenes only (0-88s) ----
put(A + "amb_rain_street_loop.wav", 0, 46, -4, 1.5, 5, True)
put(A + "amb_rain_street_loop.wav", 44, 88, -13, 4, 3, True)
put(A + "amb_crowded_teastall_loop.wav", 15, 47, -5, 4, 3, True)
put(A + "amb_crowded_teastall_loop.wav", 44, 71, -18, 3, 4, True)
put(A + "amb_empty_shop_loop.wav", 60, 97, -10, 6, 5, True)
put(M + "music_A_rain.wav", 0, 97, -19, 3, 3)
put(S + "sfx_rain_fade_stop.wav", 86.8, None, -3, 0, 1.5)
# ---- night street, rain has stopped (97-122s) ----
put(Y + "amb_crickets_night.wav", 95, 123, -11, 4, 3, True)
put(Y + "amb_wind_soft.wav", 95, 123, -19, 4, 3, True)
put(S + "sfx_clock_tick_loop.wav", 99, 122, -15, 2, 2, True)
put(M + "music_B_night.wav", 97, 124, -18, 3, 2.5)
# ---- whiteboard lesson (122.3-211s): music + marker/eraser sounds only ----
put(M + "music_C_lesson.wav", 122.3, 212, -20, 1.5, 3)
kind = {"chime": ("sfx_chime_ok", -9), "thud": ("sfx_thud_no", -8), "tick": ("sfx_tick", -11), "pop": ("sfx_pop", -9),
        "erase": ("sfx_eraser_swipe", -11), "whoosh": ("sfx_whoosh2", -9)}
for t, k, d in EV:
    if k == "scribble":
        put(Y + "sfx_marker_scribble.wav", t, t + max(0.25, min(d, 3.9)), -20, 0.04, 0.12)
    else:
        f, g = kind[k]; put(Y + f + ".wav", t, None, g, 0, 0.05)
# ---- dawn: birds, breeze, the stall coming alive, then music (211-292s) ----
put(Y + "amb_birds_dawn.wav", 209, TOTAL, -13, 5, 4, True)
put(Y + "amb_wind_soft.wav", 209, TOTAL, -20, 4, 4, True)
put(A + "amb_crowded_teastall_loop.wav", 226, TOTAL, -20, 10, 4, True, lp=1500)
put(M + "music_D_dawn.wav", 210.5, TOTAL, -18, 3, 3.5)
# ---- story one-shots ----
def sfx(f, a, g=-4, dur=None, fo=0.15): put(S + f + ".wav", a, (a + dur) if dur else None, g, 0, fo)
sfx("sfx_footsteps_puddle", 1.2, -5, 7.5, 1.5); sfx("sfx_thunder_distant", 7.0, -8, None, 1.5)
sfx("sfx_cloth_wipe", T["S02d"]["start"] + 0.3, -5, None, 0.8); sfx("sfx_sigh", T["S02e"]["start"] + 2.2, -5)
sfx("sfx_door_bell", 46.0, -3); sfx("sfx_tea_pour", 47.9, -4, 3.6, 0.5); sfx("sfx_cup_set_down", 51.4, -5); sfx("sfx_tea_sip", 52.6, -7)
sfx("sfx_footsteps_puddle", 90.0, -10, 6, 1.5)
sfx("sfx_lantern_light", 214.9, -3); sfx("sfx_cup_set_down", 222.6, -7)
sfx("sfx_whoosh_soft", T["S08a"]["start"] - 0.3, -10); sfx("sfx_lantern_light", T["S08b"]["start"] + 3.0, -6)
# ---- voice (single file, untouched, full level) + master ----
vo = load("vo/full.mp3"); bus[: len(vo)] += vo
bus = bus[: int(TOTAL * SR)]
bus = np.tanh(bus * 0.9) / np.tanh(0.9)  # gentle glue/limit
tmp = "out/_mix_raw.wav"; os.makedirs("out", exist_ok=True)
import wave
with wave.open(tmp, "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(bus, -1, 1) * 32767).astype("<i2").tobytes())
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", tmp, "-af", "loudnorm=I=-16:TP=-1.5:LRA=9", "-ar", "48000", "out/mix_v2.wav"], check=True)
os.remove(tmp); print("mix ok", len(EV), "events")
