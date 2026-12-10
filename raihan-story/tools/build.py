import os
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),"..","film")
t=open(f"{R}/src/template.html",encoding="utf-8").read()
import glob
j="\n".join(open(f,encoding="utf-8").read() for f in sorted(glob.glob(f"{R}/src/[a-z]_*.js")))
j=j.replace("/*TIMING*/",open(f"{R}/../timing.json",encoding="utf-8").read())
open(f"{R}/index.html","w",encoding="utf-8").write(t.replace("/*WORLD_JS*/",j))
print("built index.html",len(j),"bytes of js")
