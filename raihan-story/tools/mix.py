"""Final audio mix -> out/mix.wav : the user's voice at full level, scene-fitting beds, story SFX and music with speech ducking.
One continuous file; the video is muxed with it at the end."""
import json, subprocess, os, numpy as np, wave
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(ROOT)
SR = 48000; TOTAL = 308.35
TM = {u["id"]: u for u in json.load(open("timing.json"))}
def ph(i, f):
    R = TM[i]["runs"]; tot = sum(b - a for a, b in R); want = max(0, min(1, f)) * tot
    for a, b in R:
        if want <= b - a: return a + want
        want -= b - a
    return R[-1][1]
_c = {}
def load(p):
    if p not in _c:
        raw = subprocess.run(["ffmpeg", "-v", "error", "-i", p, "-f", "f32le", "-ac", "2", "-ar", str(SR), "-"], capture_output=True, check=True).stdout
        _c[p] = np.frombuffer(raw, np.float32).reshape(-1, 2).copy()
    return _c[p]
N = int((TOTAL + 2) * SR)
bus = np.zeros((N, 2), np.float32); mus = np.zeros((N, 2), np.float32)
db = lambda g: 10 ** (g / 20)
def loopto(x, n, xf=int(1.5 * SR)):
    if len(x) >= n: return x[:n]
    out = x.copy(); fd = np.linspace(0, 1, xf)[:, None].astype(np.float32)
    while len(out) < n: out = np.concatenate([out[:-xf], out[-xf:] * (1 - fd) + x[:xf] * fd, x[xf:]])
    return out[:n]
def put(p, a, b=None, g=-6, fi=0.0, fo=0.2, loop=False, target=None):
    x = load(p)
    if b is not None: n = int((b - a) * SR); x = loopto(x, n) if loop else x[:n]
    n = len(x); x = x * db(g)
    if fi > 0: k = min(int(fi * SR), n); x[:k] *= np.linspace(0, 1, k)[:, None]
    if fo > 0: k = min(int(fo * SR), n); x[n - k:] *= np.linspace(1, 0, k)[:, None]
    i = int(a * SR); j = min(i + n, N); (target if target is not None else bus)[i:j] += x[: j - i]
A, S, Y, M = "audio-library/ambience/", "audio-library/sfx/", "audio-library/synth/", "audio-library/music/"
def music(name, a, b, g=-14, fi=2.0, fo=3.0): put(M + name + ".wav", a, b, g, fi, fo, target=mus)
# ---- music, one mood per part of the story ----
music("music_M1_home", 0, 62.5, -15); music("music_M2_sorrow", 60.0, 103.0, -14); music("music_M3_struggle", 101.0, 161.5, -14)
music("music_M4_mentor", 160.0, 199.0, -14); music("music_M5_systems", 197.5, 238.5, -16); music("music_M6_finale", 237.0, 308.3, -14, 2.5, 4.0)
# ---- beds: only what that place would really sound like ----
put(A + "amb_calm_evening_loop.wav", 0, 33, -21, 2, 3, True)                      # evening at home
put(Y + "amb_wind_soft.wav", 41.5, 50.5, -22, 1.5, 1.5, True); put(Y + "amb_crickets_night.wav", 41.5, 50.5, -16, 1.5, 1.5, True)   # rooftop night
put(S + "sfx_clock_tick_loop.wav", 33, 42, -20, 1, 1, True)                      # tiny room
put(Y + "amb_birds_dawn.wav", 49.5, 61.0, -18, 1.5, 1.5, True)                   # the morning she hands him the money
put(A + "amb_calm_evening_loop.wav", 61, 87, -26, 2, 2, True)                    # a quiet Friday noon
put(A + "amb_empty_shop_loop.wav", 87, 101.8, -24, 2, 2, True)                   # behind the closed door
put(S + "sfx_clock_tick_loop.wav", 101.5, 128.7, -16, 1, 1.5, True); put(S + "sfx_clock_tick_loop.wav", 129, 160.6, -14, 1, 2, True)
put(Y + "amb_crickets_night.wav", 129, 160.5, -26, 2, 2, True)
put(A + "amb_calm_evening_loop.wav", 160.5, 197.8, -20, 2, 2, True); put(Y + "amb_crickets_night.wav", 160.5, 185, -24, 2, 3, True); put(Y + "amb_birds_dawn.wav", 183, 198, -26, 4, 2, True)
put(A + "amb_calm_evening_loop.wav", 237.5, 258, -22, 2, 1.5, True); put(Y + "amb_birds_dawn.wav", 237.5, 258, -24, 2, 2, True)
put(A + "amb_calm_evening_loop.wav", 257.5, 308.3, -22, 2, 4, True); put(Y + "amb_wind_soft.wav", 257.5, 308, -26, 3, 3, True)
# ---- story SFX at the exact picture cues ----
def sfx(f, at, g=-8, dur=None, fo=0.15, folder=S): put(folder + f + ".wav", at, (at + dur) if dur else None, g, 0, fo)
for at in (2.6, 4.9, 7.4): sfx("sfx_cup_set_down", at, -17, 1.2)                  # dishes at the table
sfx("sfx_sigh", 17.4, -14); sfx("sfx_cloth_wipe", 23.4, -14, 1.5)                  # mother hides her wrist in the cloth
put(Y + "sfx_chime_ok.wav", 13.0, None, -17, 0, 0.1); put(Y + "sfx_chime_ok.wav", 14.4, None, -22, 0, 0.1)   # the memory of the bangles
put(Y + "sfx_typing.wav", 33, 42, -20, 0.3, 0.3, True); sfx("sfx_sigh", 38.0, -15)
sfx("sfx_sigh", 44.0, -14); sfx("sfx_footsteps_puddle", 50.2, -22, 1.5)
sfx("sfx_cloth_wipe", 52.0, -16); put(Y + "sfx_chime_ok.wav", 59.9, None, -14, 0, 0.1)
sfx("sfx_paper_rustle", 66.5, -15, 3.0); sfx("sfx_paper_rustle", 71.7, -9); sfx("sfx_paper_rustle", 74.2, -9)
sfx("sfx_sting", 76.0, -13, folder=Y); sfx("sfx_heartbeat", 79.0, -20, 8.0, 1.2, folder=Y)
sfx("sfx_foot_soft", 83.0, -17, 3.0, 0.5, folder=Y); sfx("sfx_door_shut", 88.2, -6, folder=Y)
sfx("sfx_sigh", 91.0, -13); sfx("sfx_plip", 91.6, -16, folder=Y); sfx("sfx_plip", 92.6, -17, folder=Y); sfx("sfx_cloth_wipe", 94.0, -16, 1.5)
put(Y + "sfx_chime_ok.wav", 98.8, None, -10, 0, 0.1); put(Y + "sfx_chime_ok.wav", 99.5, None, -14, 0, 0.1); sfx("sfx_whoosh_soft", 100.0, -18)
put(Y + "sfx_typing.wav", 105, 121, -18, 0.3, 0.5, True)
for at in (ph("u24", 0.03), ph("u24", 0.08), ph("u24", 0.14), ph("u24", 0.19)): sfx("sfx_phone_notify", at, -14)
sfx("sfx_paper_rustle", ph("u24", 0.24), -13, 2.5); sfx("sfx_tea_pour", ph("u24", 0.3), -30, 0.1)
sfx("sfx_heartbeat", 124.2, -18, 4.4, 0.8, folder=Y); sfx("sfx_sting", 124.4, -14, folder=Y)
sfx("sfx_buzz", ph("u27", 0.2), -14, folder=Y); sfx("sfx_foot_soft", ph("u27", 0.52), -16, 3.0, 0.4, folder=Y)
sfx("sfx_buzz", ph("u28", 0.14), -13, folder=Y); sfx("sfx_phone_notify", ph("u28", 0.56), -13)
sfx("sfx_clank", ph("u29", 0.62), -9, folder=Y); sfx("sfx_clank", ph("u29", 0.72), -8, folder=Y); sfx("sfx_sigh", 155.0, -12); sfx("sfx_heartbeat", 153.5, -20, 7, 1.0, folder=Y)
sfx("sfx_foot_soft", 160.8, -19, 2.8, 0.4, folder=Y); sfx("sfx_whoosh_soft", 171.3, -17)
for i, at in enumerate((ph("u34", 0.52), ph("u34", 0.56), ph("u34", 0.6), ph("u34", 0.64), ph("u34", 0.68))): sfx("sfx_clank", at, -12 + i, folder=Y)
sfx("sfx_tick", ph("u34", 0.14), -12, folder=Y)
put(Y + "sfx_chime_ok.wav", 185.0, None, -11, 0, 0.1); put(Y + "sfx_whoosh2.wav", 187.0, None, -15, 0, 0.1)
put(Y + "sfx_marker_scribble.wav", 193.4, 197.0, -22, 0.2, 0.4, True)
put(Y + "sfx_whoosh2.wav", 197.7, None, -14, 0, 0.1)
for i in range(5): put(Y + "sfx_pop.wav", ph("u38", 0.05 + i * 0.09), None, -15, 0, 0.05)
for i in range(5): put(Y + "sfx_chime_ok.wav", ph("u38", 0.55 + i * 0.06), None, -17, 0, 0.05)
sfx("sfx_whoosh_soft", ph("u38", 0.78), -14)
for i in range(4): put(Y + "sfx_pop.wav", ph("u39", 0.12 + i * 0.12), None, -15, 0, 0.05)
for i in range(7): put(Y + "sfx_tick.wav", ph("u41", 0.45 + i * 0.4), None, -14, 0, 0.05)
put(Y + "sfx_chime_ok.wav", ph("u41", 0.88), None, -9, 0, 0.1); put(Y + "sfx_chime_ok.wav", ph("u41", 0.9) + 0.4, None, -13, 0, 0.1)
sfx("sfx_whoosh2", ph("u42", 0.2), -16, folder=Y)
sfx("sfx_whoosh_soft", 237.6, -14); sfx("sfx_foot_soft", 240.5, -17, 6.0, 0.8, folder=Y)
sfx("sfx_cloth_wipe", 246.0, -13, 3.0, 0.6); sfx("sfx_lantern_light", 246.5, -22)
put(Y + "sfx_tick.wav", 250.8, None, -10, 0, 0.05)
put(Y + "sfx_chime_ok.wav", 252.1, None, -9, 0, 0.1); put(Y + "sfx_chime_ok.wav", 252.6, None, -11, 0, 0.1); put(Y + "sfx_chime_ok.wav", 253.1, None, -13, 0, 0.1)
sfx("sfx_sigh", 258.0, -17)
tp = ph("u50", 0.15); sfx("sfx_plip", tp + 1.2, -12, folder=Y); put(Y + "sfx_chime_ok.wav", tp + 1.6, None, -10, 0, 0.1)
put(Y + "sfx_pop.wav", ph("u53", 0.5), None, -14, 0, 0.05)
# ---- voice (untouched, full level) and ducked music ----
vo = load("vo/full.mp3"); sp = np.zeros(N, np.float32)
for u in TM.values():
    for a, b in u["runs"]: sp[int(a * SR): int(b * SR)] = 1
k = int(0.25 * SR); env = np.convolve(sp, np.ones(k, np.float32) / k, "same")
mus *= (1 - 0.42 * env)[:, None]
bus += mus; bus[: len(vo)] += vo
bus = bus[: int(TOTAL * SR)]
bus = np.tanh(bus * 0.9) / np.tanh(0.9)
os.makedirs("out", exist_ok=True)
with wave.open("out/_mix_raw.wav", "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(bus, -1, 1) * 32767).astype("<i2").tobytes())
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", "out/_mix_raw.wav", "-af", "loudnorm=I=-16:TP=-1.5:LRA=9", "-ar", "48000", "out/mix.wav"], check=True)
os.remove("out/_mix_raw.wav"); print("mix ok")
