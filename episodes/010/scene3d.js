import {T,S,x,LAST,M,B,sph,box,cyl,add,sun,hemi,sky,light,starf,sprite,GL,SM,ctex,terrain,lerpc,noise,rnd,cl,ss,mix,lp,eb,eyes,limb,mouth,G,gE,gM,lA,rA,lL,rL,up,Z,lid,pz,mkPizza,V,fl,smoke,sparkle,review,badge,thermo,look,shake,K,ride,door,doorCam,finale,start,pop,tx} from '../../kit/world3d.js';
// Mars: butterscotch sky, red dunes, far mesas, a dust devil, and a small rover as the customer.
const hf=(X,Z)=>{const d=Math.hypot(X,Z),f=ss(3,12,d);return f*(Math.sin(X*.55+noise(X*.15,Z*.2)*2.2+Z*.25)*.32+noise(X*.3,Z*.3)*.5)+Math.sin(X*2.6+noise(X*.4,Z*.5)*2)*.018};
const land=terrain(hf,(X,Z,h)=>lerpc('#a8411c','#ec8a4c',.45+.35*noise(X*.7+2,Z*.7)+h*.3),170,280,false);S.add(land);
const far=new T.Group();S.add(far);for(let i=0;i<9;i++){const a=(i-4)*13+rnd(i)*6,h=5+rnd(i+4)*9;const m=add(far,cyl(4+rnd(i)*3,7+rnd(i+2)*4,h,9),M(i%2?0xb4532c:0xc2653a,{roughness:1,flatShading:true}),a,h/2-1.5,-58-rnd(i+6)*20);m.castShadow=false}
for(let i=0;i<40;i++){const a=rnd(i)*6.283,d=4+rnd(i+90)*24,s=.12+rnd(i+40)*.55;if(Math.sin(a)*d>1.5&&d<9)continue;const r=add(land,new T.DodecahedronGeometry(1,0),M(i%3?0x8a3a1c:0x6e2c16,{roughness:1,flatShading:true}),Math.cos(a)*d,s*.3,Math.sin(a)*d-3,[s,s*.7,s*1.1]);r.rotation.set(rnd(i)*3,rnd(i+7)*6,0)}
const ramp=add(S,new T.DodecahedronGeometry(1,1),M(0x8a3a1c,{roughness:1,flatShading:true}),0,0,0,[.8,.35,.6]);
const dd=[];for(let i=0;i<90;i++)dd.push(sprite(i%3?0xa04a20:0xd07a3e,.5));
const dust=(t,X,Zz,s,a)=>dd.forEach((m,i)=>{const h=(i/90+t*.12)%1,r=(.25+1.5*h*h+.25*Math.sin(h*9+t*3))*s,q=t*(7-3*h)+i*2.4;m.visible=a>0;m.position.set(X+Math.cos(q)*r+Math.sin(h*5+t*1.6)*.5*s*h,h*7.5*s,Zz+Math.sin(q)*r);m.scale.setScalar((.55+1.35*h)*s);m.material.opacity=a*.5*(1-ss(.8,1,h))});
const sandM=M(0xc05a2a,{roughness:1}),grains=[];for(let i=0;i<60;i++){const a=rnd(i)*6.283,d=Math.sqrt(rnd(i+20))*.62;grains.push(add(pz.g,new T.DodecahedronGeometry(1,0),sandM,Math.cos(a)*d,.13+rnd(i)*.03,Math.sin(a)*d,.025+.045*rnd(i+5)))}
const pile=add(pz.g,sph,M(0xc4602e,{roughness:1}),.05,.08,0,[.5,.2,.46]);
const sand=k=>{pz.col('sandy',.85*k);grains.forEach(g=>g.visible=k>.1);pile.visible=k>.1;pile.scale.set(.42*k,.2*k,.4*k)};
// customer: a little rover with a big camera head
{const w=M(0xf2f2ee,{roughness:.5}),d=M(0x2b2b38),o=M(0x2fb6a8,{roughness:.4});add(K,box(1.25,.42,.95),w,0,.78,0);add(K,box(1.3,.1,1.0),o,0,.98,0);add(K,box(.5,.16,.5),d,.25,1.08,-.15);for(const s of[-1,1])for(const z of[-.42,0,.42]){add(K,cyl(.21,.21,.2,20),d,s*.72,.21,z).rotation.z=Math.PI/2;add(K,cyl(.09,.09,.22,12),o,s*.72,.21,z).rotation.z=Math.PI/2}
 add(K,cyl(.075,.09,.75,14),d,0,1.32,.1);const h=new T.Group();h.position.set(0,1.9,.1);K.add(h);add(h,box(1.02,.56,.44),w);add(h,box(1.08,.09,.5),o,0,.28,0);const e=eyes(h,.25,.235,.2,0,0xd8d8d2);K.userData.h=h;K.userData.e=e;add(K,cyl(.02,.02,.7,8),d,-.45,1.35,-.35);add(K,sph,B(0xff4a3a),-.45,1.72,-.35,.06);
 for(let i=0;i<14;i++)add(K,sph,sandM,(rnd(i)-.5)*1.1,1.03,(rnd(i+3)-.5)*.8,[.09+.08*rnd(i+1),.03,.09]).castShadow=false}
const kA=limb(K,0x2b2b38,.06),kB=limb(K,0x2b2b38,.06);review('WHO','ORDERED','SAND?');
const MARS={top:'#c7703e',low:'#ffd2a0',fog:['#f3b27c',14,90],sun:'#ffe6c8',si:3.7,h1:'#ffd2a8',h2:'#a04a22',hi:1.5,bc:'#ff9a60',bi:1.8};
start({hi:/MARS|38%|TOPPINGS|BUMP|EVERY|DEVIL|MOUNTAIN|STAR/,grad:'60,16,6',shot(i,u,D,k,t){
 light(MARS);starf.visible=false;dust(t,0,0,1,0);ramp.visible=false;land.position.z=0;sand(0);
 const cust=()=>{K.scale.setScalar(.95);K.position.x=.98;K.userData.h.rotation.set(.12,-.1,.05*Math.sin(t*3));K.userData.e(-.5,-.75,window.bl,1.08,.42);kA([-.6,.85,.4],[-.72,.55,.95]);kB([.6,.85,.4],[.85,.75,.85])};
 if(i==0||i==LAST){door(t);sand(1);cust();dust(t,2.6,-15,1.35,1.2);if(i==0)doorCam(k);else return finale(u,D,t,kB,[.6,.85,.4])}
 if(i==1){const j=cl((u-.35)/(D-.35)),y=u<.35?0:4*2.4*j*(1-j*.92);ride(t,'o');gM(u<.35?'smile':'o',1.2);gE(.2,-.4,1,1.12);V.position.set(mix(-1.4,.7,u/D),y+.05,0);V.rotation.set(u<.35?-.1:mix(-.45,.25,j),-1.05,0);land.position.z=0;ramp.visible=true;ramp.position.set(-1.55,.05,.3);look([.2,2.5+.66*y,mix(10,10.8,k)],[0,1.95+.66*y,0]);return()=>badge(u-.7,'38%',"OF EARTH'S",'GRAVITY',1560)}
 if(i==2||i==3){const f=i==2?ss(.3*D,D,u):1-ss(.02,.55*D,u),b=i==2?Math.sin(cl(u/.35)*Math.PI)*.25:0;G.position.y=b;Z.position.set(0,1.0+b,1.02);Z.rotation.x=.2;lid.rotation.x=-2.35;pz.tops.forEach((o,j)=>{const h=f*(1.0+1.25*rnd(j+3)),q=j*2.4+t*.5;o.m.position.set(o.p.x*(1+f*.55)+Math.cos(q)*.12*f,o.p.y+h,o.p.z*(1-f*.3)+.15*f);o.m.rotation.set(f*(t*1.3+j),o.r+f*t,f*j);o.m.scale.copy(o.s).multiplyScalar(1+.35*f)});
  gE(.35*Math.sin(t*5)*f,mix(-.6,.75,f),window.bl,1.08+.1*f);gM(i==2&&f>.12?'o':'smile',1.1);if(i==3){const c=.55*D;G.position.y=shake(u-c,.07,8);sparkle(t,[0,1.5,1.05],ss(c,c+.2,u))}look(i==2?lp([0,2.7,7.4],[0,2.9,7.0],k):lp([0,2.9,7.0],[0,3.1,6.2],k),[0,1.9,.3])}
 if(i==4){const a=.6*D,m=ss(.28*D,a+.1,u),cov=ss(a-.05,a+.25,u)*(1-ss(D-.42,D-.1,u)),dn=u>a+.25;Z.position.set(-.1,1.0,1.02);Z.rotation.x=.3;lid.rotation.x=-2.95;G.position.x=-.1;gE(u<.3*D?.1:.75,u<.3*D?-.6:.55,1,1+.2*m);gM(u<.28*D?'smile':'o',1.2);dust(t,mix(2.7,0,m),mix(-9,.6,m),mix(1.15,.95,m),1.5*(1-ss(D-.4,D-.02,u)));sand(ss(a+.1,a+.35,u));G.rotation.y=dn?0:.35*m;smoke(t,[0,.6,2.3],cov*1.5,0xe08a50,2.2,3,2.6);look(lp([0,2.4,8.6],[0,2.7,7.6],ss(0,1,k)).map((q,j)=>q+(j<2?shake(u-a,.09,3):0)),[0,2.0,0])}
}});
