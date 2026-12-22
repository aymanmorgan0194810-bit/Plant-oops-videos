exec(open('kit/sfx3d.py').read());BPM=124;KEY=3
sp=sc[5];on=lambda t:not(sc[6]-.35<=t<sc[6]+.3 or sc[2]-.06<=t<sc[2]+.12)
put(fx,.02,boom(),.16);put(fx,0,slide(500,900,.9),.06)
put(fx,sc[1],noise_sweep(D(1),900,2600,.5),.35);put(fx,sc[1],slide(1100,380,D(1)),.07)
put(fx,sc[2],wind(D(2),200,900),.5);put(fx,sc[2],boom(),.35);put(fx,sc[3],wind(D(3),260,800),.42)
for j in range(10):put(fx,sc[3]+.7+j*.14,pop(500+45*j),.07)
put(fx,sc[4]+.3,ding(),.22);put(fx,sp+.1,noise_sweep(D(5)-.3,300,3200,.85),.35)
for j in range(12):put(fx,sp+.2+1.3*(1-(1-j/12)**.6),pop(420+75*j),.1)
ending(6)
