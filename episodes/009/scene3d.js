import {T,S,x,LAST,M,B,sph,box,cyl,add,sun,hemi,sky,light,starf,sprite,GL,ctex,terrain,lerpc,noise,rnd,cl,ss,mix,lp,eb,eyes,limb,mouth,G,gE,gM,lA,rA,Z,lid,pz,mkPizza,V,fl,smoke,sparkle,review,thermo,look,shake,K,ride,door,doorCam,finale,start,pop,tx} from '../../kit/world3d.js';
// Mercury: craters, a black sky, a huge sun. The left side is day, the right side is night.
const CR=[];for(let i=0;i<70;i++){const a=rnd(i)*6.283,d=5+rnd(i+50)*50;CR.push([Math.cos(a)*d,Math.sin(a)*d-6,.7+rnd(i+9)*(d>16?5:1.6)])}
const hf=(X,Z)=>{let h=noise(X*.5,Z*.5)*.12*ss(3,9,Math.hypot(X,Z))+ss(25,70,Math.hypot(X,Z))*5*(noise(X*.08,Z*.08)+.6);for(const[a,b,r]of CR){const d=Math.hypot(X-a,Z-b)/r;if(d<1.5)h+=r*.28*(d<1?-(1-d*d)*.9+.28*d*d:.28*(1-ss(1,1.5,d)))}return h};
const L=(a,b)=>terrain(hf,(X,Z,h)=>lerpc(a,b,.5+.35*noise(X*1.3,Z*1.3)+h*.35),170,300,false);
const day=L('#a86a34','#ffcf86'),night=L('#28306e','#6f86d8');S.add(day,night);const pd=new T.Plane(new T.Vector3(-1,0,0),0),pn=new T.Plane(new T.Vector3(1,0,0),0);
const split=on=>{day.material.clippingPlanes=on?[pd]:[];night.material.clippingPlanes=on?[pn]:[];day.material.needsUpdate=night.material.needsUpdate=true};
const glow=sprite(0xffc860,1,GL,false),disc=add(S,sph,B(0xfff3c4,{fog:false,toneMapped:false}),0,0,0,1);const blue=new T.PointLight(0x5f9cff,0,14,1.2);S.add(blue);
const drops=[];for(let i=0;i<14;i++)drops.push(add(S,sph,M(0x8fe4ff,{roughness:.1,emissive:0x2a90c0,emissiveIntensity:.5}),0,0,0,.05));
const ic=M(0xcdf0ff,{roughness:.08,emissive:0x4a90d0,emissiveIntensity:.35}),ices=[];for(let i=0;i<7;i++){const o=add(G,new T.ConeGeometry(.055,.3+.16*rnd(i),10),ic,-.45+i*.15,1.72,.62-Math.abs(i-3)*.05);o.rotation.x=Math.PI;ices.push(o)}
const breath=[];for(let i=0;i<8;i++)breath.push(sprite(0xe8f6ff,.5));
// a planet with a face
const P=new T.Group();S.add(P);const pg=new T.IcosahedronGeometry(1,40);{const p=pg.attributes.position,v=new T.Vector3(),C=[];for(let i=0;i<40;i++){const a=rnd(i)*6.283,y=rnd(i+30)*2-1,r=Math.sqrt(1-y*y);if(Math.cos(a)*r>.62&&Math.abs(y)<.6)continue;C.push([new T.Vector3(Math.sin(a)*r,y,Math.cos(a)*r),.1+.17*rnd(i+70)])}for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);let h=0;for(const[q,r]of C){const d=v.distanceTo(q)/r;if(d<1.4)h+=r*.2*(d<1?-(1-d*d)*.8+.25*d*d:.25*(1-ss(1,1.4,d)))}v.multiplyScalar(1+h);p.setXYZ(i,v.x,v.y,v.z)}pg.computeVertexNormals()}
add(P,pg,M(0xb9a48e,{roughness:1}));const pE=eyes(P,.3,.24,.86,.12),pM=mouth(P,0,-.3,.95,1.3);
const heat=[];for(let i=0;i<34;i++)heat.push(sprite(i%2?0xff7a2a:0xffc04a,.9,GL,false));
// customer: a crater ball, sunglasses for the day, a woolly hat for the night
{const g=pg.clone();add(K,g,M(0xb6a6c8,{roughness:.95}),0,1.02,0,[.92,.98,.88]).rotation.y=.2;const kE=eyes(K,.28,.22,.72,1.2,0x8f7fa6);K.userData.e=kE;K.userData.m=mouth(K,0,.78,.86);
 const w=M(0x2f6bff,{roughness:.95}),w2=M(0xffffff,{roughness:1});add(K,new T.SphereGeometry(.86,30,14,0,6.3,0,1.25),w,0,1.3,-.06,[1,.95,1]);const r=add(K,new T.TorusGeometry(.8,.13,12,36),w2,0,1.56,-.06);r.rotation.x=Math.PI/2;add(K,sph,w2,0,2.2,-.06,.2);for(const s of[-1,1]){add(K,sph,w,s*.86,1.2,-.02,[.12,.24,.2])}
 for(const s of[-1,1])add(K,sph,M(0x9a8ab0),s*.35,.1,.15,[.25,.14,.33])}
const kA=limb(K,0x9a8ab0,.09),kB=limb(K,0x9a8ab0,.09);
const pl=new T.Plane(new T.Vector3(-1,0,0),0),pr=new T.Plane(new T.Vector3(1,0,0),0),pL=mkPizza(pl),pR=mkPizza(pr);for(const q of[pL,pR]){q.g.position.y=.03;Z.add(q.g)}
const cr=[];for(let i=0;i<9;i++){const o=add(pR.g,new T.ConeGeometry(.05,.22+.12*rnd(i),8),ic,.12+.4*rnd(i+3),.2,(rnd(i+6)-.5)*.8);o.rotation.z=-.4+rnd(i)*.8;cr.push(o)}
const mound=add(S,sph,M(0x4a58b0,{roughness:1}),1.1,-.12,-.1,[1.0,.4,.8]);review('PICK','ONE');
const both=(b)=>{pz.g.visible=false;pL.g.visible=pR.g.visible=true;const n=new T.Vector3(),o=new T.Vector3();Z.updateWorldMatrix(true,true);o.setFromMatrixPosition(Z.matrixWorld);n.set(1,0,0).transformDirection(Z.matrixWorld);pr.setFromNormalAndCoplanarPoint(n,o);pl.setFromNormalAndCoplanarPoint(n.clone().negate(),o);pL.col('burnt',b);pR.col('frozen',b);cr.forEach((c,i)=>c.scale.setScalar(ss(.3+i*.05,.6+i*.05,b)))};
const DAY={top:'#1a0d1e',low:'#4a2418',sun:'#ffdca0',si:4.2,h1:'#ffd9a0',h2:'#9a5a2a',hi:1.5,bc:'#ffb060',bi:1.5},NIGHT={top:'#070a26',low:'#141c52',sun:'#c4d4ff',si:2.6,h1:'#7f9cff',h2:'#2a357a',hi:1.8,bc:'#7fc0ff',bi:2.4,sp:[5,8,6]},HALF={top:'#120a2a',low:'#3a2148',sun:'#ffdca0',si:3.6,h1:'#ffd0b0',h2:'#7a6a9a',hi:1.5,bc:'#6fa8ff',bi:2.6,sp:[-7,7,7]};
start({hi:/MERCURY|430|180|NO|MIDDLE|BURNT|FROZEN|STAR/,grad:'14,6,30',shot(i,u,D,k,t){
 mound.visible=false;P.visible=false;heat.forEach(h=>h.visible=false);drops.forEach(d=>d.visible=false);ices.forEach(d=>d.visible=false);breath.forEach(d=>d.visible=false);day.visible=night.visible=true;pL.g.visible=pR.g.visible=false;glow.visible=disc.visible=true;starf.visible=true;blue.intensity=0;split(true);light(HALF);
 const sunAt=(X,Y,Z,r)=>{disc.position.set(X,Y,Z);disc.scale.setScalar(r);glow.position.set(X,Y,Z+1);glow.scale.setScalar(r*7)};sunAt(-13,13,-46,4.4);
 const cust=(m='sad')=>{K.position.y=.2;mound.visible=true;K.userData.e(-.6,-.6,window.bl,1.05,.25);K.userData.m(m);kA([-.85,1.0,.2],[-.95,.72,.62]);kB([.85,1.0,.2],[1.05,.6,.5]);blue.position.set(2.6,2.6,3);blue.intensity=26};
 if(i==0||i==LAST){door(t);both(1);cust();smoke(t,[-.45,1.05,1.2],1,0x2a2020,1.8,.35);if(i==0)doorCam(k);else return finale(u,D,t,kB,[.85,1.0,.2])}
 if(i==1||i==2){const n=i==2;split(false);day.visible=!n;night.visible=n;light(n?NIGHT:DAY);if(n){glow.visible=disc.visible=false}else sunAt(-9,15,-46,8);
  ride(t,'o');V.position.set(.1,.07*Math.abs(Math.sin(t*13)),0);V.rotation.set(0,-.55+.04*Math.sin(t*3),.03*Math.sin(t*9)+(n?.02*Math.sin(t*60):0));day.position.z=night.position.z=((t*11)%22)-14;gE(n?.1:-.2,n?-.2:.3,1,1.12);
  if(n){ices.forEach((c,j)=>{c.visible=true;c.scale.setScalar(ss(.1+j*.06,.7+j*.06,u))});breath.forEach((b,j)=>{const q=(t*1.1+j/8)%1;b.visible=true;b.position.set(-.5-q*.9,1.75+q*.5,.95+q*.3);b.scale.setScalar(.35+q*.8);b.material.opacity=.55*(1-q)})}
  else drops.forEach((d,j)=>{const q=(t*1.5+rnd(j))%1,s=j%2?1:-1;d.visible=true;d.position.set(s*(.6+q*.45)+.32,2.35+q*.9-q*q*1.5+rnd(j+4)*.25,.35);d.scale.set(.055,.085,.055)});
  look(lp([3.0,2.3,7.4],[2.2,2.5,8.0],k),[.05,1.85,0]);return()=>n?thermo(u-.3,mix(20,-180,ss(.4,.72*D,u)),-200,60,'#3a9bff'):thermo(u-.3,mix(20,430,ss(.4,.72*D,u)),-20,450,'#ff3d1c')}
 if(i==3){day.visible=night.visible=false;G.visible=Z.visible=false;light({top:'#070a26',low:'#181038',sun:'#ffd9a0',si:5,h1:'#6f86ff',h2:'#2a2a6a',hi:1.0,bc:'#5f8cff',bi:1,sp:[-9,3,5]});P.visible=true;P.position.set(0,1.5,0);P.scale.setScalar(1.45);P.rotation.set(.02,.1,.02*Math.sin(t*50));pE(.7,.5+.2*Math.sin(t*3),1,1.1);pM('o',1);sunAt(-11,5,-26,3.4);
  heat.forEach((h,j)=>{const q=(t*.55+rnd(j))%1,a=-.9+rnd(j+3)*2.4;h.visible=true;const r=1.45+q*3.2;h.position.set(Math.cos(a)*r*.75+.3,1.5+Math.sin(a)*r+q*.4,.8);h.scale.setScalar(.75*(1-q)+.15);h.material.opacity=(1-q)*Math.min(1,q*8)});look(lp([0,1.9,9.8],[.3,1.9,8.8],k),[0,1.95,0])}
 if(i==4){V.visible=true;V.position.set(1.5,0,-1.4);V.rotation.y=-.7;fl.forEach(f=>f.visible=false);Z.position.set(0,1.02,1.05);Z.rotation.x=.3;lid.rotation.x=-2.3*eb(cl(u/.3));gE(.1*Math.sin(t*2),-.05,window.bl,1.08);gM('smile');sparkle(t,[0,1.45,1.1],ss(.3,.6,u));blue.position.set(3,2.5,2.5);blue.intensity=22;look(lp([0,3.1,8.4],[0,2.95,7.4],ss(0,1,k)),[0,1.75,0])}
 if(i==5){const b=ss(.05,.95*D-.25,u);Z.position.set(0,.98,1.15);Z.rotation.x=.42;Z.scale.setScalar(1.08);both(b);gE(.55*Math.sin(u*7),-.7,1,1+.18*b);gM(b>.25?'o':'smile',.8+.4*b);blue.position.set(2.6,2.6,3);blue.intensity=26;smoke(t,[-.4,1.15,1.2],b*.9,0x2a2020,1.6,.3);look(lp([0,3.3,5.7],[0,3.1,5.3],k),[0,1.62,.5])}
}});
