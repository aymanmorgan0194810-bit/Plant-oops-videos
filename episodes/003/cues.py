# sc[i] = start time of scene i. on(t) = is music playing. calm_scene = scene with bells only.
L=lambda i:sc[i+1]-sc[i]
b1=sc[1]+L(1)*.64;go=sc[3]+L(3)*.6;pp=sc[5]+L(5)*.4;w9=sc[10]-.5
on=lambda t:not(b1<=t<sc[2] or go<=t<sc[4] or pp-.5<=t<pp)
calm_scene=3
def blip(f,d=.09):t=tt(d);return np.sign(np.sin(2*np.pi*f*t))*np.exp(-t*16)*.5
put(fx,0,noise_sweep(2.4,1800,1100,.05),.13)
for k,f in((.2,700),(.8,420),(1.5,380),(2.15,520)):put(fx,k,pop(f),.2)
for k in(.5,L(1)*.36+.38):put(fx,sc[1]+k,blip(260,.14),.3)
put(fx,b1,noise_sweep(.7,5000,1500,.05),.24);put(fx,b1,boom(),.2)
put(fx,sc[2],noise_sweep(L(2),300,3000,.9),.2)
put(fx,sc[3]+.05,pop(900),.2);put(fx,go,noise_sweep(sc[4]-go,700,3200,.4),.28);put(fx,go,spring(),.14)
put(fx,sc[4],noise_sweep(L(4),2800,300,.1),.2)
put(fx,pp-.5,noise_sweep(.5,300,1800,.9),.14);put(fx,pp,boom(),.36);put(fx,pp+.02,pop(800),.3)
put(fx,sc[6]+.06,pop(760),.25);put(fx,sc[6]+L(6)*.45,pop(560),.25)
put(fx,sc[7],noise_sweep(L(7),2600,500,.3),.22)
for j in range(6):
    x=L(8)*(j+.6)/6.2;put(fx,sc[8]+x,blip(300+j*70,.08),.16)
put(fx,sc[9]+.02,spring(),.2);put(fx,w9-.3,noise_sweep(.8,400,1800,.8),.2)
put(fx,sc[2]+L(2)*.46,noise_sweep(L(2)*.5,900,4200,.8),.16)
