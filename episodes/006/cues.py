# sc[i] = start time of scene i. on(t) = is music playing. calm_scene = scene with bells only.
L=lambda i:sc[i+1]-sc[i]
def blip(f,d=.09):t=tt(d);return np.sign(np.sin(2*np.pi*f*t))*np.exp(-t*16)*.5
def click():t=tt(.06);return filt(rng.normal(size=len(t)),1500,6000)*np.exp(-t*90)*1.5
off0=sc[1]-.3;out=sc[2]+.55
on=lambda t:not(off0<=t<sc[1]+.25 or out<=t<sc[3] or sc[5]-.05<=t<sc[5]+.35)
calm_scene=4
for j in range(int(off0/.12)):put(fx,j*.12,blip(900 if j%2 else 600,.04),.07)
put(fx,off0+.05,click(),.5);put(fx,off0+.1,noise_sweep(.4,2000,200,.2),.18)
put(fx,sc[1]+.1,noise_sweep(L(1)*.8,300,900,.4),.1)
for j in range(int(L(1)/.25)):put(fx,sc[1]+.2+j*.25,blip(1400,.03),.08)
put(fx,out,click(),.6);put(fx,out+.02,boom(),.2)
put(fx,sc[2]+1.15,blip(300,.2),.18)
put(fx,sc[3]+.7,skid(),.2);put(fx,sc[3]+.75,noise_sweep(L(3)-.8,400,1500,.3),.15)
for j in range(6):put(fx,sc[4]+.3+j*.35,blip(2400+j*120,.04),.1)
put(fx,sc[5]+.02,boom(),.25);put(fx,sc[5]+.05,noise_sweep(.6,300,3000,.2),.25)
put(fx,sc[5]+1.4,noise_sweep(.8,2000,200,.2),.16);put(fx,sc[5]+2.2,boom(),.15);put(fx,sc[5]+2.25,pop(300),.25)
put(fx,sc[5]+2.1,pop(900),.2)
put(fx,sc[6]+.05,pop(600),.25);put(fx,sc[6]+.35,pop(420),.25);put(fx,sc[7]-.55,noise_sweep(.5,400,2200,.8),.22)
