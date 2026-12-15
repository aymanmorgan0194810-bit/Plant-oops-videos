// One function per spoken line: (u = seconds since the scene began, d = scene length, t = global time)
const HILITE=/ONE SECOND|YOU DON'T|1,000|SOUND|3X|NORTH/;
const S=[
(u,d,g)=>{bg(YEL);const st=d*.60,k=u<st?u*7:st*7;for(let i=0;i<14;i++){const q=i/14*2*P+Math.min(u,st)*.4;1050+Math.sin(q)*(560+R(i+4)*250)>600&&at(540+Math.cos(q)*(520+R(i)*260),1050+Math.sin(q)*(560+R(i+4)*250),.6+R(i+2)*.6,q*2,()=>poly([[-40,-18],[-8,-42],[34,-26],[42,14],[6,40],[-34,26]],[MINT,HOT,BLU,WHT][i%4],16))}
 const a=pr(u,st,st+.12),w=u>st?Math.exp(-(u-st)*5)*Math.sin((u-st)*45)*.12:0,z=eb(pr(u,0,.35));
 if(u<st)for(const j of[0,1,2])for(const sg of[-1,1]){c.beginPath();c.ellipse(540,1050,470+j*26,150+j*60,0,sg>0?.12+j*.03:P+.12,sg>0?.75:P+.75);c.strokeStyle=WHT;c.lineWidth=16;c.lineCap="round";c.stroke()}
 at(540,1050,1.22*lerp(.85,1,z),w,()=>planet(k,{dx:lerp(.2,.7,a),dy:lerp(0,-.1,a),m:a}));
 if(a>0){const q=eo(pr(u,st,d));guy(760+q*700,760-q*300,.9,q*5,{fl:1,t:u,o:1});car(820+q*800,1250-q*80,.9,q*4);house(500+q*900,690-q*260,.7,q*3)}},
(u,d,g)=>{bg(SKY);const v=ei(pr(u,0,d*.45));circ(180,700,90,YEL,14);cloud(760,760,.9);cloud(420,900,.6);
 c.fillStyle=MINT;c.fillRect(-100,1400,1300,700);line([[-100,1400],[1200,1400]],INK,16);const of=(u*700)%180;for(let i=-1;i<8;i++){const X=i*180+of;line([[X,1455],[X+42,1497],[X,1539]],"#2DB787",20)}
 house(235,1395,1.15);palm(880,1398,1.05,.12+.03*Math.sin(u*3));const hop=Math.abs(Math.sin(u*5))*14;guy(560,1268-hop,1,0,{dx:Math.sin(u*2)*.8});
 const z=eb(pr(u,.1,.45));at(540,1690,z,0,()=>{rr(-350,-105,700,210,50,INK,0);const n=Math.round(1037*eo(pr(u,.2,2.0)));txt(n.toLocaleString("en-US"),-65,-2,150,YEL,null);txt("MPH",225,18,62,WHT,null)})},
(u,d,g)=>{const st=d*.42,q=pr(u,st,d),k=u>st?Math.exp(-(u-st)*7)*30:0;at(Math.sin(u*90)*k,0,1,0,()=>{bg(u>st?HOT:SKY);c.fillStyle=MINT;c.fillRect(-200,1400,1500,700);line([[-200,1400],[1300,1400]],INK,16);
 house(235+ei(q)*500,1395-ei(q)*260,1.15,ei(q)*1.2);palm(880,1398,1.05,.12+eo(q)*1.1);
 if(u>st)streaks(u-st,12,700,1350,WHT,2600);guy(560+ei(q)*800,1268-eo(q)*180,1,q*1.3,{fl:u>st?1:0,t:u,o:u>st?1:0,dx:.8});
 at(540,1690,1,0,()=>{rr(-350,-105,700,210,50,INK,0);txt(u>st?"STOP":"1,037",u>st?0:-65,-2,150,u>st?HOT:YEL,null);if(u<=st)txt("MPH",225,18,62,WHT,null)})})},
(u,d,g)=>{bg(YEL);const m=465*pr(u,.05,d*.78);cloud(300-u*60,700,.7);cloud(900-u*80,820,.9);
 c.fillStyle=MINT;c.fillRect(-100,1330,1300,900);line([[-100,1330],[1200,1330]],INK,16);
 const px=m*11;for(let i=0;i<60;i++){const x=200+i*9.144*11-px;if(x<-120||x>1200)continue;line([[x,1350],[x-90,1960]],WHT,i%10?8:26)}
 for(let i=0;i<6;i++){const x=200+i*91.44*11-px;if(x>-200&&x<1300){line([[x,1330],[x,1190]],INK,34);line([[x-80,1070],[x-80,1190],[x+80,1190],[x+80,1070]],INK,34);line([[x,1330],[x,1190]],WHT,16);line([[x-80,1070],[x-80,1190],[x+80,1190],[x+80,1070]],WHT,16)}}
 streaks(u,12,720,1300,WHT,-3400*1);const sc=pr(u,d*.6,d*.72);if(sc>0){for(let j=0;j<3;j++){const r=150+j*70;line([[700-j*40-r*.9,980-r],[700-j*40,980],[700-j*40-r*.9,980+r]],j%2?HOT:WHT,20*sc)}}
 guy(540+Math.sin(u*9)*14,980+Math.sin(u*13)*12,1.25,1.35,{fl:1,t:u,o:1,dx:.1,dy:-.8});
 at(540,1690,eb(pr(u,.05,.35)),0,()=>{rr(-350,-105,700,210,50,INK,0);txt(Math.round(m*1.0936)+" YARDS",0,-2,118,YEL,null)})},
(u,d,g)=>{bg(INK);streaks(u,10,620,1800,"#2A2860",2400);const a=eo(pr(u,d*.45,d*.62)),b=eo(pr(u,.1,.95)),y0=1640;
 if(a>0)rr(170,y0-321*.82*a-1,300,Math.max(30,321*.82*a),20,WHT,0);rr(610,y0-1037*.82*b,300,1037*.82*b,20,HOT,0);line([[110,y0+6],[970,y0+6]],WHT,14);
 if(b>.4)txt(Math.round(1037*b).toLocaleString("en-US"),760,y0-1037*.82*b+95,104,WHT,null);
 if(a>.05){txt(Math.round(321*a)+"",320,y0-321*.82*a+(a>.6?80:80),104,INK,null);at(320+Math.sin(u*6)*10,y0-321*.82*a-150,.9,0,()=>{for(let i=0;i<6;i++){el(Math.sin(u*11+i)*16,-120+i*46,120-i*18,24,i%2?SKY:WHT,10)}})}
 txt("TORNADO",320,y0+62,54,WHT,null);txt("THE AIR",760,y0+62,54,WHT,null);txt("MPH",540,y0+62,44,"#A9A7D6",null)},
(u,d,g)=>{bg("#FFB59E");circ(860,720,90,YEL,14);const q=pr(u,d*.12,d*.95),X=lerp(-900,900,ei(q)*.35+q*.65);
 c.fillStyle=MINT;c.fillRect(-100,1500,1300,600);line([[-100,1500],[1200,1500]],INK,16);
 [[250,190,420,BLU],[470,170,560,WHT],[700,200,360,YEL],[920,170,480,HOT]].forEach(([x,w,h,f],i)=>{const k=pr(X,x-260,x+120);tower(x+k*30,1500,w,h,f,k*.5)});
 guy(985,1370,.85,0,{o:1,dx:-1,dy:-.2,t:u,fl:.6});
 const wv=(off,f,dy)=>{c.beginPath();c.moveTo(-1200,2100);c.lineTo(-1200,1000+dy);for(let x=-1200;x<X+off-120;x+=40)c.lineTo(x,1000+dy+Math.sin(x*.012+u*9)*28);const x=X+off;c.quadraticCurveTo(x-40,860+dy,x+170,900+dy);c.quadraticCurveTo(x+260,940+dy,x+230,1040+dy);c.quadraticCurveTo(x+130,960+dy,x+70,1080+dy);c.quadraticCurveTo(x+40,1350,x+150,1700);c.lineTo(x+190,2100);c.closePath();sh(f,16)};
 wv(60,"#7FA0FF",-50);wv(-40,BLU,60);for(let i=0;i<10;i++)circ(X+90+R(i)*230,900+R(i+5)*260+Math.sin(u*10+i)*40,12+R(i+8)*16,WHT,9);for(let i=0;i<7;i++){const x=X-260-i*170;line([[x,1280+R(i)*350],[x+90,1280+R(i)*350]],"#7FA0FF",16)}},
(u,d,g)=>{bg("#CFE0FF");for(let i=0;i<26;i++)circ((R(i)*1200+Math.sin(u+i)*20)%1150,620+((R(i+30)*1300+u*110)%1350),7+R(i+3)*8,WHT,0);
 poly([[-100,1500],[180,1200],[330,1330],[620,1130],[860,1330],[980,1240],[1200,1420],[1200,2100],[-100,2100]],"#A9C6FF",0);
 c.beginPath();c.ellipse(540,1760,760,300,0,0,2*P);sh(WHT,16);
 const s=eb(pr(u,0,.35));at(820,1600,s,0,()=>{line([[0,0],[0,-520]],INK,50);for(let i=0;i<8;i++){c.fillStyle=i%2?WHT:HOT;c.fillRect(-15,-516+i*64,30,64)}circ(0,-548,46,YEL,14);rr(-150,-440,300,112,20,BLU,14);txt("NORTH",0,-382,78,WHT,null)});
 at(400,1600,1.15*s,Math.sin(u*1.5)*.02,()=>{circ(-88,-372,36,WHT,14);circ(88,-372,36,WHT,14);rr(-165,-240,330,250,130,WHT,14);el(-85,8,56,30,WHT,14);el(85,8,56,30,WHT,14);rr(-128,-400,256,226,112,WHT,14);const bl=Math.abs((u%2.2)-1.5)<.07;if(bl){line([[-62,-300],[-34,-300]],INK,11);line([[34,-300],[62,-300]],INK,11)}else{circ(-48,-300,15,INK,0);circ(48,-300,15,INK,0)}el(0,-252,52,36,SKY,10);el(0,-266,20,14,INK,0);
  const L=-18*Math.max(0,Math.sin(u*2.2));at(120,-120+L,1,0,()=>{rr(-44,-46,88,86,14,HOT,13);c.beginPath();c.arc(52,-4,24,-P/2,P/2);sh(null,13);for(const j of[-16,14]){c.beginPath();c.moveTo(j,-66);c.quadraticCurveTo(j+18,-92+Math.sin(u*5)*6,j,-120);c.strokeStyle=WHT;c.lineWidth=11;c.stroke()}});line([[-120,-130],[-40,-90],[66,-110+L]],INK,40);line([[-120,-130],[-40,-90],[66,-110+L]],WHT,16)});},
(u,d,g)=>{bg(YEL);const st=d*.45,k=u<st?0:ei(pr(u,st,d+.1))*14+(u-st)*3,b=eb(pr(u,d*.82,d)),j=u>st?9:0;
 for(let i=0;i<14;i++){const q=i/14*2*P,e=u>st?eo(pr(u,st,d))*500:0;1050+Math.sin(q)*(560+R(i+4)*250+e)>600&&at(540+Math.cos(q)*(540+R(i)*240+e),1050+Math.sin(q)*(560+R(i+4)*250+e),.7+R(i+2)*.6,q*2+u*(u>st?9:0),()=>poly([[-40,-18],[-8,-42],[34,-26],[42,14],[6,40],[-34,26]],[MINT,HOT,BLU,WHT][i%4],16))}
 at(540+Math.sin(u*80)*j,1050+Math.cos(u*97)*j,1.22,0,()=>planet(4.2+k,{dx:u>st?Math.cos(u*20)*.5:.5,dy:u>st?Math.sin(u*20)*.5:0,m:u>st?1:.5,br:b}));
 if(u>st){const q=eo(pr(u,st,d));guy(330-q*600,700-q*200,.9,-q*5,{fl:1,t:u,o:1});car(300-q*700,1400,.9,-q*4)}},
(u,d,g)=>{bg(YEL);c.beginPath();c.arc(540,3150,1500,0,2*P);sh(BLU,20);c.save();c.beginPath();c.arc(540,3150,1490,0,2*P);c.clip();c.fillStyle=MINT;c.beginPath();c.ellipse(160,1860,260,150,-.2,0,2*P);c.fill();c.beginPath();c.ellipse(980,1840,220,130,.3,0,2*P);c.fill();c.restore();
 at(540,1010+Math.sin(u*4)*8,1.0,Math.sin(u*3)*.02,()=>planet(4.2,{br:1+.05*Math.sin(u*6)}));
 at(540,470,eb(pr(u,0,.22)),0,()=>{eye(-250,0,128,.6,-.6,24);eye(0,0,128,.6,-.6,24);txt("PS",285,4,300,INK,null)});
 txt("PLANET OOPS",540,1490,92*1,INK,null)}
];
