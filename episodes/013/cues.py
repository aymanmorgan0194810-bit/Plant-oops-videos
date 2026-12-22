exec(open('kit/sfx3d.py').read());BPM=120;KEY=-1
o=sc[4]+.62*D(4);on=lambda t:not(o-.05<=t<sc[5]+.3)
bubbles=lambda t0,n,g:[put(fx,t0+j*.13,pop(180+int(140*rnd_(j))),g) for j in range(n)]
put(fx,.02,boom(),.14);bubbles(.2,12,.16)
put(fx,sc[1],slide(220,520,D(1)*.5),.09);put(fx,sc[1]+D(1)*.5,slide(520,220,D(1)*.45),.09)
put(fx,sc[2],wind(D(2),500,1400),.3)
for j in range(6):put(fx,sc[2]+.4+j*.16,ding(1700+j*160),.06)
put(fx,sc[3]+.25,ding(),.2);put(fx,sc[4],noise_sweep(.9,250,900,.3),.3);bubbles(sc[4]+.4,9,.12)
put(fx,o,pop(300),.3);put(fx,o+.12,splat(),.35);put(fx,o+.3,slide(420,150,.7),.16);bubbles(o+.3,8,.16)
ending(5,.03)
