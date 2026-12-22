# sounds shared by the 3D episodes (used by cues.py through exec)
D=lambda i:sc[i+1]-sc[i]
def env(n,a=8,b=6):e=np.linspace(0,1,n);return np.minimum(1,e*a)*np.minimum(1,(1-e)*b)
def sizzle(d):n=int(d*S);y=rng.normal(size=n);y=y-filt(y,3500);return y*env(n)*.5
def wind(d,f0=300,f1=900):n=int(d*S);t=tt(d)[:n];y=noise_sweep(d,f0,f1,.5);return y*(1+.35*np.sin(2*np.pi*3.1*t))
def ding(f=1568):t=tt(1.0);return(np.sin(2*np.pi*f*t)+.5*np.sin(4*np.pi*f*t))*np.exp(-t*5)
def crunch(m=16):
    n=int(.35*S);y=np.zeros(n)
    for j in range(m):
        a=int(rng.uniform(0,.24)*S);q=int(.05*S);b=filt(rng.normal(size=q),700,4200)*np.exp(-np.arange(q)/S*70);y[a:a+q]+=b[:max(0,min(q,n-a))]
    return y*1.6
def clang():t=tt(.9);return sum(a*np.sin(2*np.pi*f*t)*np.exp(-t*q)for f,a,q in((820,1,6),(1370,.7,8),(2210,.5,10),(3160,.35,13)))*np.minimum(1,t*900)*.6
def slide(f0,f1,d):t=tt(d);f=f0*(f1/f0)**(t/d);return np.sin(2*np.pi*np.cumsum(f)/S)*env(len(t),12,8)
def splat():t=tt(.35);return filt(rng.normal(size=len(t)),250,1500)*np.exp(-t*16)*2.2+np.sin(2*np.pi*(160*t-180*t*t))*np.exp(-t*14)
def motor(d):t=tt(d);return filt(np.sign(np.sin(2*np.pi*92*t+2*np.sin(2*np.pi*7*t))),700)*env(len(t),10,8)*.5
def ending(i,hit=.12):put(fx,sc[i]-hit,boom(),.25);put(fx,sc[i]+.08,noise_sweep(.25,600,2200,.7),.18);put(fx,sc[i]+.5*D(i),spring(),.25)
def rnd_(n):q=np.sin(n*127.1+3.3)*43758.5453;return float(q-np.floor(q))
