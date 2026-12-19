# sc[i] = start time of scene i. on(t) = is music playing. calm_scene = scene with bells only.
L=lambda i:sc[i+1]-sc[i]
popt=sc[0]+.95
on=lambda t:not(popt<=t<popt+.45 or sc[1]+L(1)*.7<=t<sc[2] or sc[6]<=t<sc[6]+1.15)
calm_scene=1
def blip(f,d=.09):t=tt(d);return np.sign(np.sin(2*np.pi*f*t))*np.exp(-t*16)*.5
put(fx,0,noise_sweep(.9,300,900,.3),.14)
for k in range(6):put(fx,.1+k*.14,pop(500+k*60),.12)
put(fx,popt,pop(1200),.35);put(fx,popt+.02,boom(),.22);put(fx,popt,noise_sweep(.5,4000,800,.6),.2)
put(fx,sc[1]+.2,noise_sweep(L(1)*.6,1200,150,.2),.14);put(fx,sc[1]+L(1)*.78,blip(1500,.05),.3)
for j in range(3):put(fx,sc[2]+.1+j*.6,noise_sweep(.5,300,1400,.5-.12*j),.16)
put(fx,sc[2]+.9,pop(700),.22)
for j in range(4):put(fx,sc[3]+.2+j*.45,spring(),.1)
put(fx,sc[3]+1.3,pop(400),.22)
for j in range(4):put(fx,sc[4]+.15+j*.18,blip(1100+j*90,.05),.12)
put(fx,sc[4]+.35,pop(900),.2)
put(fx,sc[5]+.4,noise_sweep(L(5)-.4,200,1800,.3),.16)
for j in range(5):put(fx,sc[5]+.6+j*.5,blip(300+j*40,.1),.18)
put(fx,sc[6]+.1,blip(220,.25),.18)
for j in range(8):put(fx,sc[6]+1.15+j*.19,pop(500 if j%2 else 1000),.2)
put(fx,sc[7]+.05,pop(600),.25);put(fx,sc[7]+.35,pop(420),.25);put(fx,sc[8]-.55,noise_sweep(.5,400,2200,.8),.22)
