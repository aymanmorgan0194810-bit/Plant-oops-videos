exec(open('kit/sfx3d.py').read());BPM=130;KEY=0
o=sc[5]+.3*D(5);on=lambda t:not(o-.05<=t<sc[6]+.3)
put(fx,.02,splat(),.35);put(fx,0,wind(D(0),400,1000),.28)
put(fx,sc[1],wind(D(1),300,1600),.55);put(fx,sc[2],wind(D(2),500,2600),.6);put(fx,sc[2],slide(240,980,D(2)*.8),.07)
put(fx,sc[3]+.25,boom(),.55);put(fx,sc[3],wind(D(3),900,2200),.45);put(fx,sc[4],wind(D(4),400,700),.3)
for j in range(14):put(fx,sc[4]+.9+j*.1,pop(260+12*(j%3)),.07)
for j in range(6):put(fx,sc[5]+.05+j*.09,pop(340),.12)
put(fx,o,noise_sweep(.5,400,3000,.4),.5);put(fx,o+.05,slide(500,1200,.35),.12);put(fx,o+.48,splat(),.75);put(fx,o+.48,boom(),.25)
ending(6,.02)
