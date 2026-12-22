# voice.py episodes/NNN : speaks each line, checks it by transcribing, writes out/lN.wav and the timeline
import sys,os,json,numpy as np,soundfile as sf,sherpa_onnx as s
EP=sys.argv[1];M=os.path.expanduser("~/oops_models/");d=M+"kokoro-multi-lang-v1_0/";w=M+"sherpa-onnx-whisper-base.en/base.en-";os.makedirs(EP+"/out",exist_ok=True)
t=s.OfflineTts(s.OfflineTtsConfig(model=s.OfflineTtsModelConfig(kokoro=s.OfflineTtsKokoroModelConfig(model=d+"model.onnx",voices=d+"voices.bin",tokens=d+"tokens.txt",data_dir=d+"espeak-ng-data",lexicon=d+"lexicon-us-en.txt"),num_threads=2)))
r=s.OfflineRecognizer.from_whisper(encoder=w+"encoder.int8.onnx",decoder=w+"decoder.int8.onnx",tokens=w+"tokens.txt",num_threads=2)
L=json.load(open(EP+"/script.json"))["lines"];st=[.12];D=[];cap=[]
for i,l in enumerate(L):
    P=l.get("pitch",1);a=t.generate(l["say"],sid=l.get("sid",16),speed=l.get("speed",1.12)/P);y=np.array(a.samples)
    if P!=1:y=np.interp(np.arange(0,len(y)-1,P),np.arange(len(y)),y).astype(np.float32);k=np.where(abs(y)>.012)[0];y=y[max(0,k[0]-600):k[-1]+1400]
    sf.write(f"{EP}/out/l{i}.wav",y,a.sample_rate);D.append(len(y)/a.sample_rate)
    q=r.create_stream();q.accept_waveform(a.sample_rate,y);r.decode_stream(q);print(f"LINE {i} {D[-1]:.2f}s SAID: {l['say']}\n   HEARD: {q.result.text}")
    x=st[i];W=sum(c[1] for c in l["caps"]) or 1
    for c in l["caps"]:n=x+D[i]*c[1]/W;cap.append([round(x-.04,3),round(n-.04,3),c[0]]);x=n
    if l["caps"]:cap[-1][1]+=.08
    st.append(st[i]+D[i]+l.get("gap",.14))
end=st.pop();sc=[0]+[round(x-.08,3) for x in st[1:]]+[round(end,3)]
env=np.zeros(int(end*30)+2)
for i in range(len(L)):
    y,R=sf.read(f"{EP}/out/l{i}.wav");y=y/(np.sqrt(np.mean(y[abs(y)>.02]**2))+1e-9)
    for f in range(int(len(y)/R*30)+1):
        q=y[int(f*R/30):int((f+1)*R/30)];n=int(st[i]*30)+f
        if len(q) and n<len(env):env[n]=min(1,np.sqrt(np.mean(q**2))/1.5)
open(EP+"/out/tl.js","w").write(f"window.WHO_={json.dumps([l.get('who','') for l in L])};const ENV={json.dumps([round(float(e),2) for e in env])};const SC={json.dumps(sc)},CAP={json.dumps(cap)},END={end:.3f};")
json.dump(dict(st=st,sc=sc,end=end,D=D),open(EP+"/out/tl.json","w"));print("SCENES",sc)
