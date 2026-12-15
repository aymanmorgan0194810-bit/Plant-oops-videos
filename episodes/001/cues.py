# sc[i] = start time of scene i. on(t) = is music playing. calm_scene = scene with bells only.
stop0=sc[0]+(sc[1]-sc[0])*.6;stop2=sc[2]+(sc[3]-sc[2])*.42;go7=sc[7]+(sc[8]-sc[7])*.45
on=lambda t:not(stop0<=t<sc[1] or stop2<=t<sc[3] or sc[7]<=t<go7 or t>=sc[8])
calm_scene=6
for s in(stop0,stop2):put(fx,s-.1,skid(),.16);put(fx,s,boom(),.42);put(fx,s+.03,noise_sweep(.8,2500,300,.1),.22)
put(fx,sc[3],noise_sweep(1.4,300,1800,.4),.12);put(fx,sc[3]+(sc[4]-sc[3])*.6,boom(),.34)
put(fx,sc[4],noise_sweep(sc[5]-sc[4],350,900,.3),.09);put(fx,sc[4]+(sc[5]-sc[4])*.45,pop(),.2)
put(fx,sc[5],noise_sweep(sc[6]-sc[5]+.25,180,1300,.75),.34)
put(fx,sc[6]+.05,pop(700),.18);put(fx,sc[1]+.1,pop(),.18)
put(fx,go7,noise_sweep(sc[8]-go7,250,3200,.85),.26);put(fx,sc[7]+(sc[8]-sc[7])*.82,boom(),.4);put(fx,sc[8]+.02,spring(),.2)
