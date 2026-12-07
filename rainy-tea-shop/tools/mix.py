"""Build the final audio mix: voiceover + ambience beds + sfx, from audio-library/ and timing.json."""
import json, subprocess, os, sys
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
T={r["id"]:r for r in json.load(open("timing.json"))}
TOTAL=292.28
A="audio-library/ambience/"; S="audio-library/sfx/"
cues=[]  # (file, start, end(None=natural), gain_db, fade_in, fade_out, loop)
def amb(f,a,b,g,fi=3,fo=3): cues.append((A+f+".wav",a,b,g,fi,fo,True))
def sfx(f,a,g=-4,fi=0.0,fo=0.15,dur=None): cues.append((S+f+".wav",a,(a+dur) if dur else None,g,fi,fo,False))

# --- ambience beds -----------------------------------------------------------
amb("amb_rain_street_loop",0,18,-1,fi=1.5,fo=4)
amb("amb_rain_street_loop",14,48,-5,fi=4,fo=4)
amb("amb_crowded_teastall_loop",15,47,-4,fi=4,fo=3)
amb("amb_crowded_teastall_loop",44,71,-17,fi=3,fo=4)
amb("amb_empty_shop_loop",31,93,-3,fi=5,fo=5)
amb("amb_rain_street_loop",44,88,-13,fi=3,fo=3)
amb("amb_calm_evening_loop",91,214,-5,fi=5,fo=4)
cues.append((S+"sfx_clock_tick_loop.wav",99,211,-14,2,3,True))
amb("amb_calm_evening_loop",211,TOTAL,-5,fi=4,fo=5)
amb("amb_crowded_teastall_loop",224,250,-16,fi=9,fo=4)
amb("amb_crowded_teastall_loop",246,TOTAL,-11,fi=6,fo=4)

# --- sfx ---------------------------------------------------------------------
sfx("sfx_footsteps_puddle",1.2,-5,dur=7.5,fo=1.5)
sfx("sfx_thunder_distant",7.0,-8,fo=1.5)
sfx("sfx_cloth_wipe",T["S02d"]["start"]+0.3,-5,fo=0.8)
sfx("sfx_sigh",T["S02e"]["start"]+2.2,-5)
sfx("sfx_door_bell",46.0,-3)
sfx("sfx_tea_pour",47.9,-4,dur=3.6,fo=0.5)
sfx("sfx_cup_set_down",51.4,-5)
sfx("sfx_tea_sip",52.6,-7)
sfx("sfx_rain_fade_stop",86.8,-2,fo=1.5)
sfx("sfx_footsteps_puddle",90.0,-10,dur=6,fo=1.5)
sfx("sfx_whoosh_soft",T["W1"]["start"]-0.3,-9)
for k in ["W1","W2","W3","W4","W5","W6","W7"]:
    sfx("sfx_wall_rise",T[k]["start"]+0.8,-6)
    sfx("sfx_wall_crack",T[k]["end"]-2.6,-5)
sfx("sfx_paper_rustle",T["W3"]["start"]+3.5,-6)
sfx("sfx_phone_notify",T["W6"]["start"]+7.5,-6)
sfx("sfx_door_bell",T["W6"]["start"]+0.6,-9)
sfx("sfx_lantern_light",214.9,-3)
sfx("sfx_cup_set_down",222.6,-7)
sfx("sfx_whoosh_soft",T["S08a"]["start"]-0.3,-10)
sfx("sfx_lantern_light",T["S08b"]["start"]+3.0,-6)

# --- ffmpeg graph --------------------------------------------------------------
cmd=["ffmpeg","-v","error","-y","-i","vo/full.mp3"]
fg=["[0:a]aresample=48000,aformat=channel_layouts=stereo,volume=0dB[vo]"]
labels=["[vo]"]
for i,(f,a,b,g,fi,fo,loop) in enumerate(cues,start=1):
    if loop: cmd+=["-stream_loop","-1"]
    cmd+=["-i",f]
    dur=(b-a) if b else None
    chain=f"[{i}:a]aresample=48000,aformat=channel_layouts=stereo"
    if dur: chain+=f",atrim=0:{dur:.3f}"
    chain+=",asetpts=PTS-STARTPTS"
    d=dur if dur else 3.0
    if fi>0: chain+=f",afade=t=in:st=0:d={fi}"
    if fo>0 and dur: chain+=f",afade=t=out:st={max(dur-fo,0):.3f}:d={fo}"
    chain+=f",volume={g}dB,adelay={int(a*1000)}|{int(a*1000)}[c{i}]"
    fg.append(chain); labels.append(f"[c{i}]")
fg.append("".join(labels)+f"amix=inputs={len(labels)}:normalize=0:duration=longest,atrim=0:{TOTAL},alimiter=limit=0.89,loudnorm=I=-16:TP=-1.5:LRA=9[out]")
cmd+=["-filter_complex",";".join(fg),"-map","[out]","-c:a","libmp3lame","-b:a","256k","film/assets/audio/mix.mp3"]
subprocess.run(cmd,check=True)
print("ok", len(cues),"cues")
