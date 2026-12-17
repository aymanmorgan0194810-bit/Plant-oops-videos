// One function per spoken line: (u = seconds since the scene began, d = scene length, t = global time)
const HILITE=/WHOLE EARTH|ENDS QUICKLY|18,000|ZERO|SLOWS|40 MINUTES|QUICKLY!|BACK IN|FOREVER/;
const NIGHT="#1E1650",PIT="#5B4BDB",BONE="#FFF3D6",DIRT=["#C98A4B","#A9683A","#D9A25E","#8C5A3C"],MANT=["#FF7A45","#E8472B","#FF9350","#D63A26"],CORE=["#FFD95C","#FFC933","#FFE58A","#FFB52E"],ICE=["#D9ECFF","#A9D0FF","#EAF5FF","#8FBDF5"];
const mod=(a,b)=>((a%b)+b)%b;
// the shaft: walls scroll as the camera follows him. off = distance travelled
function shaft(off,pal,hw=250,back=PIT){bg(back);for(let i=0;i<9;i++){const y=mod(R(i)*2300-off*1.25,2300)-200;line([[540-hw+60+R(i+20)*(2*hw-120),y],[540-hw+60+R(i+20)*(2*hw-120),y+200]],"rgba(255,255,255,.16)",12)}
 const st=110,k0=Math.floor((off-200)/st),E=(k,s)=>540+s*(hw+R(k*2+(s>0?1:0))*46);
 for(const s of[-1,1]){c.beginPath();c.moveTo(540+s*760,-200);for(let k=k0;k<k0+23;k++)c.lineTo(E(k,s),k*st-off);c.lineTo(540+s*760,2300);c.closePath();c.save();c.clip();
  const H0=330;for(let b=Math.floor((off-300)/H0);b<(off+2200)/H0;b++){c.fillStyle=pal[mod(b,pal.length)];const y=b*H0-off;c.beginPath();c.moveTo(-200,y);for(let x=-200;x<=1300;x+=60)c.lineTo(x,y+Math.sin(x*.013+b*2)*26);c.lineTo(1300,y+H0+70);c.lineTo(-200,y+H0+70);c.closePath();c.fill();
   for(let j=0;j<3;j++){c.fillStyle="rgba(23,21,59,.16)";c.beginPath();c.ellipse(540+s*(hw+90+R(b*5+j+s)*180),y+60+R(b*3+j)*230,16+R(j+b)*22,12+R(j+b+4)*12,R(b+j)*3,0,2*P);c.fill()}}
  c.restore();sh(null,16)}}
// falling man: like guy(), with a colour and a chosen arm pose
function man(x,y,s,r,o={}){at(x,y,s,r,()=>{const w=Math.sin((o.t||0)*24)*(o.w??1);
 line([[-28,70],[-46+w*16,128]],INK,18);line([[28,70],[46+w*16,128]],INK,18);
 line([[-55,0],[-104,(o.la??-66)+w*20]],INK,18);line([[55,0],[104,(o.ra??-66)-w*20]],INK,18);
 rr(-62,-100,124,180,62,o.col||HOT,14);eye(-24,-42,27,o.dx??0,o.dy??0,9);eye(26,-42,27,o.dx??0,o.dy??0,9);
 if(o.o)el(2,16,16,21*o.o,INK,0);else{c.beginPath();c.arc(1,4,20,.25,P-.25);sh(null,9)}})}
function skull(x,y,s,f,ex,ey,jaw=0){at(x,y,[s*f,s],0,()=>{
 at(-90,50,1,jaw,()=>{poly([[0,10],[190,14],[215,44],[60,66],[-20,50]],BONE,12);for(let i=0;i<5;i++)poly([[60+i*30,16],[74+i*30,-10],[88+i*30,16]],WHT,7)});
 poly([[-150,-60],[-70,-120],[40,-104],[150,-62],[176,-14],[150,28],[-60,40],[-140,20]],BONE,14);
 for(let i=0;i<6;i++)poly([[-10+i*28,30],[4+i*28,62],[18+i*28,29]],WHT,7);
 circ(122,-32,10,INK,0);el(-100,-18,18,26,"#D9C49A",8);eye(-16,-42,44,ex*f,ey,12)})}
function neck(x,y,s,f,ex,ey){at(x,y,[s*f,s],0,()=>{for(let i=8;i>=0;i--){const a=i/8;at(-150+a*a*-60,330-i*-30-a*0,1,0,()=>{});}
 for(let i=0;i<9;i++){const q=i/8,X=-170+Math.sin(q*2.4)*70,Y=330-q*300;line([[X-34,Y+6],[X+34,Y-6]],INK,34);line([[X-34,Y+6],[X+34,Y-6]],BONE,16)}
 c.beginPath();c.ellipse(-40,-10,112,58,.08,0,2*P);sh(BONE,14);eye(-58,-30,36,ex*f,ey,11);line([[-10,18],[58,14]],INK,10);circ(48,-22,7,INK,0)})}
function mole(x,y,s,f,ex){at(x,y,[s*f,s],0,()=>{el(0,0,110,92,"#6B5BD2",14);rr(-70,-118,130,62,30,YEL,13);circ(40,-88,20,WHT,10);eye(10,-18,26,ex*f,0,9);circ(104,10,22,"#FF7FA6",10);rr(50,50,66,40,18,"#FF7FA6",11)})}
function pill(y,z,a,b){at(540,y,z,0,()=>{rr(-330,-82,660,164,48,INK,0);txt(a,b?-82:0,2,122,YEL,null);if(b)txt(b,222,14,60,WHT,null)})}
// planet cut in half: real layer sizes (outer core 55% of the radius, inner core 19%). k = his place, 1 top, -1 bottom
function cut(cx,cy,r,k,t,o={}){at(cx,cy,1,0,()=>{circ(0,0,r,BLU,22);c.save();c.beginPath();c.arc(0,0,r-10,0,2*P);c.clip();for(const a of[.4,1.5,2.7,3.9,5.3])at(Math.cos(a)*r,Math.sin(a)*r,1,a,()=>{c.fillStyle=MINT;c.beginPath();c.ellipse(0,0,46,r*.24,0,0,2*P);c.fill()});c.restore();
 circ(0,0,r*.9,"#E8472B",12);circ(0,0,r*.55,"#FF9A3D",12);circ(0,0,r*.21,YEL,12);
 const h=r*.17;c.fillStyle=PIT;c.fillRect(-h,-r-14,2*h,2*r+28);line([[-h,-r-6],[-h,r+6]],INK,12);line([[h,-r-6],[h,r+6]],INK,12);
 const ey=-k;eye(-r*.5,-r*.06,r*.2,.8,ey,18);eye(r*.5,-r*.06,r*.2,-.8,ey,18);
 if(o.trail)for(let i=1;i<8;i++){c.globalAlpha=.5-i*.06;circ(0,-(k+o.trail*i*.035)*r,26-i*2,WHT,0)}c.globalAlpha=1;
 man(0,-k*r*1.0,(o.s??.66)*r/430,o.r??0,{t,o:1,dy:.4})})}
function stars(n,t,sp){for(let i=0;i<n;i++)circ(mod(R(i)*1200-t*sp*(.4+R(i+9)),1200)-60,R(i+40)*1920,3+R(i+5)*6,i%5?"#8F86E0":YEL,0)}
function penguin(x,y,s,o={}){at(x,y,s,o.r||0,()=>{el(-52,190,50,20,YEL,12);el(52,190,50,20,YEL,12);
 at(-112,0,1,.35,()=>{el(0,56,28,92,INK,0)});at(108,-10,1,o.wave??-.35,()=>{el(0,56,28,92,INK,0)});
 rr(-122,-210,244,400,118,INK,0);el(0,50,86,128,WHT,0);el(-40,-96,52,60,WHT,0);el(40,-96,52,60,WHT,0);
 eye(-38,-100,32,o.dx??.5,o.dy??-.4,8);eye(38,-100,32,o.dx??.5,o.dy??-.4,8);if(o.gasp){el(0,-40,30,26,YEL,11);el(0,-38,14,12,INK,0)}else poly([[-30,-52],[30,-52],[0,-18]],YEL,11);
 rr(-104,-14,208,44,20,HOT,12);rr(38,6,46,110,18,HOT,12)})}
function iceland(u){bg("#8FD0FF");circ(105,700,76,YEL,14);cloud(880-u*30,760,.9);
 poly([[-100,1420],[120,1160],[290,1290],[480,1110],[700,1300],[900,1150],[1200,1400],[1200,2100],[-100,2100]],"#BBDDFF",14);
 c.fillStyle=WHT;c.fillRect(-100,1440,1300,900);line([[-100,1440],[1200,1440]],INK,16);for(let i=0;i<7;i++)line([[60+i*160,1760+R(i)*130],[130+i*160,1760+R(i)*130]],"#BBDDFF",14)}
function hole(front){if(!front){el(400,1590,250,74,NIGHT,18)}else{c.save();c.beginPath();c.rect(-100,1590,1300,400);c.ellipse(400,1590,241,66,0,0,P);c.clip("evenodd");c.fillStyle=WHT;c.fillRect(140,1590,520,90);c.restore();c.beginPath();c.ellipse(400,1590,250,74,0,0,P);sh(null,18)}}
const fall=u=>1750*u+170*u*u;
const S=[
// 0: already falling on frame 1, through the crust, past things that live there
(u,d,g)=>{const off=fall(u)+900,Y=ti=>1080+fall(ti)-fall(u);shaft(off,DIRT);
 const it=(ti,f)=>{const y=Y(ti);if(y>-500&&y<2400)f(y,cl((1080-y)/350,-1,1))};
 it(-.35,y=>at(905,y,.9,.15,()=>{rr(-95,-60,190,130,16,"#8C5A32",14);rr(-95,-96,190,64,26,YEL,14);rr(-20,-50,40,50,8,WHT,10)}));
 it(.22,(y,e)=>mole(165,y,1.15,1,1));
 it(.85,(y,e)=>skull(905,y,1.12,-1,-1,e,.18+.14*Math.sin(u*18)));
 it(1.55,(y,e)=>skull(160,y,1.2,1,1,e,.1));
 it(2.2,(y,e)=>neck(925,y,1.15,-1,-1,e));
 it(2.85,(y,e)=>mole(150,y,1.1,1,1));
 streaks;for(let i=0;i<7;i++){const x=340+R(i+2)*400,y=mod(R(i+30)*2400-u*4300,2400)-300;line([[x,y],[x,y+230]],WHT,9)}
 man(540+Math.sin(u*3.1)*34,1080+Math.sin(u*4.3)*22,1.75,Math.sin(u*3.7)*.24,{t:u,o:1,dx:Math.sin(u*4)*.9,dy:.3})},
// 1: heat and air are switched off; what would happen otherwise
(u,d,g)=>{const b=d*.64,off=u*2500;shaft(off,MANT,250,"#A82458");for(let i=0;i<8;i++){const s=i%2?1:-1;circ(540+s*(330+R(i)*150),mod(R(i+7)*2300-off,2300)-150,16+R(i+3)*26,YEL,12)}
 if(u<b){man(540,1120+Math.sin(u*6)*18,1.45,Math.sin(u*5)*.18,{t:u,o:1,dx:u<d*.33?-.9:.9,dy:-.2});
  const sw=(x,a,ti,f)=>at(x,820,eb(pr(u,ti,ti+.2)),Math.sin(u*9+x)*.03,()=>{rr(-160,-150,320,330,50,WHT,16);f();const q=pr(u,ti+.38,ti+.5);if(q>0){line([[-125,-115],[-125+250*q,-115+250*q]],HOT,34);if(q>=1)line([[125,-115],[-125,135]],HOT,34)}txt(a,0,118,86,INK,WHT,.3)});
  sw(220,"HEAT",.05,()=>{poly([[0,-120],[44,-50],[58,-4],[30,44],[-30,44],[-58,-4],[-30,-40]],HOT,13);el(0,10,20,28,YEL,0)});
  sw(860,"AIR",d*.36,()=>{for(const y of[-80,-30,20])line([[-70+y*.2,y],[50,y],[76,y-20]],BLU,18)})}
 else{const v=u-b;for(let i=0;i<7;i++){const k=mod(v*1.1+i/7,1);c.globalAlpha=1-k;circ(540+Math.sin(i*2+v*4)*70,1000-k*420,36+k*70,"#B9B4D8",0)}c.globalAlpha=1;
  man(540,1180,2.1,0,{t:0,w:0,col:"#37314F",la:50,ra:50,dx:v<.5?0:.0,dy:v<.45?0:-.7,o:0});for(let i=0;i<3;i++)circ(500+i*40,975-Math.abs(Math.sin(v*9+i))*20,12,i%2?YEL:HOT,0);
  at(540,1560,eb(pr(v,0,.2)),-.06,()=>{rr(-260,-74,520,148,40,INK,0);txt("CRISPY",0,2,128,YEL,null)})}},
// 2: cut planet, speed and clock
(u,d,g)=>{const q=pr(u,.05,d*.9),k=Math.cos(q*P/2),far=u<d*.46;
 if(far){bg("#3D2FA0");stars(50,u,30);at(540,1080,lerp(.94,1.06,pr(u,0,d*.46)),0,()=>cut(0,0,430,k,u,{trail:1}))}
 else{const w=u-d*.46;shaft(u*5200,["#FF9A3D","#FFB04F","#F5822A","#FFC266"],250,"#C9371F");for(let i=0;i<10;i++){const x=320+i*49,y=mod(R(i+3)*2500-u*(5200+R(i)*2500),2500)-400;line([[x,y],[x,y+330]],i%3?WHT:YEL,12)}
  const j=4+10*q;at(540+Math.sin(u*83)*j,1120+Math.cos(u*71)*j,[1-.1*q,1+.22*q],0,()=>{for(let i=3;i>0;i--){c.globalAlpha=.22;rr(-105,-190-i*70,210,300,100,YEL,0);c.globalAlpha=1}man(0,0,1.9,Math.sin(u*6)*.08,{t:u,w:1.6,la:-96,ra:-96,o:1.2,dy:.9})})}
 const v=Math.sin(q*P/2);pill(1700,eb(pr(u,0,.25)),q>=.97?"18,000":(Math.round(179*v)*100).toLocaleString("en-US"),"MPH");
 at(905,680,eb(pr(u,.1,.35)),0,()=>{circ(0,0,104,WHT,18);const a=-P/2+q*19/60*2*P;c.beginPath();c.moveTo(0,0);c.arc(0,0,84,-P/2,a);c.closePath();c.fillStyle=YEL;c.fill();line([[0,0],[Math.cos(a)*74,Math.sin(a)*74]],INK,16);circ(0,0,12,INK,0)})},
// 3: the centre, in slow motion, then gone
(u,d,g)=>{const go=d*.6,v=Math.max(0,u-go),off=u*130+v*v*5200;shaft(off,CORE,300,"#FF9A3D");
 for(let i=0;i<12;i++)at(540,1100,1,i/12*2*P+u*.35,()=>poly([[130,0],[330,-24],[330,24]],"rgba(255,245,200,.5)",0));
 const up=v*v*6000;const f=(x,y,r,fn)=>at(x+Math.sin(u*2+x)*16,y+Math.cos(u*2.3+y)*18-up,1,r+u*.9,fn);
 f(330,820,.3,()=>{rr(-44,-50,88,96,14,WHT,13);c.beginPath();c.arc(52,0,24,-P/2,P/2);sh(null,13)});
 f(770,860,-.5,()=>{rr(-38,-66,76,132,16,BLU,13);c.fillStyle=SKY;c.fillRect(-24,-46,48,78)});
 f(760,1390,.2,()=>{poly([[-66,30],[0,-50],[66,30]],"#E7B06A",13);line([[-50,36],[50,36]],MINT,16)});
 f(320,1380,1,()=>{poly([[-26,-60],[26,-60],[26,10],[70,24],[66,58],[-26,56]],HOT,13);line([[-26,-38],[26,-38]],WHT,12)});
 const fy=v>0?Math.sin(u*47)*12:0;if(v>0)for(let i=0;i<9;i++){const x=290+i*62,y=mod(R(i+3)*2500-v*5200,2500)-350;line([[x,y],[x,y+260]],WHT,13)}
 man(540,1100+Math.sin(u*3)*14+fy,1.6,v>0?0:Math.sin(u*1.4)*.5,{t:u,w:v>0?1:.25,la:v>0?-70:-20,ra:v>0?-70:10,o:v>0?1:0,dx:v>0?0:Math.cos(u*3)*.6,dy:v>0?.9:-.3});
 if(u<go)pill(1700,eb(pr(u,.05,.3)),"SLOW-MO");else pill(1700,eb(pr(v,0,.2)),"NOPE!")},
// 4: rising feet first through ice, slower and slower
(u,d,g)=>{const q=pr(u,0,d),off=-(3600*u-3600/(2*d*1.04)*u*u);shaft(off,q<.42?MANT:ICE,250,q<.42?"#A82458":"#3F6BD8");
 const off0=-(3600*d-3600/(2*d*1.04)*d*d);
 if(q>=.42){const a=1050+(off0+700-off);at(890,a,1,0,()=>{rr(-130,-110,260,220,40,"rgba(255,255,255,.55)",12);el(0,0,80,48,"#FF7FA6",12);poly([[70,0],[112,-40],[112,40]],"#FF7FA6",12);eye(-38,-8,20,-1,cl((1080-a)/300,-1,1),8)});
  const b=980+(off0+60-off);skull(165,b,1.05,1,1,cl((1080-b)/300,-1,1),.2)}
 for(let i=0;i<6;i++){const x=350+R(i+2)*380,y=mod(R(i+30)*2400+(-off)*1.3,2400)-300,l=220*(1-q);line([[x,y],[x,y+l]],WHT,9)}
 man(540+Math.sin(u*4)*20,1080,1.65,P+Math.sin(u*4)*.16,{t:u,o:1,dy:.8,w:1-q*.6});
 pill(1700,1,(Math.round(179*Math.max(0,1-q*1.0))*100).toLocaleString("en-US"),"MPH")},
// 5: out on the other side, feet first
(u,d,g)=>{iceland(u);const p=d*.4,v=u-p;hole(false);
 penguin(820,1400,1.0,{dx:-.8,dy:v>0?-.7:.5,gasp:v>0,r:v>0?.06:0});
 if(v<0){const sh2=Math.sin(u*70)*6;for(let i=0;i<5;i++)circ(260+i*70+sh2,1560-R(i)*30-Math.abs(Math.sin(u*14+i))*30,14,WHT,10)}
 if(v>=0){const q=eo(pr(v,0,d-p+.1)),y=lerp(1700,960,q);man(400,y,1.5,P+pr(v,.35,d-p)*P*.0,{t:u,o:1,dx:-.9,dy:.3});
  for(let i=0;i<16;i++){const a=-P*(.08+.84*R(i)),s=500+R(i+4)*600;circ(400+Math.cos(a)*s*v,1560+Math.sin(a)*s*v*1.3+1500*v*v,14+R(i+2)*20,i%3?WHT:SKY,11)}}
 hole(true);at(820,1010,eb(pr(u,.08,.3)),.05,()=>{rr(-170,-74,340,148,40,INK,0);txt("40 MIN",0,2,86,YEL,null)})},
// 6: one second of small talk
(u,d,g)=>{bg("#FF8FB5");for(let i=0;i<14;i++)at(540,1150,1,i/14*2*P+u*.4,()=>poly([[0,0],[1500,-150],[1500,150]],i%2?"#FFA6C5":"#FF8FB5",0));
 c.fillStyle=WHT;c.fillRect(-100,1700,1300,400);line([[-100,1700],[1200,1700]],INK,16);el(300,1760,330,60,NIGHT,16);
 penguin(780,1360,1.65,{dx:-.9,dy:-.1,wave:-2.5+Math.sin(u*20)*.35});
 man(300,1240+u*u*26,2.15,Math.sin(u*6)*.05,{t:u,w:0,la:40,ra:-76+Math.sin(u*20)*30,dx:.9,dy:0});
 at(340,800,eb(pr(u,.05,.25)),-.06,()=>{poly([[-20,60],[40,60],[-20,140]],WHT,14);rr(-170,-90,340,170,60,WHT,14);c.fillStyle=WHT;c.fillRect(-12,52,44,22);txt("HELLO!",0,-2,100,INK,null)});
 at(800,830,eb(pr(u,d*.45,d*.45+.2)),.06,()=>{poly([[-10,60],[50,60],[40,130]],WHT,14);rr(-150,-84,300,160,60,WHT,14);c.fillStyle=WHT;c.fillRect(0,50,42,20);txt("BYE!",0,-2,104,HOT,null)})},
// 7: seen from inside the hole, looking up: the light gets small, he gets big
(u,d,g)=>{bg("#101037");const k=pr(u,0,d),z=lerp(1,.34,eo(k)),cx=540,cy=1080;for(let i=5;i>=0;i--){const q=z*Math.pow(1.45,i);if(q*430<1500)circ(cx+Math.sin(i+u*2)*8,cy,q*430,["#EAF5FF","#8FBDF5","#5C86D6","#3A56A8","#273A85","#1A225E"][i],12)}
 c.save();c.beginPath();c.arc(cx,cy,z*424,0,2*P);c.clip();c.fillStyle="#8FD0FF";c.fillRect(0,0,W,H);at(cx,cy,z,0,()=>{cloud(-210+u*30,-190,1);penguin(150,330,1.5,{dx:-.2,dy:1,gasp:1,r:-.35,wave:-2.4+Math.sin(u*18)*.4})});c.restore();c.beginPath();c.arc(cx,cy,z*430,0,2*P);sh(null,16);
 const s=lerp(.8,3.6,Math.pow(k,1.7));man(lerp(430,540,k),lerp(1010,1250,k),s,u*2.6-.3,{t:u,o:1,dx:Math.sin(u*9)*.4,dy:-.5});
 for(let i=0;i<10;i++){const a=i/10*2*P+.2,r0=520+mod(u*1500+R(i)*700,700);line([[cx+Math.cos(a)*r0,cy+Math.sin(a)*r0],[cx+Math.cos(a)*(r0+130),cy+Math.sin(a)*(r0+130)]],WHT,11)}},
// 8: the pendulum
(u,d,g)=>{bg(YEL);const ph=u*u*2.6+u*3.2;cut(540,1080,430,Math.cos(ph),u,{trail:Math.sin(ph)>0?1:-1,r:Math.sin(ph)>0?0:P});pill(1700,eb(pr(u,0,.2)),"TRIP "+Math.max(1,Math.floor(Math.pow(u/d,2.5)*998)+1))},
// 9: the series ending, then into the hole and frame 1 again
(u,d,g)=>{const w=d-.5,ph=u*7+1,z=u>w-.35?Math.exp(ei(pr(u,w-.35,w+.3))*2.6):1;bg(YEL);
 at(540,1100,z,0,()=>cut(0,0,400,Math.cos(ph)*(1-pr(u,w-.35,w)),u,{trail:Math.sin(ph)>0?1:-1}));
 if(z<1.5){at(540,470,eb(pr(u,0,.2)),0,()=>{eye(-250,0,128,.6,.6,24);eye(0,0,128,.6,.6,24);txt("PS",285,4,300,INK,null)});txt("PLANET OOPS",540,1640,104,INK,null)}
 const q=pr(u,w-.02,d-.12);if(q>0){c.save();c.beginPath();c.arc(540,1100,Math.max(1,ei(q)*1500),0,2*P);c.clip();S[0](u-d,1,g);c.restore();if(q<1){c.beginPath();c.arc(540,1100,Math.max(1,ei(q)*1500),0,2*P);sh(null,22)}}}
];
