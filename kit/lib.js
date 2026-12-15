// Planet Oops drawing library. Canvas 1080x1920. Characters: planet, guy, car, house, palm, tower, cloud.

const c=document.getElementById('c').getContext('2d'),W=1080,H=1920,P=Math.PI,
INK="#17153B",YEL="#FFC933",BLU="#3D6BFF",MINT="#5CE0B0",HOT="#FF5B3A",WHT="#FFFFFF",SKY="#BFE6FF";
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),pr=(t,a,b)=>cl((t-a)/(b-a)),eo=x=>1-Math.pow(1-x,3),ei=x=>x*x*x,eb=x=>{const k=1.9;return 1+(k+1)*Math.pow(x-1,3)+k*Math.pow(x-1,2)},lerp=(a,b,k)=>a+(b-a)*k;
const R=n=>{const x=Math.sin(n*127.1+3.3)*43758.5453;return x-Math.floor(x)};
function at(x,y,s,r,f){c.save();c.translate(x,y);c.rotate(r||0);if(Array.isArray(s))c.scale(s[0],s[1]);else c.scale(s,s);f();c.restore()}
function sh(fill,lw=14){c.lineJoin=c.lineCap="round";if(fill){c.fillStyle=fill;c.fill()}if(lw){c.strokeStyle=INK;c.lineWidth=lw;c.stroke()}}
const circ=(x,y,r,f,l)=>{c.beginPath();c.arc(x,y,r,0,2*P);sh(f,l)},el=(x,y,a,b,f,l)=>{c.beginPath();c.ellipse(x,y,a,b,0,0,2*P);sh(f,l)},rr=(x,y,w,h,r,f,l)=>{c.beginPath();c.roundRect(x,y,w,h,r);sh(f,l)},poly=(p,f,l)=>{c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath();sh(f,l)},line=(p,col,w)=>{c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.lineJoin=c.lineCap="round";c.strokeStyle=col;c.lineWidth=w;c.stroke()};
function bg(f){c.fillStyle=f;c.fillRect(-200,-200,W+400,H+400)}
function txt(s,x,y,z,f=WHT,st=INK,w=.2,al="center"){c.font=z+"px L";c.textAlign=al;c.textBaseline="middle";c.lineJoin="round";if(st){c.strokeStyle=st;c.lineWidth=z*w;c.strokeText(s,x,y)}c.fillStyle=f;c.fillText(s,x,y)}
function eye(x,y,r,dx,dy,lw=20){circ(x,y,r,WHT,lw);circ(x+dx*r*.4,y+dy*r*.4,r*.44,INK,0);circ(x+dx*r*.4+r*.15,y+dy*r*.4-r*.17,r*.13,WHT,0)}
const Z=[[62,-293],[84,-206],[136,-226],[158,-142],[216,-160],[236,-92],[285,-93]],A0=Math.atan2(-293,62),A1=Math.atan2(-93,285);
function shape(big){c.beginPath();c.arc(0,0,300,A0,A1,big);for(let i=5;i>=0;i--)c.lineTo(...Z[i]);c.closePath()}
const BL=[[0,-.5,.6,.5],[1.5,.25,.75,.45],[2.9,-.3,.55,.6],[4.1,.45,.7,.35],[5.2,-.2,.6,.42]];
function lands(rot){for(const[l,la,w,h]of BL){const a=l+rot,k=Math.cos(a);if(k<.05)continue;const x=300*Math.sin(a)*Math.cos(la),y=300*Math.sin(la);c.fillStyle=MINT;c.beginPath();for(let i=0;i<=16;i++){const q=i/16*2*P,m=1+.18*Math.sin(q*3+l*5);const px=x+Math.cos(q)*w*260*k*m*.8,py=y+Math.sin(q)*h*240*m;i?c.lineTo(px,py):c.moveTo(px,py)}c.fill()}}
function planet(rot,o={}){const b=o.br||0;
 const draw=(big,hot)=>{shape(big);c.save();c.clip();c.fillStyle=BLU;c.fillRect(-320,-320,640,640);lands(rot);if(b>0)line(Z,HOT,64);c.restore();shape(big);sh(null,22)};
 if(b>0){draw(true);at(52*b,-56*b,1,0,()=>draw(false))}else{c.save();c.beginPath();c.arc(0,0,300,0,2*P);c.clip();c.fillStyle=BLU;c.fillRect(-320,-320,640,640);lands(rot);c.restore();c.beginPath();c.arc(0,0,300,0,2*P);sh(null,22)}
 const dx=o.dx??.6,dy=o.dy??-.6;eye(-108,-8,94,dx,dy);eye(86,-8,94,dx,dy);
 const m=o.m??1;if(m>.15){el(-11,160,42*(.6+.4*m),50*m,INK,0);el(-11,160+22*m,24,20*m,HOT,0)}else{c.beginPath();c.arc(-11,130,44,.2,P-.2);sh(null,16)}}
function guy(x,y,s,r,o={}){at(x,y,s,r,()=>{const f=o.fl||0,w=Math.sin((o.t||0)*26)*f;
 line([[-28,70],[-34-40*f+w*14,125-20*f]],INK,18);line([[28,70],[34-60*f-w*14,125-10*f]],INK,18);
 line([[-55,0],[-100,(f?-40:40)+w*26]],INK,18);line([[55,0],[100,(f?-60:40)-w*26]],INK,18);
 rr(-62,-100,124,180,62,HOT,14);eye(-24,-42,27,o.dx??.2,o.dy??0,9);eye(26,-42,27,o.dx??.2,o.dy??0,9);
 if(o.o)el(2,14,15,21*o.o,INK,0);else{c.beginPath();c.arc(1,0,18,.3,P-.3);sh(null,9)}})}
function palm(x,y,s,b){at(x,y,s,0,()=>{c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(10,-180,b*150,-330);c.strokeStyle=INK;c.lineWidth=52;c.lineCap="round";c.stroke();c.strokeStyle="#C98A4B";c.lineWidth=28;c.stroke();
 at(b*150,-330,1,b*.5,()=>{for(const a of[-2.75,-2.1,-1.1,-.4,.15,3.0]){at(0,0,1,a,()=>{c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(90,-62,180,12);c.quadraticCurveTo(80,20,0,0);sh("#2DB787",12)})}})})}
function house(x,y,s,r=0){at(x,y,s,r,()=>{rr(-100,-150,200,150,6,WHT,14);poly([[-130,-145],[0,-255],[130,-145]],HOT,14);rr(-28,-85,56,85,6,BLU,12);})}
function car(x,y,s,r){at(x,y,s,r,()=>{c.beginPath();c.moveTo(-70,-60);c.lineTo(-45,-115);c.lineTo(50,-115);c.lineTo(85,-60);c.closePath();sh(SKY,14);rr(-140,-68,280,66,26,YEL,14);circ(-78,0,32,INK,0);circ(80,0,32,INK,0);circ(-78,0,12,WHT,0);circ(80,0,12,WHT,0)})}
function tower(x,y,w,h,f,r=0){at(x,y,1,r,()=>{rr(-w/2,-h,w,h+40,8,f,14);c.fillStyle=INK;for(let i=0;i<Math.floor(h/80)-1;i++)for(let j=0;j<2;j++)c.fillRect(-w/2+w*.2+j*w*.36,-h+46+i*80,w*.22,38)})}
function streaks(t,n,y0,y1,col,sp){for(let i=0;i<n;i++){const y=lerp(y0,y1,R(i)),l=140+R(i+50)*260,x=((R(i+9)*1600+t*sp*(.7+R(i+3)*.6))%1800)-400;line([[x,y],[x+l,y]],col,8+R(i+7)*8)}}
function cloud(x,y,s){at(x,y,s,0,()=>{c.beginPath();c.arc(-70,0,50,P*.5,P*1.5);c.arc(-15,-45,62,P*1.05,P*1.8);c.arc(68,-8,52,P*1.4,P*.5);c.closePath();sh(WHT,12)})}
function cap(t){for(const[a,b,s]of CAP)if(t>=a&&t<b){const z=lerp(.82,1,eb(pr(t,a,a+.13)));c.font="112px L";const ws=s.split(" ");let L=[""];for(const w of ws){const n=(L.at(-1)+" "+w).trim();if(c.measureText(n).width>900)L.push(w);else L[L.length-1]=n}at(540,400,z,0,()=>L.forEach((l,i)=>txt(l,0,(i-(L.length-1)/2)*122,112,HILITE.test(l)?YEL:WHT,INK,.24)))}}

window.draw=t=>{c.setTransform(1,0,0,1,0,0);let i=S.length-1;while(i>0&&t<SC[i])i--;S[i](t-SC[i],SC[i+1]-SC[i],t);cap(t)};
window.shot=t=>{draw(t);return c.canvas.toDataURL("image/jpeg",.93).slice(23)};
