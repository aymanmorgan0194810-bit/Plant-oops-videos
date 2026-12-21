// One function per spoken line: (u = seconds since the scene began, d = scene length, t = global time)
const HILITE=/RINGS|ARCH|THIN LINE|DESTROY|ROCK|COLDER|PLOT TWIST|466|BEFORE/;
const SPACE="#1B1A4A",CORAL="#FF6A55",SAND="#F3D38B",ICE="#DFF4FF",ICE2="#9FD6F2",ROCK="#9A8FA8",ROCK2="#6F6685",BANDS=[["#FFF3D6",560,515],["#E9B872",505,455],["#FFD98F",447,405]];
const mod=(a,b)=>((a%b)+b)%b;
function stars(n,t,sp,a=1){c.globalAlpha=a;for(let i=0;i<n;i++){const x=mod(R(i)*1180-t*sp*(.5+R(i+9)),1180)-50;circ(x,R(i+40)*1900,3+R(i+5)*6,i%5?"#8F86E0":YEL,0)}c.globalAlpha=1}
// half of the ring (front = the half that passes before the planet), in planet units (planet radius 300)
function half(front,u,k=.43){const a=front?0:P,b=front?P:2*P;
 const seg=(o,i,f,l)=>{c.beginPath();c.ellipse(0,0,o,o*k,0,a,b);c.ellipse(0,0,i,i*k,0,b,a,true);c.closePath();sh(f,l)};
 seg(579,385,INK,0);for(const[f,o,i]of BANDS)seg(o,i,f,0);
 for(let j=0;j<34;j++){const q=mod(R(j)*2*P+u*(1.6+R(j+60)*.5),2*P);if((q<P)!==front)continue;const r=412+R(j+20)*140;circ(Math.cos(q)*r,Math.sin(q)*r*k,6+R(j+8)*9,j%3?ROCK2:"#B9783F",0)}}
function ringed(x,y,s,rot,u,o={}){at(x,y,s,rot,()=>{half(false,u,o.k);at(0,0,1,-rot*.7,()=>planet(o.spin??u*.8,o));half(true,u,o.k)})}
function sunF(x,y,r,o={}){at(x,y,1,0,()=>{for(let i=0;i<12;i++){const a=i*P/6+(o.spin||0);line([[Math.cos(a)*r*1.14,Math.sin(a)*r*1.14],[Math.cos(a)*r*1.42,Math.sin(a)*r*1.42]],YEL,r*.13)}circ(0,0,r,YEL,14);eye(-r*.32,-r*.12,r*.2,o.dx??0,o.dy??0,9);eye(r*.32,-r*.12,r*.2,o.dx??0,o.dy??0,9);
 if(o.evil){line([[-r*.6,-r*.48],[-r*.12,-r*.3]],INK,14);line([[r*.6,-r*.48],[r*.12,-r*.3]],INK,14)}c.beginPath();c.arc(0,r*.26,r*.26,.2,P-.2);sh(null,10)})}
function flake(x,y,s,r){at(x,y,s,r,()=>{for(let j=0;j<3;j++)line([[-26*Math.cos(j*P/3),-26*Math.sin(j*P/3)],[26*Math.cos(j*P/3),26*Math.sin(j*P/3)]],WHT,8)})}
function rock(x,y,s,r,col=ROCK){at(x,y,s,r,()=>poly([[-90,-30],[-40,-85],[45,-78],[95,-10],[60,70],[-35,82],[-85,35]],col,12))}
function bubble(x,y,s,a,w,h,z,tail=-1){at(x,y,s,-.03,()=>{poly([[tail*20,h/2-10],[tail*70,h/2+70],[tail*80,h/2-10]],WHT,12);rr(-w/2,-h/2,w,h,40,WHT,12);c.fillStyle=WHT;c.fillRect(Math.min(tail*24,tail*74),h/2-22,50,18);a.forEach((l,i)=>txt(l,0,(i-(a.length-1)/2)*z*1.05+4,z,INK,null))})}
// the ring seen from the ground at middle latitudes: concentric bands from horizon to horizon
function arch(cx,cy,r,w,al,night,q=1){c.save();c.globalAlpha=al;c.lineCap="butt";let o=r;for(const[f,k]of[["#FFF3D6",.32],["#E9B872",.34],["#FFD98F",.26]]){c.beginPath();c.arc(cx,cy,o-w*k/2,P,P+P*q);c.strokeStyle=f;c.lineWidth=w*k;c.stroke();o-=w*(k+.04)}
 if(night){c.globalAlpha=1;c.beginPath();c.arc(cx,cy,r-w/2,P*1.43,P*1.57);c.strokeStyle=SPACE;c.lineWidth=w*1.02;c.stroke()}c.restore()}
function trilo(x,y,s,u,o={}){at(x,y,s,o.r||0,()=>{for(const k of[-1,1])for(let j=0;j<6;j++)line([[k*70,-30+j*32],[k*(125-j*7),-14+j*32+Math.sin(u*16+j)*9]],INK,11);
 line([[-40,-120],[-120,-210]],INK,9);line([[40,-120],[120,-210]],INK,9);
 el(0,60,88,150,"#E08B4A",14);for(let j=0;j<6;j++){c.beginPath();c.arc(0,-36+j*36,82-j*7,.35,P-.35);sh(null,9)}
 c.beginPath();c.arc(0,-40,118,P,2*P);c.quadraticCurveTo(0,20,-118,-40);c.closePath();sh("#F2A65E",14);
 eye(-46,-82,32,o.dx??0,o.dy??-1,9);eye(46,-82,32,o.dx??0,o.dy??-1,9);el(0,-26,16,12,INK,0)})}
// frame 1 of the loop: Earth swinging its new ring like a hula hoop
function opening(u,d){bg(CORAL);for(let i=0;i<12;i++){const a=i*P/6+u*.5;c.fillStyle="rgba(255,255,255,.10)";c.beginPath();c.moveTo(540,1130);c.arc(540,1130,1500,a,a+P/12);c.closePath();c.fill()}
 const w=Math.sin(u*7+.8);ringed(540+w*34,1130+Math.cos(u*14)*14,.86,-.16+w*.2,u*2.2,{dx:w*.8,dy:.25,m:.12,spin:u*1.6});
 for(const k of[-1,1])for(let j=0;j<3;j++){const a=(j-1)*.35+(k>0?0:P),l=mod(u*2.4+j*.2,1);c.globalAlpha=1-l;line([[540+Math.cos(a)*(500+l*30),1480+Math.sin(a)*150],[540+Math.cos(a)*(540+l*40),1480+Math.sin(a)*170]],WHT,14);c.globalAlpha=1}
 if(u<.12)cap(.13)}
const S=[
// 0: the question over the hula hoop
(u,d,g)=>opening(u,d),
// 1: giant arch over a town, the day flips to night and the arch stays
(u,d,g)=>{const n=eo(pr(u,d*.62,d*.72));bg(`rgb(${[lerp(140,27,n),lerp(210,26,n),lerp(255,74,n)].map(Math.round)})`);
 if(n>.5)stars(60,u,8);
 arch(540,1420,790,190,lerp(.92,1,n),n>.5,eo(pr(u,0,.45)));
 if(n<1)at(840,lerp(1000,1500,ei(n)),1,0,()=>sunF(0,0,80,{spin:u,dx:-.7,dy:-.5}));
 if(n<.5){cloud(270,1110,.9)}
 c.beginPath();c.moveTo(-50,1400);c.quadraticCurveTo(540,1290,1130,1400);c.lineTo(1130,2000);c.lineTo(-50,2000);c.closePath();sh(n>.5?"#1D6E63":"#2DB787",14);
 tower(160,1390,150,250,n>.5?"#5A56A8":YEL);tower(300,1370,130,170,n>.5?"#4A4690":HOT);house(860,1385,1.05);
 if(n>.5){c.fillStyle=YEL;c.fillRect(120,1190,34,38);c.fillRect(174,1270,34,38);c.fillRect(260,1250,28,38)}
 guy(570,1400,1.55,Math.sin(u*9)*.03,{dx:Math.sin(u*3)*.5,dy:-1,o:1});
 if(n>.5)at(540,725,eb(pr(n,.5,1)),0,()=>{txt("EARTH'S",0,-28,54,"#C9C2FF",null);txt("SHADOW",0,28,54,"#C9C2FF",null)});
 const f=pr(u,.75,.95);if(f>0&&f<1){c.fillStyle=`rgba(255,255,255,${(1-f)*.7})`;c.fillRect(-200,-200,1480,2400)}
 rr(500,1430,140,86,16,INK,0);circ(570,1473,30,SKY,8)},
// 2: at the equator the ring is edge-on: one thin line, and an unhappy tourist
(u,d,g)=>{bg("#FFB27A");c.fillStyle="#FFD08A";c.fillRect(-50,1080,1180,400);
 const y=lerp(1330,-60,eo(pr(u,.05,.5)));line([[560,1330],[560,y]],"#FFF3D6",12);
 poly([[-50,1330],[1130,1330],[1130,2000],[-50,2000]],SAND,14);palm(170,1380,1.15,-.2);palm(960,1400,1,.2);
 c.setLineDash([46,34]);line([[-40,1700],[1120,1700]],HOT,14);c.setLineDash([]);
 at(260,1700,1,0,()=>{line([[0,0],[0,-150]],INK,16);rr(-170,-240,340,110,20,WHT,12);txt("EQUATOR",0,-182,72,HOT,null)});
 guy(610,1560,1.7,u>1.3?-.05:0,{dx:u>1.3?-.1:-.3,dy:u>1.3?.1:-1,o:0});
 at(610,1560,1.7,u>1.3?-.05:0,()=>{circ(1,14,24,HOT,0);if(u>1.05){c.beginPath();c.arc(1,30,18,P+.3,-.3);sh(null,9)}else el(2,14,13,16,INK,0)});
 const z=eb(pr(u,1.05,1.3));if(z>0)bubble(690,1140,z,["I BOUGHT","A TICKET?!"],430,230,86)},
// 3: an ice cube in the ring meets the Sun and is gone; the rocks do not care
(u,d,g)=>{bg(SPACE);stars(40,u,60);const q=pr(u,.45,d*.52);
 sunF(210,790,lerp(150,175,pr(u,.2,.7)),{spin:u*2,dx:.8,dy:.6,evil:true});
 const by=x=>1500-Math.pow((x-540)/540,2)*150;
 c.beginPath();c.moveTo(-60,by(-60)-60);c.quadraticCurveTo(540,1690,1140,by(1140)-60);c.lineTo(1140,by(1140)+130);c.quadraticCurveTo(540,1880,-60,by(-60)+130);c.closePath();sh("#E9B872",16);
 for(let i=0;i<14;i++){const x=mod(R(i)*1300+u*130,1300)-110;rock(x,by(x)+40+R(i+4)*50,.28+R(i+7)*.25,u*2+i,i%2?ROCK:ROCK2)}
 for(const[x,s,r]of[[200,.95,-.1],[880,1.05,.1]]){const X=x,Y=by(x)-70+Math.sin(u*6+x)*10;rock(X,Y,s,r);at(X,Y,s,0,()=>{if(u>d*.55){rr(-62,-34,54,34,10,INK,0);rr(8,-34,54,34,10,INK,0);line([[-10,-22],[10,-22]],INK,9);c.beginPath();c.arc(0,16,20,.3,P-.3);sh(null,8)}else{eye(-32,-16,22,x<540?.8:-.8,0,7);eye(32,-16,22,x<540?.8:-.8,0,7);el(0,32,10,10,INK,0)}})}
 const s=1-ei(q);
 if(q>0)for(let i=0;i<4;i++)line([[330+i*26,900+i*-22],[lerp(330,480,.9)+i*20,1080+i*-22]],YEL,14);
 if(s>.05)at(545+Math.sin(u*50)*q*10,1370-120*s,1.25*s+.02,Math.sin(u*5)*.06,()=>{rr(-120,-120,240,240,36,ICE,14);line([[-80,-80],[-30,-80]],WHT,16);eye(-46,-16,36,-.7,-.8,10);eye(46,-16,36,-.7,-.8,10);el(0,58,26,14+22*q,INK,0);
  for(let i=0;i<3;i++){const k=mod(u*2+i*.33,1);c.globalAlpha=1-k;el(-80+i*80,130+k*70,12,18,SKY,6);c.globalAlpha=1}});
 for(let i=0;i<5;i++){const k=mod(u*1.1+i*.2,1);if(q>.1&&u<d*.72){c.globalAlpha=(1-k)*.8;circ(500+i*30+Math.sin(k*6+i)*30,1290-k*330,22+k*44,WHT,0);c.globalAlpha=1}}
 const p=pr(u,d*.52,d*.62);if(p>0)at(545,1180,eb(p),-.06,()=>txt("GONE!",0,0,150,ICE2))},
// 4: the ring's shadow slides over a winter garden: even the snowman wants a blanket
(u,d,g)=>{const k=eo(pr(u,.25,1.05));bg("#BFE3FA");
 at(840,760,1,0,()=>sunF(0,0,95,{spin:u,dx:-.4,dy:.5}));
 poly([[-50,1380],[1130,1330],[1130,2000],[-50,2000]],WHT,14);house(200,1400,1.35);poly([[24,1205],[200,1056],[376,1205],[330,1205],[200,1110],[70,1205]],WHT,10);
 at(610,1500,1.15,Math.sin(u*64)*.018*k,()=>{circ(0,60,165,WHT,14);circ(0,-150,118,WHT,14);eye(-42,-170,28,.1,k>.5?-.9:0,8);eye(42,-170,28,.1,k>.5?-.9:0,8);poly([[-6,-138],[96,-116],[-6,-110]],"#FF9A3D",9);
  if(k>.6){c.beginPath();for(let i=0;i<7;i++)i?c.lineTo(-45+i*15,-76+(i%2?10:0)):c.moveTo(-45,-76);sh(null,8)}else{c.beginPath();c.arc(0,-96,26,.3,P-.3);sh(null,8)}
  rr(-92,-300,184,70,14,INK,0);rr(-130,-240,260,24,10,INK,0);
  if(k>.55){const b=eb(pr(k,.55,.95));at(0,30,[b,b],0,()=>{rr(-185,-70,370,190,50,HOT,14);for(let i=0;i<4;i++)line([[-130+i*86,-62],[-130+i*86,112]],YEL,14)})}
  else{circ(0,20,11,INK,0);circ(0,80,11,INK,0);line([[-150,10],[-250,-60]],INK,16);line([[150,10],[250,-60]],INK,16)}});
 // the shadow band, broad and slanted
 const y0=lerp(-900,640,k);c.fillStyle="rgba(27,26,90,.50)";c.beginPath();c.moveTo(-60,y0+120);c.lineTo(1140,y0);c.lineTo(1140,y0+1500);c.lineTo(-60,y0+1620);c.closePath();c.fill();
 for(let i=0;i<24;i++)flake(R(i)*1080,mod(R(i+20)*1900+u*340,1900),.45+R(i+3)*.6,u+i);
 at(860,1090,eb(pr(u,1.35,1.6)),.06,()=>txt("BRRR!",0,0,130,ICE2))},
// 5: plot twist: Earth pulls out an old photo of itself, with a ring
(u,d,g)=>{bg("#5B3FD6");for(let i=0;i<10;i++){const a=i*P/5-u*.4;c.fillStyle="rgba(255,255,255,.07)";c.beginPath();c.moveTo(540,1150);c.arc(540,1150,1500,a,a+P/10);c.closePath();c.fill()}
 const k=eb(pr(u,.75,1.1));
 at(lerp(540,290,eo(pr(u,.6,.95))),lerp(1300,1500,pr(u,.6,.95)),lerp(.95,.78,pr(u,.6,.95)),Math.sin(u*5)*.05,()=>{planet(u*.7,{dx:.8,dy:-.6,m:u<.7?.2:.05});if(u>1){c.globalAlpha=.8;el(-190,90,44,24,"#FF8FA3",0);el(168,90,44,24,"#FF8FA3",0);c.globalAlpha=1}});
 if(k>0)at(690,945,k,.09+Math.sin(u*4)*.02,()=>{rr(-300,-320,600,690,18,WHT,16);c.save();c.beginPath();c.rect(-256,-276,512,470);c.clip();c.fillStyle="#C99A66";c.fillRect(-256,-276,512,470);ringed(0,-40,.42,-.25,u*.8,{dx:.1,dy:-.1,m:0,spin:2.4});c.fillStyle="rgba(150,90,30,.22)";c.fillRect(-256,-276,512,470);c.restore();
  c.strokeStyle=INK;c.lineWidth=12;c.strokeRect(-256,-276,512,470);txt("ME, YOUNGER",0,284,80,INK,null)});
 const f=pr(u,.75,1);if(f>0&&f<1){c.fillStyle=`rgba(255,255,255,${(1-f)*.75})`;c.fillRect(-200,-200,1480,2400)}},
// 6: trilobites on an ancient beach look up at the ring
(u,d,g)=>{bg("#123A5E");stars(50,u,6);arch(540,1330,720,150,1,false);
 const f=pr(mod(u*1.1,1),0,.8);line([[lerp(1000,640,f),lerp(620,900,f)],[lerp(1000,640,f)+90,lerp(620,900,f)-70]],YEL,16);circ(lerp(1000,640,f),lerp(620,900,f),20,HOT,8);
 c.fillStyle="#2B62C9";c.beginPath();c.moveTo(-50,1300);for(let x=-50;x<=1130;x+=30)c.lineTo(x,1290+Math.sin(x*.02+u*4)*14);c.lineTo(1130,2000);c.lineTo(-50,2000);c.closePath();sh(null,14);c.fill();
 poly([[-50,1470],[300,1400],[760,1430],[1130,1380],[1130,2000],[-50,2000]],SAND,14);
 trilo(300,1520,.9,u,{dx:.3,r:.1});trilo(790,1480,.78,u+.5,{dx:-.3,r:-.12});trilo(550,1610,1.1+.02*Math.sin(u*8),u+.2);
 const z=eb(pr(u,.75,1));if(z>0)bubble(560,1130,z,["NICE RING!"],470,140,92)},
// 7: the series ending: the ring drops like a hula hoop, then a circle wipe back into frame 1
(u,d,g)=>{const w=d-.55;bg("#2B2170");stars(50,u,40);const f=pr(u,.25,.7),dr=ei(f);
 at(540,1190,.66,0,()=>{at(0,dr*330,1,Math.sin(u*20)*.1*(1-f)+f*.06,()=>half(false,u*2,.43));planet(u*.5,{dx:0,dy:f>.3?1:.2,m:f>.5?1.2:.1});at(0,dr*330,1,Math.sin(u*20)*.1*(1-f)+f*.06,()=>half(true,u*2,.43))});
 at(540,460,eb(pr(u,.05,.25)),0,()=>{eye(-250,0,128,.6,.6,24);eye(0,0,128,.6,.6,24);txt("PS",285,4,300,WHT)});txt("PLANET OOPS",540,1700,104,WHT);
 const q=pr(u,w,d-.08);if(q>0){c.save();c.beginPath();c.arc(540,1130,Math.max(1,ei(q)*1500),0,2*P);c.clip();opening(0,SC[1]);c.restore();if(q<1){c.beginPath();c.arc(540,1130,Math.max(1,ei(q)*1500),0,2*P);sh(null,22)}}}
];
