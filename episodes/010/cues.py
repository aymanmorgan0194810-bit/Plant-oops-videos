exec(open('kit/sfx3d.py').read());BPM=126;KEY=1
a=sc[4]+.6*D(4);on=lambda t:not(a-.05<=t<sc[5]+.3)
put(fx,.02,boom(),.16);put(fx,0,wind(D(0)),.2)
put(fx,sc[1],motor(.5),.2);put(fx,sc[1]+.35,slide(260,700,1.1),.12);put(fx,sc[1]+.35,noise_sweep(1.6,400,1800,.4),.2)
for j in range(9):put(fx,sc[2]+.3*D(2)+j*.13,pop(420+60*j),.13)
for j in range(8):put(fx,sc[3]+.1+j*.1,pop(900-50*j),.13)
put(fx,sc[3]+.55*D(3),ding(),.22)
put(fx,sc[4],wind(D(4),200,1100),.5);put(fx,a,boom(),.35);put(fx,a,noise_sweep(.9,300,2600,.3),.45);put(fx,a+.4,crunch(26),.3)
ending(5,.05)
