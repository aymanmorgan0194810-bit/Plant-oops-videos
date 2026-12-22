exec(open('kit/sfx3d.py').read());BPM=122;KEY=-2
on=lambda t:not(sc[6]-.12<=t<sc[6]+.3 or sc[5]-.06<=t<sc[5]+.2)
put(fx,0,sizzle(D(0)),.3);put(fx,.02,boom(),.16);put(fx,.25,ding(2093),.1)
put(fx,sc[1],motor(D(1)),.16);put(fx,sc[1]+.2,sizzle(D(1)-.2),.22);put(fx,sc[2],motor(D(2)),.12);put(fx,sc[2],wind(D(2),500,1300),.16)
for j in range(6):put(fx,sc[2]+.3+j*.16,pop(1500+120*j),.07)
put(fx,sc[3],noise_sweep(D(3),2200,300,.2),.16);put(fx,sc[4]+.3,ding(),.2)
put(fx,sc[5],sizzle(D(5)),.4);put(fx,sc[5]+.15,crunch(),.3)
for j in range(6):put(fx,sc[5]+.5+j*.11,ding(1800+j*170),.05)
ending(6)
