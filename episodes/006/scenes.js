// One function per spoken line: (u = seconds since the scene began, d = scene length, t = global time)
const HILITE=/SUN|OUT|8 MINUTES|LIGHTS OUT|DARK|STRAIGHT|FREEZING|CAN'T|BILLION/;
const SPACE="#1B1A4A",GREY="#D9D6E8",GREY2="#A9A4C4",DEAD="#5B577A",ICE="#DFF4FF",ICE2="#9FD6F2",SAND="#F3D38B";
const mod=(a,b)=>((a%b)+b)%b;
function stars(n,t,sp,a=1){c.globalAlpha=a;for(let i=0;i<n;i++){const x=mod(R(i)*1180-t*sp*(.5+R(i+9)),1180)-50;circ(x,R(i+40)*1900,3+R(i+5)*6,i%5?"#8F86E0":YEL,0)}c.globalAlpha=1}
function pill(y,z,a,b,w=330){at(540,y,z,0,()=>{rr(-w,-82,2*w,164,48,INK,0);txt(a,b?-w*.25:0,2,122,YEL,null);if(b)txt(b,w*.67,14,60,WHT,null)})}
// the Sun as a face. o.lit 0..1: 1 = shining, 0 = a dead grey ball. o.shades = sunglasses. o.m = mouth open
function sun(x,y,r,o={}){at(x,y,1,0,()=>{const k=o.lit??1,sp=o.spin||0;
 if(k>.02){c.globalAlpha=k*.35;circ(0,0,r*1.7,"#FFE58A",0);c.globalAlpha=k;for(let i=0;i<12;i++){const a=i*P/6+sp,l=1.42+.08*Math.sin(sp*6+i);line([[Math.cos(a)*r*1.14,Math.sin(a)*r*1.14],[Math.cos(a)*r*l,Math.sin(a)*r*l]],YEL,r*.11)}c.globalAlpha=1}
 const col=k>=1?YEL:`rgb(${[[255,91],[201,87],[51,122]].map(([a,b])=>Math.round(lerp(b,a,k))).join()})`;
 circ(0,0,r,o.col||col,Math.max(12,r*.06));
 const e=r*.2,lw=Math.max(8,r*.04);
 if(o.shut){for(const s of[-1,1]){c.beginPath();c.arc(s*r*.32,-r*.1,e*.8,.2,P-.2);sh(null,lw)}}
 else{eye(-r*.32,-r*.12,e,o.dx??0,o.dy??0,lw);eye(r*.32,-r*.12,e,o.dx??0,o.dy??0,lw)}
 if(o.shades){rr(-r*.62,-r*.3,r*.5,r*.32,r*.1,INK,0);rr(r*.12,-r*.3,r*.5,r*.32,r*.1,INK,0);line([[-r*.14,-r*.2],[r*.14,-r*.2]],INK,lw)}
 const m=o.m??0;if(m>.1){el(0,r*.4,r*.16,r*.14*m,INK,0)}else{c.beginPath();c.arc(0,r*.28,r*.22,.3,P-.3);sh(null,lw)}})}
// a giant wall light switch. on 0..1 = lever position
function sw(x,y,s,on,o={}){at(x,y,s,o.r||0,()=>{rr(-90,-150,180,300,30,WHT,14);circ(0,-118,9,INK,0);circ(0,118,9,INK,0);
 rr(-46,-90,92,180,22,"#C9C6D6",10);const ly=lerp(40,-40,on);rr(-38,ly-48,76,96,18,on>.5?MINT:HOT,10);
 txt(on>.5?"ON":"OFF",0,-190,64,on>.5?MINT:HOT)})}
function moon(x,y,r,k,o={}){at(x,y,1,0,()=>{if(k>.05){c.globalAlpha=k*.3;circ(0,0,r*1.5,WHT,0);c.globalAlpha=1}
 circ(0,0,r,k>.5?GREY:DEAD,Math.max(10,r*.07));for(const[a,b,q]of[[-.5,-.5,.17],[.5,-.45,.12],[.55,.3,.15],[-.55,.35,.1]])circ(a*r,b*r,q*r,k>.5?GREY2:"#4A4668",0);
 eye(-r*.3,-r*.05,r*.22,o.dx??0,o.dy??0,8);eye(r*.3,-r*.05,r*.22,o.dx??0,o.dy??0,8)})}
function chair(x,y,s){at(x,y,s,0,()=>{line([[-90,0],[60,-140]],INK,14);line([[90,0],[-20,-60]],INK,14);poly([[-110,-30],[60,-150],[110,-110],[-60,0]],HOT,12)})}
function flake(x,y,s,r){at(x,y,s,r,()=>{for(let j=0;j<3;j++)line([[-26*Math.cos(j*P/3),-26*Math.sin(j*P/3)],[26*Math.cos(j*P/3),26*Math.sin(j*P/3)]],WHT,8)})}
// frame 1 of the loop: a big Sun flickering like a bad bulb next to a switch, a hand flips it at the end
function opening(u,d){bg(SPACE);stars(50,u+3,60);
 const fl=u<.15?1:(Math.sin(u*41)>.2||u>d-.3?1:.62);const off=pr(u,d-.32,d-.12);
 sun(460,1080,260,{lit:fl*(1-off),spin:u*.6,dx:.5,dy:-.2,m:u>.6?.6:.2});
 at(870,1120,.8,0,()=>sw(0,0,1,1-eo(off)));
 if(off>0&&off<1)at(870,1330,eb(off),0,()=>txt("CLICK",0,0,70,YEL));
 if(u<.12)cap(.13)}
const S=[
// 0: the question, Sun flickers, switch goes OFF at the end
(u,d,g)=>opening(u,d),
// 1: 8 minutes nothing changes — the dead Sun far left, its last light still flying to a sunbathing Earth; timer counts down
(u,d,g)=>{bg(SPACE);stars(40,u,30);const q=pr(u,0,d);
 sun(70,1080,170,{lit:0,dx:.8,dy:0});
 const tail=lerp(240,690,q);c.globalAlpha=.9;rr(tail,1040,760-tail,80,40,YEL,0);c.globalAlpha=1;
 for(let i=0;i<5;i++){const x=tail+mod(u*500+i*120,Math.max(1,760-tail-40));line([[x,1060],[x+40,1060]],WHT,8)}
 at(890,1080,.55,0,()=>{planet(u*.8,{dx:-.2,dy:.2,m:.2});rr(-230,-80,190,110,40,INK,0);rr(30,-80,190,110,40,INK,0);line([[-40,-30],[30,-30]],INK,16)});
 at(890,880,.9,0,()=>{line([[0,0],[0,-40]],"#C98A4B",14);poly([[-110,-40],[0,-110],[110,-40]],MINT,10)});
 const s=Math.max(0,500-Math.floor(q*500*1.05)),mm=Math.floor(s/60),ss=s%60;
 pill(1640,eb(pr(u,.15,.4)),`${mm}:${String(ss).padStart(2,"0")}`,"LEFT")},
// 2: lights out: bright beach, CLICK to black, then the Moon goes dark too
(u,d,g)=>{const out=u>.55,mo=pr(u,1.15,1.3);
 bg(out?"#0A0820":SKY);
 if(!out){sun(820,700,120,{spin:u,dx:-.4,dy:.5,shades:true});cloud(250,760,.9)}
 if(out)stars(60,u,0,.6);moon(240,760,95,out?1-mo:1,{dx:.4,dy:.3});
 c.beginPath();c.moveTo(-50,1400);c.quadraticCurveTo(540,1300,1130,1400);c.lineTo(1130,2000);c.lineTo(-50,2000);c.closePath();sh(SAND,14);
 chair(560,1430,1.1);guy(520,1300,1.2,-.5,{dx:out?.6:0,dy:-.5,o:out?.8:0});
 if(out){c.fillStyle="rgba(6,4,20,.86)";c.fillRect(-200,1000,1480,1200);at(520,1300,1.2,-.5,()=>{eye(-24,-42,27,Math.sin(u*7)*.6,-.3,9);eye(26,-42,27,Math.sin(u*7)*.6,-.3,9)})}
 const ck=pr(u,.55,.85);if(ck>0&&ck<1)at(540,1000,eb(ck)*(1-pr(u,.8,.85)),-.08,()=>txt("CLICK!",0,0,170,YEL));
 if(mo>0)at(240,960,eb(pr(u,1.3,1.5)),0,()=>txt("?",0,0,120,WHT))},
// 3: the orbit is a dashed track, Earth leaves it on a straight line past a road sign
(u,d,g)=>{bg(SPACE);stars(50,u,20);const cx=540,cy=1120,R0=360;
 c.setLineDash([30,26]);c.beginPath();c.arc(cx,cy,R0,0,2*P);c.strokeStyle="rgba(255,255,255,.45)";c.lineWidth=10;c.stroke();c.setLineDash([]);
 sun(cx,cy,120,{lit:0,shut:true});
 const a0=P*1.1,a1=P*.5,brk=.7;let ex,ey;
 if(u<brk){const a=lerp(a0,a1,u/brk);ex=cx+Math.cos(a)*R0;ey=cy+Math.sin(a)*R0}
 else{const vx=Math.sin(a1),vy=-Math.cos(a1),s=(u-brk)*lerp(420,520,pr(u,brk,d));ex=cx+Math.cos(a1)*R0+vx*s;ey=cy+Math.sin(a1)*R0+vy*s;
  c.setLineDash([18,18]);line([[cx+Math.cos(a1)*R0,cy+Math.sin(a1)*R0],[ex,ey]],YEL,10);c.setLineDash([])}
 at(ex,ey,.36,0,()=>planet(u*2,{dx:.6,dy:-.6,m:u>brk?1.1:.3}));
 at(760,1900,eb(pr(u,.9,1.15)),.05,()=>{line([[0,0],[0,-170]],INK,16);poly([[-150,-330],[150,-330],[150,-170],[-150,-170]],YEL,12);txt("NO MORE",0,-280,52,INK,null);txt("ORBIT",0,-215,62,INK,null)})},
// 4: Earth freezes: icicles grow, scarf, teeth chatter, thermometer sinks below FREEZING
(u,d,g)=>{const q=eo(pr(u,.1,d*.8));bg(`rgb(${[lerp(27,40,q),lerp(26,70,q),lerp(74,120,q)].map(Math.round)})`);
 for(let i=0;i<22;i++)flake(R(i)*1080,mod(R(i+20)*1900+u*300,1900),.5+R(i+3)*.6,u+i);
 const sh2=q>.3?Math.sin(u*60)*8*q:0;
 at(470+sh2,1150,.95,0,()=>{planet(u*.3,{dx:0,dy:.3,m:.2});
  c.save();c.beginPath();c.arc(0,0,300,0,2*P);c.clip();c.globalAlpha=q*.75;c.fillStyle=ICE;c.fillRect(-320,-320,640,640);c.restore();c.globalAlpha=1;
  rr(-170,150,340,60,20,WHT,0);for(let i=0;i<5;i++)line([[-150+i*75,155],[-150+i*75,205]],INK,6);
  for(let i=0;i<7;i++){const a=P*.15+i*P*.7/6,l=(40+R(i)*90)*q;const bx=Math.cos(a)*296,by=Math.sin(a)*296;poly([[bx-22,by],[bx+22,by],[bx,by+l]],ICE2,8)}
  if(q>.15){rr(-300,230,600,70,30,HOT,12);rr(150,260,70,170,24,HOT,12)}});
 at(900,1150,1,0,()=>{rr(-46,-380,92,640,46,WHT,14);circ(0,300,80,HOT,14);const top=lerp(-300,160,q);rr(-22,top,44,300-top,20,HOT,0);
  line([[-90,60],[90,60]],BLU,10)});
 at(540,1680,eb(pr(u,1.2,1.45)),0,()=>{rr(-330,-70,660,140,40,INK,0);txt("BELOW FREEZING",0,4,80,ICE2,null)})},
// 5: good news: the Sun bursts back, the switch falls off the wall; 5,000,000,000 years
(u,d,g)=>{const k=eo(pr(u,0,.35));bg(`rgb(${[lerp(27,255,k),lerp(26,224,k),lerp(74,150,k)].map(Math.round)})`);
 const fall=pr(u,1.4,2.2);
 sun(540,1060,lerp(200,270,k),{lit:k,spin:u*1.2,dx:fall>0?.7:0,dy:fall>0?.6:0,m:u>.3&&u<1.2?1:.2,shades:u>2.4});
 at(930,1200+ei(fall)*900,.75,fall*2.2,()=>sw(0,0,1,0));
 if(fall>0)at(940,1050,eb(pr(u,1.6,1.85))*(1-pr(u,2.3,2.5)),.1,()=>txt("NOPE",0,0,90,HOT));
 at(540,1580,eb(pr(u,2.1,2.4)),0,()=>{rr(-430,-115,860,230,48,INK,0);txt("5,000,000,000",0,-28,108,YEL,null);txt("YEARS LEFT",0,62,56,WHT,null)})},
// 6: the series ending, then a circle wipe back into frame 1
(u,d,g)=>{const w=d-.55;bg("#2B2170");stars(50,u,40);
 sun(760,1050,130,{dx:-.6,dy:.4,shades:true,spin:u});
 at(380,1250,.6,0,()=>planet(u*.5,{dx:.8,dy:-.4,m:u<.5?.6:1.2}));
 at(540,460,eb(pr(u,.05,.25)),0,()=>{eye(-250,0,128,.6,.6,24);eye(0,0,128,.6,.6,24);txt("PS",285,4,300,WHT)});txt("PLANET OOPS",540,1700,104,WHT);
 const q=pr(u,w,d-.08);if(q>0){c.save();c.beginPath();c.arc(460,1080,Math.max(1,ei(q)*1500),0,2*P);c.clip();opening(0,SC[1]);c.restore();if(q<1){c.beginPath();c.arc(460,1080,Math.max(1,ei(q)*1500),0,2*P);sh(null,22)}}}
];
