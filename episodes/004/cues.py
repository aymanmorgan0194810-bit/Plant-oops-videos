# sc[i] = start time of scene i. on(t) = is music playing. calm_scene = scene with bells only.
L=lambda i:sc[i+1]-sc[i]
ng=sc[3]+L(3)*.55;metal=sc[6]+(.25+.6*.95)
on=lambda t:not(sc[3]+.2<=t<ng+.2 or sc[5]+L(5)*.82<=t<sc[6])
calm_scene=5
def blip(f,d=.09):t=tt(d);return np.sign(np.sin(2*np.pi*f*t))*np.exp(-t*16)*.5
put(fx,0,noise_sweep(1.6,2400,900,.05),.16)
for k,f in((.15,700),(.7,460),(1.3,380)):put(fx,k,pop(f),.2)
put(fx,sc[1],noise_sweep(.6,600,4200,.9),.26);put(fx,sc[1]+.5,boom(),.26);put(fx,sc[1]+.5,noise_sweep(L(1)-.5,3500,900,.3),.2)
put(fx,sc[2]+.2,pop(900),.2);put(fx,sc[2]+.45,noise_sweep(.9,1800,250,.2),.22);put(fx,sc[2]+.5,boom(),.14)
put(fx,sc[3]+.3,blip(300,.12),.25);put(fx,sc[3]+.7,blip(240,.12),.25);put(fx,sc[3]+L(3)*.4,spring(),.16)
put(fx,sc[4]+.2,noise_sweep(L(4)*.8,200,2400,.4),.18)
for j in range(4):put(fx,sc[4]+.5+j*.45,pop(320-j*40),.22)
for j in range(5):put(fx,sc[5]+.3+j*.5,blip(880,.07),.14)
put(fx,sc[5]+L(5)*.84,blip(220,.3),.2)
put(fx,sc[6]+.1,noise_sweep(1.2,300,1500,.6),.18)
for j in range(4):put(fx,metal+j*.12,pop(1400+j*300),.18)
put(fx,sc[7]+.05,pop(600),.25);put(fx,sc[7]+.35,pop(420),.25);put(fx,sc[8]-.55,noise_sweep(.5,400,2200,.8),.22)
