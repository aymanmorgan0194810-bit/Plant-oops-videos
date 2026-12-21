# sc[i] = start time of scene i. on(t) = is music playing. calm_scene = scene with bells only.
L=lambda i:sc[i+1]-sc[i]
def click():t=tt(.06);return filt(rng.normal(size=len(t)),1500,6000)*np.exp(-t*90)*1.5
def sizzle(d):n=int(d*S);x=rng.normal(size=n);x=x-filt(x,3500);e=np.linspace(0,1,n);return x*np.minimum(1,e*8)*(1-e)*.5
on=lambda t:not(sc[2]+.02<=t<sc[2]+1.0 or sc[5]-.05<=t<sc[5]+.7)
calm_scene=6
for j in range(int(L(0)/.45)):put(fx,.05+j*.45,noise_sweep(.4,500,1400,.5),.1)
put(fx,sc[1]+.02,noise_sweep(.5,300,2600,.6),.2);put(fx,sc[1]+.75,click(),.6);put(fx,sc[1]+L(1)*.62,noise_sweep(.4,1800,250,.3),.16)
put(fx,sc[2]+.1,spring(),.22);put(fx,sc[2]+1.05,pop(420),.28)
put(fx,sc[3]+.4,sizzle(L(3)*.4),.22);put(fx,sc[3]+L(3)*.52,pop(700),.32)
put(fx,sc[4]+.2,noise_sweep(.9,1600,200,.5),.2);put(fx,sc[4]+.95,pop(500),.22)
put(fx,sc[5]+.02,boom(),.22);put(fx,sc[5]+.75,click(),.7);put(fx,sc[5]+.8,pop(800),.22)
put(fx,sc[6]+.1,noise_sweep(.7,2600,500,.3),.12);put(fx,sc[6]+.75,pop(560),.25)
put(fx,sc[7]+.05,pop(600),.25);put(fx,sc[7]+.68,boom(),.18);put(fx,sc[7]+.7,spring(),.2);put(fx,sc[8]-.55,noise_sweep(.5,400,2200,.8),.22)
