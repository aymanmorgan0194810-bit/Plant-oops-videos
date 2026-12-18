// One function per spoken line: (u = seconds since the scene began, d = scene length, t = global time)
const HILITE=/JUPITER|100,000|2.5 TIMES|NO GROUND|SODA CAN|ABOUT AN HOUR|LIQUID METAL/;
const NIGHT="#1E1650",CREAM="#F6E2B3",TAN="#E0A866",BRN="#B8713F",RUST="#D0603A",SPOT="#E4472F",CHROME=["#E8EEF6","#B8C4D6","#8E9AB2","#D2DAE6"];
const JB=[CREAM,TAN,CREAM,BRN,TAN,CREAM,RUST,TAN];
const mod=(a,b)=>((a%b)+b)%b;
function man(x,y,s,r,o={}){at(x,y,s,r,()=>{const w=Math.sin((o.t||0)*24)*(o.w??1);
 line([[-28,70],[-46+w*16,128]],INK,18);line([[28,70],[46+w*16,128]],INK,18);
 line([[-55,0],[-104,(o.la??-66)+w*20]],INK,18);line([[55,0],[104,(o.ra??-66)-w*20]],INK,18);
 rr(-62,-100,124,180,62,o.col||HOT,14);if(o.shine){c.save();c.globalAlpha=.8;rr(-40,-80,22,110,11,WHT,0);c.restore()}
 eye(-24,-42,27,o.dx??0,o.dy??0,9);eye(26,-42,27,o.dx??0,o.dy??0,9);
 if(o.o)el(2,16,16,21*o.o,INK,0);else{c.beginPath();c.arc(1,4,20,.25,P-.25);sh(null,9)}})}
function pill(y,z,a,b){at(540,y,z,0,()=>{rr(-330,-82,660,164,48,INK,0);txt(a,b?-82:0,2,122,YEL,null);if(b)txt(b,222,14,60,WHT,null)})}
function stars(n,t,sp){for(let i=0;i<n;i++)circ(R(i)*1080,mod(R(i+40)*2000-t*sp*(.5+R(i+9)),2000)-40,3+R(i+5)*6,i%5?"#8F86E0":YEL,0)}
// Jupiter as a face: banded ball, Great Red Spot as its mouth
function jup(x,y,r,o={}){at(x,y,1,0,()=>{c.save();c.beginPath();c.arc(0,0,r,0,2*P);c.clip();const n=JB.length,off=o.off||0;
  for(let i=-1;i<=n;i++){c.fillStyle=JB[mod(i,n)];const y0=-r+i*2*r/n;c.beginPath();c.moveTo(-r-20,y0);for(let xx=-r-20;xx<=r+20;xx+=40)c.lineTo(xx,y0+Math.sin(xx*.01+i*1.7+off)*r*.03);c.lineTo(r+20,y0+2*r/n+30);c.lineTo(-r-20,y0+2*r/n+30);c.closePath();c.fill()}
  c.restore();c.beginPath();c.arc(0,0,r,0,2*P);sh(null,Math.max(14,r*.04));
  const e=r*.2,dx=o.dx??0,dy=o.dy??-.8;eye(-r*.33,-r*.22,e,dx,dy,Math.max(12,r*.04));eye(r*.33,-r*.22,e,dx,dy,Math.max(12,r*.04));
  const m=o.m??.6;el(r*.06,r*.36,r*.24,r*.13*(.5+m),SPOT,Math.max(12,r*.035));el(r*.06,r*.36,r*.13,r*.06*(.4+m),"#9E2A1C",0)})}
// rushing cloud bands: the camera falls with him
function bands(off,pal,back){bg(back);const H0=260;for(let b=Math.floor((off-300)/H0);b<(off+2300)/H0;b++){const y=b*H0-off;c.fillStyle=pal[mod(b,pal.length)];c.beginPath();c.moveTo(-200,y);for(let x=-200;x<=1300;x+=60)c.lineTo(x,y+Math.sin(x*.009+b*2.3)*40);c.lineTo(1300,y+H0+80);c.lineTo(-200,y+H0+80);c.closePath();c.fill();
  for(let j=0;j<2;j++){c.fillStyle="rgba(23,21,59,.12)";c.beginPath();c.ellipse(R(b*3+j)*1080,y+80+R(b+j*7)*120,90+R(b+j)*120,20,0,0,2*P);c.fill()}}}
function rush(u,sp,col,n=9){for(let i=0;i<n;i++){const x=120+R(i+2)*840,y=mod(R(i+30)*2600-u*sp,2600)-400;line([[x,y],[x,y+260]],col,10)}}
function can(x,y,s,q){at(x,y,s,0,()=>{const k=1-q*.45,wob=Math.sin(q*30)*q*14;c.beginPath();c.moveTo(-90*k,-170);c.lineTo(90*k,-170);c.lineTo(90*k+wob,-60);c.lineTo(60*k-wob,0);c.lineTo(90*k+wob,70);c.lineTo(90*k,170);c.lineTo(-90*k,170);c.lineTo(-90*k-wob,70);c.lineTo(-60*k+wob,0);c.lineTo(-90*k-wob,-60);c.closePath();sh(MINT,14);
 rr(-90*k-6,-190,180*k+12,36,14,"#C7CCD8",12);rr(-90*k-6,160,180*k+12,36,14,"#C7CCD8",12);circ(0,-40,34*k,WHT,10);poly([[-16*k,-48],[0,-70],[16*k,-48]],HOT,0)})}
function probe(x,y,s,lit){at(x,y,s,Math.sin(x)*.05,()=>{line([[-150,-300],[0,-60]],INK,6);line([[150,-300],[0,-60]],INK,6);line([[0,-330],[0,-60]],INK,6);
 c.beginPath();c.arc(0,-300,170,P,0);c.lineTo(150,-300);c.quadraticCurveTo(0,-250,-150,-300);c.closePath();sh(WHT,12);for(const a of[-.6,0,.6]){line([[a*170,-300-Math.cos(a)*110],[a*120,-290]],HOT,10)}
 poly([[-110,40],[110,40],[60,-60],[-60,-60]],"#C7CCD8",12);rr(-70,30,140,40,14,YEL,10);line([[30,-60],[60,-130]],INK,8);circ(60,-136,14,lit?HOT:"#555",8);
 eye(-30,-8,22,.4,.2,8);eye(30,-8,22,.4,.2,8)})}
function clock(x,y,z,q){at(x,y,z,0,()=>{circ(0,0,104,WHT,18);const a=-P/2+q*2*P;c.beginPath();c.moveTo(0,0);c.arc(0,0,84,-P/2,a);c.closePath();c.fillStyle=YEL;c.fill();line([[0,0],[Math.cos(a)*74,Math.sin(a)*74]],INK,16);circ(0,0,12,INK,0)})}
const S=[
// 0: frame 1 — already diving at Jupiter, which looks up with its mouth open
(u,d,g)=>{bg(NIGHT);stars(60,u+3,900);const z=lerp(1,1.22,eo(pr(u,0,d)));jup(540,1560-u*40,700*z,{off:u,dy:-.9,dx:Math.sin(u*3)*.3,m:.6+.4*Math.sin(u*9)});
 for(let i=0;i<5;i++){const y=mod(R(i+3)*1900+u*2600,1900);line([[120+R(i)*840,y],[120+R(i)*840,y-180]],"rgba(255,255,255,.5)",8)}
 man(540+Math.sin(u*3.4)*40,960+Math.sin(u*5)*20,1.6,P*.85+Math.sin(u*4)*.3,{t:u,o:1.2,dy:-.9,dx:Math.sin(u*6)*.6})},
// 1: into the cloud tops at 100,000+ mph, glowing like a meteor
(u,d,g)=>{const q=pr(u,0,d*.85);if(u<.5){bg(NIGHT);stars(40,u,800);jup(540,2100-u*900,1700,{off:u,dy:-1,m:1.2})}else bands((u-.5)*4200,JB,CREAM);
 rush(u,5200,WHT,10);const gx=540+Math.sin(u*70)*6,gy=1080;
 for(let i=6;i>0;i--){c.globalAlpha=.25;el(gx,gy-120-i*70,120+i*14,110+i*40,i%2?YEL:HOT,0)}c.globalAlpha=1;el(gx,gy-40,150,180,YEL,0);
 man(gx,gy,1.45,P+Math.sin(u*9)*.06,{t:u,w:1.4,o:1.3,dy:-.9,la:-90,ra:-90});
 pill(1690,eb(pr(u,0,.25)),q>=.98?"100,000+":(Math.round(1000*eo(q))*100).toLocaleString("en-US"),q>=.98?null:"MPH")},
// 2: 2.5 x gravity: arrows pull him down, he stretches; tiny Earth arrow for comparison
(u,d,g)=>{bands(u*3000+900,[TAN,CREAM,BRN,CREAM],TAN);rush(u,4600,"rgba(255,255,255,.7)",7);
 const q=eo(pr(u,.1,.8));
 at(250,900,.32*eb(pr(u,.05,.3)),0,()=>planet(u,{dx:.7,dy:.7,m:0}));
 at(250,1150,eb(pr(u,.2,.4)),0,()=>{poly([[-18,-60],[18,-60],[18,10],[44,10],[0,70],[-44,10],[-18,10]],MINT,10);txt("1x",0,130,80,WHT)});
 man(720,1000+q*40,1.5,0,{t:u,w:.3,la:60+q*40,ra:60+q*40,o:.7,dy:.8,dx:-.3});
 at(720,1260+q*40,eb(pr(u,.4,.6)),0,()=>{const L=80+q*150;poly([[-40,0],[40,0],[40,L],[96,L],[0,L+120],[-96,L],[-40,L]],HOT,13);txt("2.5x",0,L+210,104,YEL)})},
// 3: no ground: he looks down for a floor; a sign falls past
(u,d,g)=>{bands(u*2600+2000,[BRN,TAN,RUST,TAN],BRN);rush(u,3800,"rgba(255,255,255,.6)",6);
 man(380,1000+Math.sin(u*5)*14,1.5,Math.sin(u*3)*.1,{t:u,w:.5,la:40,ra:-130,dx:.5,dy:1,o:0});
 const sy=2200-u*1500;at(730,sy,1,.12+Math.sin(u*4)*.1,()=>{line([[0,0],[0,260]],INK,26);line([[0,0],[0,260]],"#C98A4B",12);rr(-190,-130,380,170,24,WHT,14);txt("GROUND?",0,-46,86,INK,null);line([[-150,-1],[150,-1]],HOT,12)});
 at(730,sy-330,eb(pr(u,.5,.7)),0,()=>{txt("?",-90,0,180,YEL);txt("?",60,-40,140,YEL)})},
// 4: hotter, and squeezed like a soda can
(u,d,g)=>{const q=eo(pr(u,.15,d*.9));bands(u*1800+3000,["#C9542F","#A8452A","#D0603A","#8E3A26"],"#8E3A26");rush(u,2600,"rgba(255,220,180,.5)",6);
 at(130,1100,1,0,()=>{rr(-40,-300,80,520,40,WHT,14);circ(0,260,70,HOT,14);rr(-20,200-420*q,40,40+420*q,20,HOT,0)});
 const sq=1-q*.38;at(470,1080,1,0,()=>man(0,0,[1.5*sq,1.5*(1+q*.18)],0,{t:u,w:.2,la:-20,ra:-20,o:.6+q*.8,dx:0,dy:0}));
 can(820,1110,1.05,q);
 for(const s of[1])for(let i=0;i<3;i++){const x=540+s*(560-q*120)+Math.sin(u*12+i)*8,y=880+i*230;poly([[x,y-22],[x-s*70,y-22],[x-s*70,y-50],[x-s*130,y],[x-s*70,y+50],[x-s*70,y+22],[x,y+22]],YEL,10)}},
// 5: a real probe lasted about an hour (58 minutes of data)
(u,d,g)=>{bands(u*600+4200,["#A8452A","#8E3A26","#B85033","#7C3022"],"#7C3022");
 const q=pr(u,.1,d*.82),lit=q<.98||Math.sin(u*30)>0&&u<d*.9;
 probe(640,1180+u*30,1.05,q<.98);
 if(q<.98)for(let i=0;i<3;i++){const k=mod(u*1.6+i/3,1);c.globalAlpha=1-k;c.beginPath();c.arc(700,1030,60+k*260,-1.2,-.3);c.strokeStyle=YEL;c.lineWidth=14;c.stroke()}c.globalAlpha=1;
 if(q>=.98)at(760,980,eb(pr(u,d*.84,d*.95)),0,()=>txt("zzz",0,0,90,WHT));
 man(230,1250,1.15,.2,{t:u,w:.3,la:40,ra:-140+Math.sin(u*14)*30,dx:1,dy:-.2});
 clock(840,700,eb(pr(u,.05,.3)),q);pill(1690,eb(pr(u,0,.25)),q>=.98?"58 MIN":Math.round(58*q)+" MIN","DATA")},
// 6: deeper, hydrogen turns into liquid metal — he turns shiny
(u,d,g)=>{const q=pr(u,.25,1.2);bands(u*900+6000,CHROME,"#8E9AB2");
 for(let i=0;i<7;i++){const x=120+R(i+4)*840,y=mod(1900-u*(500+R(i)*300)-R(i+8)*1800,2000);at(x,y,1,0,()=>{circ(0,0,46,q>.5?WHT:"#FFE0D0",10);txt("H",0,4,60,INK,null)})}
 c.save();c.globalAlpha=.6;for(let i=0;i<8;i++){const x=mod(R(i)*1300+u*300,1300)-100;line([[x,600],[x+180,1700]],WHT,26)}c.restore();
 const y=lerp(900,1100,eo(pr(u,0,.6)));
 man(540,y+Math.sin(u*3)*16,1.7,Math.sin(u*2)*.12,{t:u,w:.3,la:-40,ra:-40,o:q<1?1:0,dx:Math.sin(u*2),dy:-.3,col:q<.6?HOT:"#C7CFDD",shine:q>=.6});
 if(q>=.6)for(let i=0;i<4;i++){const a=u*3+i*P/2;at(540+Math.cos(a)*230,y+Math.sin(a)*230,.6+.4*Math.sin(u*10+i),a,()=>poly([[0,-40],[10,-10],[40,0],[10,10],[0,40],[-10,10],[-40,0],[-10,-10]],WHT,0))}
 pill(1690,eb(pr(u,.4,.65)),"METAL!")},
// 7: the series ending, then back into space and frame 1 again
(u,d,g)=>{const w=d-.55;bg("#2B2170");stars(50,u,60);
 jup(640,1150,420,{off:u,dx:-.7,dy:-.2,m:u<.4?1.2:.2});
 at(230,760,.42,Math.sin(u*2)*.1,()=>planet(u*.5,{dx:.8,dy:.4,m:u<.5?.6:1}));
 man(lerp(350,560,pr(u,0,w)),lerp(950,1160,pr(u,0,w)),lerp(.5,.1,pr(u,0,w)),u*6,{t:u,o:1});
 at(540,460,eb(pr(u,.05,.25)),0,()=>{eye(-250,0,128,.6,.6,24);eye(0,0,128,.6,.6,24);txt("PS",285,4,300,WHT)});txt("PLANET OOPS",540,1700,104,WHT);
 const q=pr(u,w,d-.08);if(q>0){c.save();c.beginPath();c.arc(560,1160,Math.max(1,ei(q)*1500),0,2*P);c.clip();S[0](u-d,1,g);c.restore();if(q<1){c.beginPath();c.arc(560,1160,Math.max(1,ei(q)*1500),0,2*P);sh(null,22)}}}
];
