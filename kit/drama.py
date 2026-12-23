# score and sound effects for Planet Island: reads "mood" and "sfx" of every line in script.json
exec(open('kit/sfx3d.py').read())
NOTAIL=1;on=lambda t:False
_L=json.load(open(EP+'/script.json'))['lines'];st_=T['st']
CHD=dict(tense=[(45,(57,60,64)),(41,(57,60,65))],dark=[(38,(53,57,62)),(39,(51,55,63))],sad=[(45,(60,64,69)),(43,(59,62,67))],funny=[(48,(60,64,67)),(43,(59,62,67))],happy=[(48,(64,67,72)),(41,(65,69,72))])
def pad(ns,d):
    t=tt(d);y=sum(np.sin(2*np.pi*hz(n)*t*(1+dt))+.35*np.sin(4*np.pi*hz(n)*t*(1-dt)) for n in ns for dt in(-.003,.003));return y/len(ns)*.22*env(len(t),4,4)
def pizz(n):t=tt(.22);f=hz(n);return(np.sin(2*np.pi*f*t)+.5*np.sin(4*np.pi*f*t))*np.exp(-t*20)*np.minimum(1,t*500)
def gasp():n=int(.38*S);x=rng.normal(size=n);e=np.linspace(0,1,n)**1.6*np.minimum(1,(1-np.linspace(0,1,n))*9);return(filt(x,700,1500)+.7*filt(x,2200,3600))*e*1.4
def thunder():t=tt(1.9);n=rng.normal(size=len(t));return np.tanh(2.2*filt(n,170)*np.exp(-t*1.7)*(1+.5*np.sin(2*np.pi*5*t))*3)*.7+filt(n,1200,6000)*np.exp(-t*22)*.8
def dun():t=tt(1.5);return sum(np.tanh(1.5*np.sin(2*np.pi*hz(n)*t)+.6*np.sin(4*np.pi*hz(n)*t)) for n in(33,40,45,48))*np.exp(-t*2.6)*np.minimum(1,t*200)*.35
def heart():t=tt(.25);return np.sin(2*np.pi*(52*t+3*(1-np.exp(-t*30))))*np.exp(-t*16)
def glass():
    y=np.zeros(int(.9*S))
    for j in range(9):f=rng.uniform(2200,5200);b=tt(.4);b=np.sin(2*np.pi*f*b)*np.exp(-b*18);a=int(rng.uniform(0,.45)*S);y[a:a+len(b)]+=b*rng.uniform(.3,1)
    return y
def ring():t=tt(.9);return(np.sin(2*np.pi*880*t)+np.sin(2*np.pi*1108*t))*(np.sin(2*np.pi*18*t)>0)*env(len(t),20,8)*.4
def splash():n=int(.6*S);x=rng.normal(size=n);return filt(x,500,3500)*np.exp(-np.linspace(0,1,n)*5)*1.3
FX=dict(crunch=lambda a:(put(fx,a-.1,crunch(10),.7),put(fx,a-.1,pop(900),.2)),boom=lambda a:(put(fx,a-.05,dun(),.5),put(fx,a-.05,boom(),.35)),gasp=lambda a:put(fx,a-.36,gasp(),.55),ding=lambda a:put(fx,a-.05,ding(),.18),pop=lambda a:put(fx,a-.06,pop(480),.3),thunder=lambda a:(put(fx,a-.1,thunder(),.5),put(fx,a-.05,dun(),.4)),crack=lambda a:(put(fx,a+.55,glass(),.3),put(fx,a+.55,crunch(),.3)),ring=lambda a:put(fx,a-.45,ring(),.3),heart=lambda a:[put(fx,a-.3+j*.42,heart(),.55*(1 if j%2==0 else .7)) for j in range(6)],splash=lambda a:(put(fx,a-.1,splash(),.4),put(fx,a+.6,splash(),.25)),glass=lambda a:(put(fx,a,glass(),.25),put(fx,a+.7,glass(),.2)),sizzle=lambda a:put(fx,a,sizzle(1.4),.25),whoosh=lambda a:put(fx,a,noise_sweep(1.3,300,2400,.5),.4),hits=lambda a:[(put(fx,a+.7+j*.13,boom(),.22),put(fx,a+.7+j*.13,pop(300),.12)) for j in range(9)],rise=lambda a:put(fx,a-.1,noise_sweep(1.2,400,3000,.8),.22))
for i,l in enumerate(_L):
    a,b=sc[i],sc[i+1];md=l['mood'];ch=CHD[md];d=b-a
    if l['sfx']:FX[l['sfx']](st_[i])
    put(m,a,pad(ch[i%2][1],d+.15),1.0 if md!='funny' else .35)
    q=60/104/2;n=int(d/q)
    for j in range(n):
        r,c=ch[i%2]
        if md in('tense','dark') and j%2==0:put(m,a+j*q,kick(),.32 if j%4==0 else .18)
        if md=='tense':put(m,a+j*q,pizz(c[j%3]+(12 if j%4==3 else 0)),.24)
        if md=='funny':put(m,a+j*q,pizz(c[(j*2)%3]+(12 if j%2 else 0)),.42);(j%4==2)and put(m,a+j*q,hat(),.1)
        if md=='sad' and j%2==0:put(m,a+j*q,pluck(c[(j//2)%3]+12,.8),.22)
        if md=='happy':put(m,a+j*q,pluck(c[j%3]+12,.4),.25);j%2==0 and put(m,a+j*q,kick(),.3);j%4==2 and put(m,a+j*q,clap(),.12)
        if j%4==0:put(m,a+j*q,bass(r-12 if r>40 else r,.5),.28)
put(fx,sc[-1]-1.15,dun(),.55);put(fx,sc[-1]-1.15,boom(),.4)
