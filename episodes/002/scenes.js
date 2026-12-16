// One function per spoken line: (u = seconds since the scene began, d = scene length, t = global time)
const HILITE=/MOVING CAR|YOU ROLL|SAME SPEED|11TH|3RD|NEVER|67,000|BRAKES/;
const NIGHT="#2B1E66",PINK="#FF7FA6",ROAD="#3A3768",GRY="#8E8BC4";
// open-top car, nose to the right. o.g = passenger, o.belt, o.door 0..1
function ride(x,y,s,r,t,o={}){at(x,y,s,r,()=>{
 line([[96,-100],[62,-178]],INK,24);line([[96,-100],[62,-178]],SKY,10);
 rr(-96,-150,46,90,16,"#C93A22",12);
 if(o.g){guy(-12,-112,.72,0,{dx:o.dx??.5,dy:o.dy??0,o:o.o,t});if(o.belt>0){const k=o.belt;line([[-60,-128],[lerp(-60,34,k),lerp(-128,-86,k)]],INK,20);line([[-60,-128],[lerp(-60,34,k),lerp(-128,-86,k)]],YEL,9)}}
 c.beginPath();c.moveTo(-178,-96);c.quadraticCurveTo(-120,-108,-92,-92);c.lineTo(88,-92);c.quadraticCurveTo(170,-92,188,-44);c.lineTo(188,-8);c.lineTo(-184,-8);c.closePath();sh(o.col||YEL,14);
 circ(172,-58,13,WHT,8);c.fillStyle=HOT;c.fillRect(-176,-74,16,28);
 line([[-60,-80],[-60,-18],[46,-18],[60,-80]],INK,8);line([[-44,-60],[-18,-60]],INK,10);
 for(const X of[-108,112])at(X,-4,1,(o.still?0:t*22),()=>{circ(0,0,42,INK,0);circ(0,0,20,WHT,0);line([[-18,0],[18,0]],INK,8);line([[0,-18],[0,18]],INK,8)})})}
function road(t,sp,y0=1480){c.fillStyle=ROAD;c.fillRect(-200,y0,1500,900);line([[-200,y0],[1300,y0]],INK,16);const o=(t*sp)%300;for(let i=-1;i<6;i++)rr(i*300-o,y0+150,160,30,12,YEL,0)}
function skyline(t,sp,y0,col,n,seed){for(let i=0;i<n;i++){const w=1500+n*20,x=((i*(w/n)-t*sp)%w+w)%w-220,h=220+R(i+seed)*380;c.fillStyle=col;c.fillRect(x,y0-h,w/n*.82,h);c.fillStyle="rgba(255,201,51,.65)";for(let j=0;j<h/90-1;j++)if(R(i*7+j+seed)>.4)c.fillRect(x+30+(j%2)*50,y0-h+40+j*80,28,36)}}
function badge(x,y,s,a,b,col=YEL){at(x,y,s,0,()=>{rr(-170,-62,340,124,36,INK,0);txt(a,b?-48:0,0,92,col,null);if(b)txt(b,98,12,44,WHT,null)})}
function block(x,y,w,n,fh,f,hi){rr(x,y-n*fh,w,n*fh,6,f,14);for(let i=0;i<n;i++){if(i)line([[x,y-i*fh],[x+w,y-i*fh]],INK,6);for(let j=0;j<3;j++){c.fillStyle=i===n-1&&hi?YEL:INK;c.fillRect(x+w*(.13+j*.29),y-(i+.78)*fh,w*.16,fh*.52)}}}
function pixel(n){const C=c.canvas;const q=pixel.q||(pixel.q=document.createElement("canvas"));q.width=Math.round(W/n);q.height=Math.round(H/n);const k=q.getContext("2d");k.drawImage(C,0,0,q.width,q.height);c.save();c.setTransform(1,0,0,1,0,0);c.imageSmoothingEnabled=false;c.drawImage(q,0,0,q.width*n,q.height*n);c.restore()}
function stars(n,t,sp){for(let i=0;i<n;i++){const x=((R(i)*1200-t*sp*(.4+R(i+9)))%1200+1200)%1200-60;circ(x,R(i+40)*1920,3+R(i+5)*6,i%5?"#8F86E0":YEL,0)}}
const S=[
// 0: the leap, already in the air on frame 1
(u,d,g)=>{bg(PINK);circ(760,900,230,YEL,0);skyline(u,160,1480,"#A93B86",9,3);skyline(u,420,1480,NIGHT,7,20);road(u,1900);
 ride(410+Math.sin(u*30)*3+u*26,1600+Math.sin(u*41)*4,1.75,-.02,u,{});
 const q=pr(u,-.35,d*1.02),x=lerp(420,860,q),y=1290-Math.sin(q*P*.94)*430+q*60;
 for(let i=1;i<4;i++){const k=Math.max(0,q-i*.06);c.globalAlpha=.16;circ(lerp(420,860,k),1290-Math.sin(k*P*.94)*430+k*60,70-i*10,WHT,0);c.globalAlpha=1}
 guy(x,y,1.55,-.5+q*3.1,{fl:1,t:u,o:1,dx:.5,dy:.5});streaks(u,9,700,1420,WHT,-3600)},
// 1: our own chunky "video game"
(u,d,g)=>{bg("#49C6FF");cloud(200-u*40,880,1.1);cloud(860-u*60,820,.9);
 for(let i=0;i<9;i++){const x=((i*190-u*330)%1710+1710)%1710-250;rr(x,1180-R(i)*160,150,400,0,i%2?"#7B6BFF":"#FF8FB5",12)}
 c.fillStyle="#37C77F";c.fillRect(-100,1480,1300,600);c.fillStyle="#8C5A32";c.fillRect(-100,1590,1300,600);for(let i=-1;i<10;i++){const x=i*160-(u*700)%160;c.fillStyle="#6E4426";c.fillRect(x,1650+((i+20)%2)*90,70,40)}
 const a=d*.5;if(u<a)guy(lerp(180,560,pr(u,0,a)),1370,1.5,u*15,{o:0,t:u});
 else{const v=u-a;guy(560+v*190,1285-Math.abs(Math.sin(v*13))*46,1.5,.14,{fl:1,t:v*.55,dx:.8})}
 for(let i=0;i<3;i++){const x=690+i*170-(u*260);if(x>120&&x<1080)circ(x,1120+Math.sin(u*8+i)*16,40,YEL,14)}
 pixel(12);for(let i=0;i<3;i++)at(150+i*120,640,1,0,()=>{poly([[-36,-24],[-12,-36],[0,-18],[12,-36],[36,-24],[36,0],[0,38],[-36,0]],HOT,10)});txt("+"+Math.floor(u*8)*100,840,640,90,YEL,INK)},
// 2: same speed, car and person; the road has none
(u,d,g)=>{bg(SKY);skyline(u,260,1430,"#8FB7F5",8,11);road(u,2300,1430);streaks(u,8,900,1400,WHT,-3800);
 ride(300,1560+Math.sin(u*37)*4,1.45,0,u,{});const q=eo(pr(u,0,d*.45));
 const gx=lerp(300,760,q),gy=1290-Math.sin(q*P)*260-q*60+Math.sin(u*9)*10;guy(gx,gy,1.35,lerp(0,.35,q)+Math.sin(u*7)*.06,{fl:1,t:u,o:1,dx:.2,dy:.9});
 const z=eb(pr(u,d*.3,d*.3+.25));if(z>0){if(z>.8)line([[300,1180],[300,1260]],INK,14);badge(300,1120,z,"60","MPH")}
 const y=eb(pr(u,d*.55,d*.55+.25));if(y>0){if(y>.8)line([[760,960],[760,1060]],INK,14);badge(760,900,y*1.12,"60","MPH",HOT)}
 const r=eb(pr(u,d*.74,d*.74+.25));if(r>0){at(540,1765,r,0,()=>{rr(-300,-66,600,132,36,WHT,14);txt("ROAD: 0 MPH",0,2,84,INK,null)})}},
// 3: eleven floors
(u,d,g)=>{bg("#FFB27A");circ(150,760,100,YEL,14);cloud(940-u*14,1060,.8);c.fillStyle=ROAD;c.fillRect(-100,1690,1300,400);line([[-100,1690],[1200,1690]],INK,16);
 const n=11,fh=88,k=pr(u,.05,d*.38),m=Math.max(1,Math.ceil(k*n));block(150,1690,420,m,fh,BLU,m===n);
 const top=1690-n*fh,e=d*.62;
 if(m>0){line([[640,1680],[640,1690-m*fh+6]],INK,14);line([[612,1690-m*fh+6],[668,1690-m*fh+6]],INK,14);line([[612,1680],[668,1680]],INK,14)}
 const f=ei(pr(u,e,d+.1))*.6+Math.pow(pr(u,e,d+.1),2)*.4;
 if(k>=1){if(u<e)ride(360+Math.sin(u*40)*3,top-45,.85,0,0,{g:1,belt:1,still:1,o:1,dx:.9,dy:.6});else{const q=pr(u,e,e+.45),x=lerp(360,800,q),y=q<1?top-45-Math.sin(q*P)*60:lerp(top-45,1560,f);if(q>=1)for(const j of[-110,0,110])line([[x+j,y-230],[x+j,y-340]],WHT,12);ride(x,y,.85,q*.35+f*1.0,u,{g:1,belt:1,o:1,dx:.5,dy:.9})}}
 
 at(540,1800,eb(pr(u,0,.25)),0,()=>{rr(-330,-80,660,160,40,INK,0);txt(m+(m>1?" FLOORS":" FLOOR"),0,2,112,YEL,null)})},
// 4: three floors, then the right answer
(u,d,g)=>{const s=d*.6;if(u<s){bg(MINT);cloud(250+u*30,700,.9);c.fillStyle=ROAD;c.fillRect(-100,1690,1300,400);line([[-100,1690],[1200,1690]],INK,16);
 at(0,0,1,0,()=>{block(590,1690,400,3,190,PINK,true)});ride(790+Math.sin(u*34)*3,1078,.85,0,0,{g:1,belt:1,still:1,o:1,dx:.7,dy:.8});
 at(300,1420,1.0,0,()=>{circ(0,0,220,WHT,20);for(let i=0;i<=8;i++){const a=P*.8+i/8*P*1.4;line([[Math.cos(a)*165,Math.sin(a)*165],[Math.cos(a)*190,Math.sin(a)*190]],INK,12)}const v=lerp(1,.5,eb(pr(u,.1,.6))),a=P*.8+v*P*1.05;line([[0,0],[Math.cos(a)*140,Math.sin(a)*140]],HOT,24);circ(0,0,26,INK,0);txt(String(Math.round(60*v)),0,118,104,INK,null)});
 txt("MPH",300,1740,70,WHT,INK)}
 else{const v=u-s;bg(BLU);for(let i=0;i<12;i++)at(540,1250,1,i/12*2*P+v*.5,()=>poly([[0,0],[1500,-190],[1500,190]],i%2?"#5B84FF":BLU,0));road(0,0,1560);ride(500,1690,2.35,0,0,{g:1,still:1,belt:eo(pr(v,.12,.32)),dx:.2});
 if(v>.3){at(820,980,eb(pr(v,.3,.5)),.12,()=>{poly([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15].map(i=>{const r=i%2?118:175,a=i/16*2*P;return[Math.cos(a)*r,Math.sin(a)*r*.8]}),YEL,14);txt("CLICK!",0,2,78,INK,null)})}}},
// 5: the camera pulls back: the road is on the planet
(u,d,g)=>{bg(NIGHT);stars(60,u,60);const k=eo(pr(u,d*.18,d*.8)),z=Math.exp(lerp(Math.log(9),Math.log(1.35),k));
 const cy=1500+(300*z)*1-lerp(0,735,k)+0;at(540,cy,z,0,()=>{planet(-u*.9,{dx:lerp(0,.1,k),dy:-.9,m:.15});});
 ride(540,cy-300*z-lerp(50,16,k),lerp(1.6,.62,k),0,u,{g:1,belt:1,dx:k>.6?0:.5,dy:k>.6?.9:0,o:k>.6?1:0})},
// 6: the lap around the Sun
(u,d,g)=>{bg("#1B1450");stars(50,u,40);const cx=540,cy=1190;
 c.beginPath();c.ellipse(cx,cy,400,400,0,0,2*P);c.setLineDash([26,34]);c.strokeStyle="#6C61C9";c.lineWidth=12;c.stroke();c.setLineDash([]);
 for(let i=0;i<14;i++)at(cx,cy,1,i/14*2*P+u*.5,()=>poly([[165,-30],[240+Math.sin(u*9+i)*14,0],[165,30]],HOT,10));circ(cx,cy,175,YEL,18);
 el(cx-58,cy-12,15,24,INK,0);el(cx+58,cy-12,15,24,INK,0);c.beginPath();c.arc(cx,cy+22,50,.25,P-.25);sh(null,14);
 const a=-2.3+u*2.5;for(let i=14;i>0;i--){const b=a-i*.075;c.globalAlpha=(1-i/15)*.8;circ(cx+Math.cos(b)*400,cy+Math.sin(b)*400,88-i*5,i%2?HOT:WHT,0)}c.globalAlpha=1;
 at(cx+Math.cos(a)*400,cy+Math.sin(a)*400,.38,a+P/2,()=>{guy(0,-400,1.15,-.5,{fl:1,t:u,o:1});planet(u*4,{dx:.8,dy:0,m:.8})});
 at(540,1735,eb(pr(u,.1,.4)),0,()=>{rr(-410,-95,820,190,46,INK,0);txt(Math.round(67000*eo(pr(u,.2,d*.75))/100)*100>=67000?"67,000":(Math.round(670*eo(pr(u,.2,d*.75)))*100).toLocaleString("en-US"),-85,0,150,YEL,null);txt("MPH",285,20,74,WHT,null)})},
// 7: the button nobody should touch
(u,d,g)=>{const h=d*.8,hit=u>=h,k=hit?Math.exp(-(u-h)*6)*34:0;at(Math.sin(u*95)*k,Math.cos(u*83)*k,1,0,()=>{bg(hit?HOT:"#3F2F9C");stars(hit?0:40,u,hit?0:420);if(hit)streaks(u-h,14,600,1800,WHT,3800);
 at(700,900+Math.sin(u*3)*8,.8,hit?.22:0,()=>planet(u*(hit?0:3),{dx:-.7,dy:.8,m:hit?1.2:.15+pr(u,d*.45,d*.6)*.5}));
 const p=hit?46:0;rr(270,1440+p,540,170,50,hit?"#B8200A":"#FF3B2A",18);rr(170,1560,740,330,50,GRY,18);txt("BRAKES",540,1720,150,WHT,INK);
 const b=d*.5;let x=lerp(-80,240,pr(u,0,b)),y=1440-Math.abs(Math.sin(u*12))*30;if(u>b){const q=pr(u,b,h);x=lerp(240,540,q);y=lerp(1440,1330+p,q)-Math.sin(q*P)*250;if(hit)y=1330+p}
 guy(x,y,1.05,u>b&&!hit?Math.sin(pr(u,b,h)*P)*.25:0,{dx:hit?.5:.7,dy:hit?-.9:.5,o:hit?1:0,fl:u>b&&!hit?1:0,t:u})})},
// 8: the series ending
(u,d,g)=>{bg(YEL);c.beginPath();c.arc(540,3150,1500,0,2*P);sh(BLU,20);c.save();c.beginPath();c.arc(540,3150,1490,0,2*P);c.clip();c.fillStyle=MINT;c.beginPath();c.ellipse(160,1860,260,150,-.2,0,2*P);c.fill();c.beginPath();c.ellipse(980,1840,220,130,.3,0,2*P);c.fill();c.restore();
 at(540,1010+Math.sin(u*4)*8,1.0,Math.sin(u*9)*.07*Math.exp(-u*1.2),()=>planet(4.2,{dx:Math.cos(u*9)*.8,dy:Math.sin(u*9)*.8,m:.8}));
 at(540,470,eb(pr(u,0,.22)),0,()=>{eye(-250,0,128,.6,-.6,24);eye(0,0,128,.6,-.6,24);txt("PS",285,4,300,INK,null)});
 txt("PLANET OOPS",540,1490,92,INK,null);
 const q=pr(u,0,d);ride(lerp(-250,1500,q),1330-Math.sin(q*P)*620,.85,q*7,u,{});guy(lerp(-60,1300,Math.min(1,q*1.25)),1250-Math.sin(Math.min(1,q*1.25)*P)*420,.9,q*9,{fl:1,t:u,o:1})}
];
