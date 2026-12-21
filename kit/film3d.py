# film.py NNN still  -> out/sheet.jpg (2 frames a scene)   |   film.py NNN video -> NNN's finished mp4
import sys,json,base64,subprocess,os
from multiprocessing import Process
from playwright.sync_api import sync_playwright
N,mode=sys.argv[1],sys.argv[2];ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));O=f"{ROOT}/episodes/{N}/out";T=json.load(open(O+"/tl.json"))
def pg(p):
    g=p.chromium.launch(executable_path="/usr/bin/google-chrome" if os.path.exists("/usr/bin/google-chrome") else None,args=["--allow-file-access-from-files","--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"]).new_page()
    g.on("pageerror",lambda e:print("PAGE ERROR",e));g.goto(f"file://{ROOT}/kit/page3d.html?ep={N}");g.evaluate("document.fonts.load('100px L')");g.wait_for_function('window.ready',timeout=60000);return g
def part(a,b,o):
    with sync_playwright() as p:
        g=pg(p);f=subprocess.Popen(["ffmpeg"]+f"-v error -y -f image2pipe -c:v mjpeg -framerate 30 -i - -vf scale=out_color_matrix=bt709:out_range=tv,format=yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:v libx264 -preset veryfast -crf 17 -threads 1".split()+[o],stdin=subprocess.PIPE)
        for n in range(a,b):f.stdin.write(base64.b64decode(g.evaluate(f"shot({n/30})")))
        f.stdin.close();assert f.wait()==0
if mode=="still":
    with sync_playwright() as p:
        g=pg(p);n=0
        for i in range(len(T["sc"])-1):
            a,b=T["sc"][i],T["sc"][i+1]
            for k in(.3,.85):open(f"{O}/s{n:02}.jpg","wb").write(base64.b64decode(g.evaluate(f"shot({a+(b-a)*k})")));n+=1
    subprocess.run(f"ffmpeg -v error -y -i {O}/s%02d.jpg -vf scale=324:-1,tile=6x{-(-n//6)} -frames:v 1 {O}/sheet.jpg",shell=True,check=True)
else:
    F=int(T["end"]*30);ps=[Process(target=part,args=x) for x in((0,F//2,O+"/a.mp4"),(F//2,F,O+"/b.mp4"))];[p.start() for p in ps];[p.join() for p in ps];assert all(p.exitcode==0 for p in ps)
    open(O+"/l.txt","w").write("file a.mp4\nfile b.mp4\n")
    subprocess.run(f"ffmpeg -v error -y -f concat -i {O}/l.txt -i {O}/mix.wav -map 0:v -map 1:a -c:v copy -af loudnorm=I=-14:TP=-1.5:LRA=11 -ar 48000 -c:a aac -b:a 192k -movflags +faststart -shortest {O}/final.mp4",shell=True,check=True);print(O+"/final.mp4",T["end"])
