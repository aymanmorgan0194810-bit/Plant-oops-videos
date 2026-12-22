exec(open('kit/sfx3d.py').read());BPM=125;KEY=5
on=lambda t:not(sc[5]-.05<=t<sc[5]+.12 or sc[6]-.12<=t<sc[6]+.3)
put(fx,.02,boom(),.14)
for j in range(4):put(fx,.05+j*.09,ding(1900+j*260),.06)
put(fx,sc[1],motor(D(1)),.22);put(fx,sc[2],motor(D(2)),.12)
for j in range(12):put(fx,sc[2]+.05+j*.16,ding(1500+int(1400*rnd_(j))),.05);put(fx,sc[2]+.1+j*.16,pop(700+50*j),.05)
put(fx,sc[3],boom(),.4);put(fx,sc[3]+.1,noise_sweep(D(3),120,500,.8),.35);put(fx,sc[4],noise_sweep(.7,500,2400,.4),.4);put(fx,sc[4]+.7,ding(),.22)
for j in range(17):put(fx,sc[5]+.2+j*.085,pop(620+int(500*rnd_(j+9))),.17);put(fx,sc[5]+.2+j*.085,ding(1700+int(1300*rnd_(j+3))),.04)
ending(6)
