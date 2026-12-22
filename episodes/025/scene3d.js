import * as Q from '../../kit/world3d.js';import {play,PR,C,fxs,card,setNames} from '../../kit/island.js';
const {cl,ss,mix,eb,tx,pop,YEL,INK,lerpc,T,x,S,add,B,M,sph,sprite,GL,rnd}=Q;
const at=(p,X,Y,Z,s=1,ry=0,rz=0)=>{const g=PR[p];g.visible=true;g.position.set(X,Y,Z);g.scale.setScalar(s);g.rotation.set(0,ry,rz)};
card('votes',1.9,.95,(q,w,h)=>{q.fillStyle='#fff8ea';q.fillRect(0,0,w,h);q.fillStyle='#e03418';q.textAlign='center';q.font='130px L';q.fillText('SUN: OUT',w/2,165);q.fillStyle='#17103b';q.font='80px L';q.fillText('8 VOTES',w/2,290)});
play({part:"SEASON FINALE",end:["SEASON 2?", "comment", "MORE"],hi:/SUN|LIGHT|DARK|FREEZING|LIFE|PLEASE|VOTE|FAMILY|PLANET|KING|DWARF|MORE/,shots:[
 {c:'boss',a:'nine:dark:point',set:'night',sh:.05,k:[1.1,1.0],x3(){setNames({nine:'PLANET NINE'});at('votes',0,1.25,2.1,1.25)}},
 {c:'boss',a:'sun:sad',set:'night',k:[1.05,.95],x3(t,u,D){at('case',1.75,0,.6,1.4);if(u>D-.55){Q.sun.intensity*=.25;Q.hemi.intensity*=.4;Q.back.intensity*=.4}}},
 {c:'solo',a:'earth:scared:cheeks',set:'dark',k:[1.08,.95],bg:['mars:scared','venus:scared'],bgw:4,x3(t){fxs.rain(t*.5,0,4,2.4)}},
 {c:'solo',a:'pluto:smug:hips',set:'dark',k:[1.05,.88]},
 {c:'duo',a:'pluto:sus',b:'earth:cry:hold',set:'dark',k:[1.05,.95]},
 {c:'solo',a:'pluto:sad',set:'dark',k:[1.08,.82],x3(t,u,D){const k=ss(D-1.1,D-.1,u);Q.sun.intensity=mix(1.7,3.6,k);Q.sun.color.set(lerpc('#7f9cff','#ffe0a0',k));Q.hemi.intensity=mix(1,1.6,k)}},
 {c:'tower',a:'pluto:happy:cheeks',b:'sun:happy:hips',aey:.7,k:[1.08,1.0],bg:['earth:happy:up','saturn:happy:up'],bgw:7},
 {c:'group',a:'ceres:happy:up eris:happy:up pluto:happy:up makemake:happy:up haumea:happy:up',k:[1.05,.95],x3(t){fxs.dance(t);const P=C.pluto;at('crown',P.g.position.x,1.38*P.r+P.r*1.16,P.g.position.z-.02,.82,t*.4)}},
 {c:'boss',a:'hole:dark',set:'space',k:[1.25,1.0],fl:.0,sh:.05}
]});
