import sys;EP=sys.argv[1]
import numpy as np,soundfile as sf,json
from scipy.signal import resample_poly,butter,sosfilt
S=48000;T=json.load(open(EP+"/out/tl.json"));N=int(T["end"]*S);sc=T["sc"];rng=np.random.default_rng(4)
v=np.zeros(N);m=np.zeros(N);fx=np.zeros(N)
def put(b,t,x,g=1):
    i=int(t*S)
    if i<0 or i>=N:return
    n=min(len(x),N-i);b[i:i+n]+=x[:n]*g
def tt(d):return np.arange(int(d*S))/S
def filt(x,a,b=None):
    return sosfilt(butter(2,[a,b] if b else a,"band" if b else "low",fs=S,output="sos"),x)
for i,s in enumerate(T["st"]):
    x,_=sf.read(f"{EP}/out/l{i}.wav");x=resample_poly(x,2,1);x/=np.sqrt(np.mean(x[abs(x)>.02]**2));put(v,s,x,.16)
hz=lambda n:440*2**((n-69)/12)
def pluck(n,d=.32):t=tt(d);f=hz(n);return(np.sin(2*np.pi*f*t)+.4*np.sin(4*np.pi*f*t)*np.exp(-t*18)+.15*np.sin(6*np.pi*f*t)*np.exp(-t*30))*np.exp(-t*11)*np.minimum(1,t*400)
def bass(n,d=.24):t=tt(d);f=hz(n);return np.tanh(1.6*np.sin(2*np.pi*f*t)+.5*np.sin(4*np.pi*f*t))*np.exp(-t*6)*np.minimum(1,t*300)*np.minimum(1,(d-t)*60)
kick=lambda:(lambda t:np.sin(2*np.pi*(48*t+9*(1-np.exp(-t*28))))*np.exp(-t*13))(tt(.3))
hat=lambda:(lambda x:(x-filt(x,6500)))(rng.normal(size=int(.05*S)))*np.exp(-tt(.05)*80)
clap=lambda:filt(rng.normal(size=int(.16*S)),900,3500)*np.exp(-tt(.16)*28)*2
def noise_sweep(d,f0,f1,a=.5):
    n=int(d*S);x=rng.normal(size=n);o=np.zeros(n);K=24
    for j in range(K):
        u=j/(K-1);f=f0*(f1/f0)**u;w=np.clip(1-abs(np.linspace(0,1,n)-u)*(K-1),0,1);o+=filt(x,f*.7,f*1.35)*w
    e=np.linspace(0,1,n);return o/np.abs(o).max()*np.minimum(1,e/a)*np.minimum(1,(1-e)/(1-a))
def boom():t=tt(1.1);return np.tanh(2*np.sin(2*np.pi*(34*t+10*(1-np.exp(-t*12))))*np.exp(-t*4.5))+filt(rng.normal(size=len(t)),500)*np.exp(-t*9)*.8
def skid():t=tt(.28);f=900-1500*t;return filt(np.sign(np.sin(2*np.pi*np.cumsum(f*(1+.06*np.sin(2*np.pi*70*t)))/S)),2600)*np.exp(-t*7)*np.minimum(1,t*80)
def pop(f=500):t=tt(.12);return np.sin(2*np.pi*(f*t+900*t*t))*np.exp(-t*32)
def spring():t=tt(.55);return np.sin(2*np.pi*(260*t+16*np.sin(2*np.pi*13*t)*np.exp(-t*3)/6))*np.exp(-t*6)

calm_scene=None
exec(open(EP+'/cues.py').read())
B=60/globals().get('BPM',124);KEY=globals().get('KEY',0);CH=[(45,(69,72,76)),(41,(69,72,77)),(48,(67,72,76)),(43,(67,71,74))]
k=0;t=0
while t<T["end"]:
    if on(t):
        calm=calm_scene is not None and sc[calm_scene]<=t<sc[calm_scene+1];r,c=CH[(k//16+globals().get('ROT',0))%4];r,c=r+KEY,tuple(q+KEY for q in c);s=k%16
        if not calm:
            if s%4==0:put(m,t,kick(),.5)
            if s%8==4:put(m,t,clap(),.16)
            if s%2==0:put(m,t,hat(),.10)
            if s in(0,3,6,8,11,14):put(m,t,bass(r-(0 if r<47 else 12)+(12 if s==14 else 0)),.3)
        if s in((2,5,7,10,13,15) if not calm else (0,4,6,10,12)):put(m,t,pluck(c[(k*2+k//3)%3]+(12 if calm or s%5==0 else 0)),.2 if not calm else .16)
    t+=B/4;k+=1
if not globals().get('NOTAIL'):
  for j,n in enumerate((76,79,84)):put(m,sc[-2]+1.0+j*.11,pluck(n,.7),.22)
e=filt(abs(v),6);duck=1-.5*np.clip(e/.09,0,1)
x=v+m*.42*duck+fx*.8*(1-.25*np.clip(e/.09,0,1));L=x+.0*x
d=int(.011*S);w=m*.42*duck;R=x-w*.35+np.r_[np.zeros(d),w[:-d]]*.35
y=np.stack([L,R],1);y=np.tanh(y*1.25/ max(1,np.abs(y).max()*.8));f=int(.12*S);y[-f:]*=np.linspace(1,0,f)[:,None]
sf.write(EP+"/out/mix.wav",y*.9,S);print(T["end"],np.abs(y).max(),"v/m rms",np.sqrt(np.mean(v**2)),np.sqrt(np.mean(w**2)))
