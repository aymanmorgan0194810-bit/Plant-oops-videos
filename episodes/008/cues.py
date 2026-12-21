D=lambda i:sc[i+1]-sc[i]
def sizzle(d):n=int(d*S);y=rng.normal(size=n);y=y-filt(y,3500);e=np.linspace(0,1,n);return y*np.minimum(1,e*8)*np.minimum(1,(1-e)*6)*.5
def crunch():
    n=int(.35*S);y=np.zeros(n)
    for j in range(16):
        a=int(rng.uniform(0,.24)*S);m_=int(.05*S);b=filt(rng.normal(size=m_),700,4200)*np.exp(-np.arange(m_)/S*70);y[a:a+m_]+=b[:max(0,min(m_,n-a))]
    return y*1.6
def ding():t=tt(1.0);return (np.sin(2*np.pi*1568*t)+.5*np.sin(2*np.pi*3136*t))*np.exp(-t*5)
cr=sc[2]+.62*D(2);bz=sc[5]+.5*D(5)
on=lambda t:not(cr-.03<=t<cr+.35 or sc[6]-.12<=t<sc[6]+.3)
put(fx,0,sizzle(D(0)),.3);put(fx,.02,boom(),.16)
put(fx,sc[1],noise_sweep(D(1),900,2400,.5),.3)
for j in range(6):put(fx,sc[1]+.3+j*.35,pop(900+60*j),.07)
put(fx,sc[2]+.2,boom(),.3);put(fx,cr,crunch(),.6);put(fx,cr,boom(),.3)
put(fx,sc[3]+.03,pop(500),.25);put(fx,sc[3]+.1,noise_sweep(D(3)*.65,300,2600,.9),.12)
put(fx,sc[4],sizzle(D(4)),.28);put(fx,sc[4]+.55*D(4),ding(),.2)
for j in range(7):put(fx,bz+j*(D(5)-.35-.5*D(5))/7,pop(700+j*70),.13)
put(fx,bz+.2,sizzle(D(5)*.45),.4);put(fx,sc[6]-.12,boom(),.25)
put(fx,sc[6]+.08,noise_sweep(.25,600,2200,.7),.18);put(fx,sc[6]+.5*D(6),spring(),.25)
