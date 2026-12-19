// One function per spoken line: (u = seconds since the scene began, d = scene length, t = global time)
const HILITE=/MOON|VANISHED|DARKER|1\/3|NOT AS HARD|TROUBLE|SWING WILDLY|CRAZY/;
const NIGHT="#1E1650",GREY="#D9D6E8",GREY2="#A9A4C4",SAND="#F3D38B",ROCK="#9A97B0",CRAB="#FF6B4A";
const mod=(a,b)=>((a%b)+b)%b;
function stars(n,t,sp){for(let i=0;i<n;i++){const x=mod(R(i)*1180-t*sp*(.5+R(i+9)),1180)-50;circ(x,R(i+40)*1900,3+R(i+5)*6,i%5?"#8F86E0":YEL,0)}}
function pill(y,z,a,b){at(540,y,z,0,()=>{rr(-330,-82,660,164,48,INK,0);txt(a,b?-82:0,2,122,YEL,null);if(b)txt(b,222,14,60,WHT,null)})}
// the Moon as a face: grey ball with craters
function moon(x,y,r,o={}){at(x,y,1,0,()=>{circ(0,0,r,GREY,Math.max(12,r*.06));
 for(const[a,b,k]of[[-.5,-.55,.16],[.55,-.5,.11],[.62,.25,.14],[-.62,.35,.1],[.05,.62,.09]])circ(a*r,b*r,k*r,GREY2,0);
 const e=r*.2,dx=o.dx??0,dy=o.dy??0;eye(-r*.3,-r*.08,e,dx,dy,Math.max(8,r*.04));eye(r*.3,-r*.08,e,dx,dy,Math.max(8,r*.04));
 const m=o.m??.3;el(0,r*.42,r*.12,r*.1*(.4+m),INK,0)})}
function sun(x,y,r,o={}){at(x,y,1,0,()=>{const sp=o.spin||0;for(let i=0;i<12;i++){const a=i*P/6+sp;line([[Math.cos(a)*r*1.12,Math.sin(a)*r*1.12],[Math.cos(a)*r*1.42,Math.sin(a)*r*1.42]],YEL,22)}
 circ(0,0,r,o.col||YEL,16);eye(-r*.32,-r*.12,r*.2,o.dx??0,o.dy??0,10);eye(r*.32,-r*.12,r*.2,o.dx??0,o.dy??0,10);
 if(o.strain){line([[-r*.3,r*.42],[-r*.1,r*.36],[r*.1,r*.44],[r*.3,r*.38]],INK,12)}else{c.beginPath();c.arc(0,r*.3,r*.2,.3,P-.3);sh(null,10)}})}
function crab(x,y,s,u,o={}){at(x,y,s,0,()=>{const w=Math.sin(u*10)*.25;
 for(const k of[-1,1])for(let j=0;j<3;j++)line([[k*60,20+j*14],[k*(120+j*10),60+j*24+Math.sin(u*14+j)*8]],INK,12);
 for(const k of[-1,1]){line([[k*70,-10],[k*140,-90+w*k*40]],INK,14);at(k*150,-110+w*k*40,1,k*.3,()=>{c.beginPath();c.arc(0,0,44,.5,P*2-.5);c.lineTo(0,0);c.closePath();sh(CRAB,12)})}
 el(0,20,110,70,CRAB,14);line([[-30,-40],[-36,-100]],INK,10);line([[30,-40],[36,-100]],INK,10);eye(-36,-112,24,o.dx??0,o.dy??-.3,8);eye(36,-112,24,o.dx??0,o.dy??-.3,8);
 c.beginPath();c.arc(0,52,22,P+.4,-.4);sh(null,9)})}
function snail(x,y,s,u){at(x,y,s,0,()=>{c.beginPath();c.moveTo(-120,40);c.quadraticCurveTo(-130,-10,-90,-20);c.lineTo(120,-10);c.quadraticCurveTo(150,40,120,40);c.closePath();sh("#C9E07A",12);
 line([[-90,-20],[-110,-80]],INK,9);line([[-70,-20],[-80,-84]],INK,9);eye(-112,-92,18,-.3,-.4,7);eye(-80,-96,18,-.3,-.4,7);
 circ(30,-60,82,"#E39A5B",12);c.beginPath();for(let i=0;i<60;i++){const a=i*.32,rr2=70-i*1.1;const px=30+Math.cos(a)*rr2,py=-60+Math.sin(a)*rr2;i?c.lineTo(px,py):c.moveTo(px,py)}c.strokeStyle=INK;c.lineWidth=9;c.stroke();
 const k=mod(u*1.4,1);c.globalAlpha=1-k;el(-150,-60+k*70,12,18,SKY,6);c.globalAlpha=1})}
function drop(x,y,k){c.globalAlpha=1-k;el(x,y+k*60,12,18,SKY,6);c.globalAlpha=1}
// the tilting Earth with its axis rod
function tiltEarth(x,y,z,ang,u,o={}){at(x,y,z,ang,()=>{line([[0,-420],[0,420]],INK,30);line([[0,-420],[0,420]],WHT,12);planet(u*2,o);circ(0,-420,22,HOT,10)})}
function scene(skyTop){bg(skyTop)}
const S=[
// 0: frame 1 — the Moon is already shaking, then POP, gone. Earth looks up, mouth open
(u,d,g)=>{bg(NIGHT);stars(70,u+2,120);const z=lerp(1,1.08,pr(u,0,d));
 at(540,1560,.95*z,0,()=>planet(u*.6,{dx:0,dy:-1,m:.4+pr(u,.8,1.1)*.8}));
 const pq=pr(u,.95,1.5);
 if(u<.95){const sh2=8+u*40;moon(540+Math.sin(u*55)*sh2,820+Math.cos(u*47)*sh2*.6,190*lerp(1,1.12,u/.95),{dx:Math.sin(u*20)*.5,dy:.2,m:.4+u})}
 else{for(let i=0;i<10;i++){const a=i*P/5+.3,r0=60+eo(pq)*520;c.globalAlpha=1-pq;line([[540+Math.cos(a)*r0*.5,820+Math.sin(a)*r0*.5],[540+Math.cos(a)*r0,820+Math.sin(a)*r0]],YEL,18);c.globalAlpha=1;
   at(540+Math.cos(a+.3)*eo(pq)*640,820+Math.sin(a+.3)*eo(pq)*640+pq*pq*300,1-pq*.6,pq*6+i,()=>poly([[-30,-20],[25,-28],[34,18],[-20,30]],GREY,10))}
  at(540,820,eb(pr(u,.95,1.15))*(1-pr(u,1.4,1.6)),-.08,()=>txt("POP!",0,0,190,YEL,INK,.2))}},
// 1: nights get much darker — the guy fades away until only his eyes are left, then a torch
(u,d,g)=>{const q=eo(pr(u,.05,d*.7));
 const top=[lerp(58,8,q),lerp(70,6,q),lerp(160,26,q)].map(Math.round);bg(`rgb(${top})`);stars(60,u,30);
 if(q<.3){c.globalAlpha=1-q/.3;circ(840,760,120,GREY,12);c.globalAlpha=1}
 c.beginPath();c.moveTo(-50,1350);c.quadraticCurveTo(540,1150,1130,1330);c.lineTo(1130,2000);c.lineTo(-50,2000);c.closePath();sh("#2DB787",14);
 house(270,1330,1.1);guy(620,1250,1.25,0,{dx:-.4,dy:-.6,o:q>.5?.7:0});
 c.fillStyle=`rgba(6,4,20,${q*.88})`;c.fillRect(-200,-200,1480,2400);
 at(620,1250,1.25,0,()=>{eye(-24,-42,27,Math.sin(u*6)*.6,0,9);eye(26,-42,27,Math.sin(u*6)*.6,0,9)});
 if(u>d*.78){const k=pr(u,d*.78,d*.84);c.save();c.globalAlpha=.55*k;poly([[720,1250],[1100,1050],[1100,1500]],YEL,0);c.restore();rr(690,1232,60,36,10,"#C7CCD8",10)}
 rr(860,900,60,420,30,"#2A2660",12);rr(866,906+408*q,48,408*(1-q),24,GREY,0);at(890,850,1,0,()=>{c.beginPath();c.arc(0,0,34,P*.6,P*1.9);c.arc(14,-6,28,P*1.8,P*.65,true);c.closePath();sh(GREY,8)})},
// 2: tides shrink to about a third — big waves before, small after; old high-water line dashed
(u,d,g)=>{bg(SKY);cloud(260,760,1);cloud(820,700,.8);
 const k=eo(pr(u,.3,1.2)),amp=lerp(230,77,k),lv=1240+Math.sin(u*5.2)*amp;
 poly([[-50,1100],[300,1150],[560,1460],[620,2000],[-50,2000]],SAND,14);palm(150,1140,.9,.15);
 c.fillStyle=BLU;c.beginPath();c.moveTo(1130,lv);for(let x=1130;x>=300;x-=30)c.lineTo(x,lv+Math.sin(x*.02+u*6)*14);c.lineTo(300,2000);c.lineTo(1130,2000);c.closePath();c.fill();
 poly([[-50,1100],[300,1150],[560,1460],[620,2000],[-50,2000]],SAND,14);
 c.setLineDash([30,24]);line([[380,1010],[1080,1010]],HOT,10);line([[380,1470],[1080,1470]],HOT,10);c.setLineDash([]);
 at(780,lv-30,1,Math.sin(u*5)*.06,()=>{el(0,40,170,26,YEL,12);guy(0,-60,.9,0,{dx:k>.5?-.6:.3,dy:k>.5?.5:-.3,o:k>.5?0:1})});
 pill(1690,eb(pr(u,.9,1.15)),"1/3","SIZE")},
// 3: the Sun pulls the sea with a rope, straining; the Moon's rope hangs slack
(u,d,g)=>{bg("#9ED8FF");const pull=.5+.5*Math.sin(u*7);
 c.setLineDash([24,22]);c.beginPath();c.arc(250,800,130,0,2*P);c.strokeStyle="rgba(23,21,59,.55)";c.lineWidth=10;c.stroke();c.setLineDash([]);txt("?",250,808,140,WHT);
 line([[250,930],[230,1100],[290,1250],[250,1380]],"rgba(23,21,59,.45)",10);
 const by=1380-pull*26;
 c.fillStyle=BLU;c.beginPath();c.moveTo(-50,1420);c.quadraticCurveTo(720,by-40,1130,1420);c.lineTo(1130,2000);c.lineTo(-50,2000);c.closePath();c.fill();
 line([[780,920],[720,by+10]],"#C98A4B",22);line([[780,920],[720,by+10]],INK,6);
 sun(800,760,150,{strain:true,spin:u*.5,col:pull>.5?"#FFB733":YEL,dx:-.4,dy:.6});
 for(let i=0;i<2;i++)drop(690+i*50,640+i*20,mod(u*1.8+i*.5,1));
 at(720,by+40,1,0,()=>{circ(0,0,22,"#C98A4B",8)});
 at(540,1660,eb(pr(u,1.3,1.55)),0,()=>txt("WEAKER PULL",0,0,96,YEL))},
// 4: crabs and snails on dry rocks, the water far away
(u,d,g)=>{bg("#FFE9A8");sun(860,720,110,{spin:u,dx:-.5,dy:.5});
 c.fillStyle=BLU;c.beginPath();c.moveTo(800,1520+Math.sin(u*3)*10);c.lineTo(1130,1500);c.lineTo(1130,2000);c.lineTo(760,2000);c.closePath();c.fill();
 poly([[-50,1320],[260,1250],[520,1330],[800,1400],[900,2000],[-50,2000]],SAND,14);
 el(200,1350,170,70,ROCK,14);el(520,1420,150,60,ROCK,14);el(380,1500,60,18,"#7FB0FF",8);
 crab(220,1210,1,u,{dx:.8,dy:.2});
 at(390,1050+Math.sin(u*4)*8,eb(pr(u,.3,.55)),-.06,()=>{line([[0,40],[0,150]],INK,14);rr(-130,-50,260,100,20,WHT,12);txt("WATER?",0,4,62,INK,null)});
 snail(560,1340,.95,u);
 at(940,1450,1,0,()=>{for(let i=0;i<3;i++)line([[-60+i*30,0],[-40+i*30,-20]],WHT,8)})},
// 5: over a long time Earth's tilt could swing wildly
(u,d,g)=>{bg(NIGHT);stars(60,u,40);const q=pr(u,.4,d);
 const deg=23.5+q*66*Math.sin(u*4.2),ang=deg*P/180;
 tiltEarth(540,1150,.8,ang,u,{dx:Math.sin(u*9),dy:Math.cos(u*9),m:q>.3?1.2:.3});
 at(190,760,.8,0,()=>{circ(0,0,104,WHT,18);const a=u*14;line([[0,0],[Math.cos(a)*74,Math.sin(a)*74]],INK,14);line([[0,0],[Math.cos(a/12)*50,Math.sin(a/12)*50]],INK,16);circ(0,0,12,INK,0)});
 c.setLineDash([20,18]);line([[540,700],[540,1600]],"rgba(255,255,255,.35)",8);c.setLineDash([]);
 pill(1690,1,Math.round(Math.abs(deg))+"°","TILT")},
// 6: no seasons (flat grey) ... or crazy ones (snow, heat, snow, heat)
(u,d,g)=>{const flat=u<1.15,f=Math.floor((u-1.15)*(3+u*2));const hot=!flat&&f%2==0;
 bg(flat?"#C9C6D6":hot?"#FFB45A":"#CFEAFF");
 if(!flat&&hot){sun(820,760,110,{spin:u*3,dx:-.5,dy:.5})}
 if(!flat&&!hot)for(let i=0;i<26;i++){const x=R(i)*1080,y=mod(R(i+20)*1900+u*500,1900);at(x,y,.6+R(i+3)*.6,u+i,()=>{for(let j=0;j<3;j++)line([[-26*Math.cos(j*P/3),-26*Math.sin(j*P/3)],[26*Math.cos(j*P/3),26*Math.sin(j*P/3)]],WHT,8)})}
 rr(-50,1450,1180,600,0,flat?"#9F9CB0":hot?"#F3D38B":WHT,14);
 guy(540,1250,1.6,flat?0:Math.sin(u*20)*.08,{dx:flat?0:Math.sin(u*8),dy:0,o:flat?0:1,fl:0,t:u});
 if(!flat&&!hot){rr(440,1180,200,40,18,BLU,10);rr(560,1190,40,110,14,BLU,10)}
 if(!flat&&hot){rr(470,1150,70,40,14,INK,0);rr(560,1150,70,40,14,INK,0);line([[540,1170],[560,1170]],INK,8)}
 at(540,1620,1,0,()=>{rr(-290,-60,580,120,26,WHT,12);txt(flat?"SAME. EVERY. DAY.":hot?"SUMMER!":"WINTER!",0,4,flat?60:76,INK,null)})},
// 7: the series ending: Earth stares at the empty spot, then back into frame 1
(u,d,g)=>{const w=d-.55;bg("#2B2170");stars(50,u,40);
 c.setLineDash([24,22]);c.beginPath();c.arc(760,1000,110,0,2*P);c.strokeStyle="rgba(255,255,255,.5)";c.lineWidth=10;c.stroke();c.setLineDash([]);
 at(400,1250,.6,0,()=>planet(u*.5,{dx:.8,dy:-.6,m:u<.5?.6:1.2}));
 at(540,460,eb(pr(u,.05,.25)),0,()=>{eye(-250,0,128,.6,.6,24);eye(0,0,128,.6,.6,24);txt("PS",285,4,300,WHT)});txt("PLANET OOPS",540,1700,104,WHT);
 const q=pr(u,w,d-.08);if(q>0){c.save();c.beginPath();c.arc(540,820,Math.max(1,ei(q)*1500),0,2*P);c.clip();S[0](u-d,1,g);c.restore();if(q<1){c.beginPath();c.arc(540,820,Math.max(1,ei(q)*1500),0,2*P);sh(null,22)}}}
];
