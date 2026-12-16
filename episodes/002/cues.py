# sc[i] = start time of scene i. on(t) = is music playing. calm_scene = scene with bells only.
hit=sc[7]+(sc[8]-sc[7])*.8;s4=sc[4]+(sc[5]-sc[4])*.6;e3=sc[3]+(sc[4]-sc[3])*.62
on=lambda t:not(sc[2]<=t<sc[2]+.35 or e3<=t<sc[4] or hit<=t)
calm_scene=5
put(fx,.0,noise_sweep(1.3,400,2200,.3),.2);put(fx,.02,pop(600),.2)
def blip(f,d=.09):t=tt(d);return np.sign(np.sin(2*np.pi*f*t))*np.exp(-t*16)*.5
for j in range(int((sc[2]-sc[1])/.28)):put(fx,sc[1]+.05+j*.28,blip(hz(76+[0,4,7,12][j%4])),.16)
put(fx,sc[2],noise_sweep(1.2,2400,500,.15),.2)
for k in(.3,.55,.74):put(fx,sc[2]+(sc[3]-sc[2])*k,pop(),.2)
for j in range(11):put(fx,sc[3]+.05+(sc[4]-sc[3])*.33*j/11,pop(380+j*45),.13)
put(fx,e3,noise_sweep(sc[4]-e3,2600,350,.6),.26);put(fx,sc[4],boom(),.34)
put(fx,s4+.14,blip(1900,.05),.25);put(fx,s4+.3,pop(900),.28)
put(fx,sc[5]+(sc[6]-sc[5])*.15,noise_sweep((sc[6]-sc[5])*.8,1500,250,.5),.16)
put(fx,sc[6],noise_sweep(sc[7]-sc[6],300,2400,.8),.16)
put(fx,sc[7]+(sc[8]-sc[7])*.5,spring(),.14)
put(fx,hit-.02,skid(),.2);put(fx,hit,boom(),.45);put(fx,sc[8]+.02,spring(),.2)
