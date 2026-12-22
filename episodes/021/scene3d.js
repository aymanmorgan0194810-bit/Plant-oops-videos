import * as Q from '../../kit/world3d.js';import {play,PR,C,fxs,card,setNames} from '../../kit/island.js';
const {cl,ss,mix,eb,tx,pop,YEL,INK,lerpc,T,x,S,add,B,M,sph,sprite,GL,rnd}=Q;
const at=(p,X,Y,Z,s=1,ry=0,rz=0)=>{const g=PR[p];g.visible=true;g.position.set(X,Y,Z);g.scale.setScalar(s);g.rotation.set(0,ry,rz)};
card('photo',1.5,1.2,(q,w,h)=>{q.fillStyle='#fff8ea';q.fillRect(0,0,w,h);q.fillStyle='#1a1440';q.fillRect(20,20,w-40,h-90);q.fillStyle='#a4f0f0';q.beginPath();q.arc(200,250,95,0,7);q.fill();q.fillStyle='#0a0620';q.beginPath();q.arc(420,190,135,0,7);q.fill();q.fillStyle='#c79aff';q.beginPath();q.ellipse(378,175,22,13,-.3,0,7);q.fill();q.beginPath();q.ellipse(450,175,22,13,.3,0,7);q.fill();q.strokeStyle='#ff3b4e';q.lineWidth=12;q.beginPath();q.arc(420,190,158,0,7);q.stroke();q.fillStyle='#17103b';q.font='44px L';q.fillText('4 BILLION YEARS AGO',70,h-22)});
play({part:"EPISODE 6",end:["WHO", "is in", "THE PHOTO?"],hi:/HIT|WHO|LAZY|SIDE|BILLIONS|BIGGER|LOOK|NIGHT|EATEN|PHOTO|THAT/,shots:[
 {c:'solo',a:'uranus:angry:hips',sh:.1,bg:['mars:shock','mercury:shock'],bgw:4.6,k:[1.12,1.0]},
 {c:'solo',a:'saturn:happy:shrug',bg:['uranus:angry'],bgw:3},
 {c:'solo',a:'uranus:angry:up',note:['TILTED 98 DEGREES'],na:.8,bg:['neptune:sus','saturn:smug'],bgw:4.6},
 {c:'solo',a:'neptune:sus',set:'booth',k:[1.08,.88],note:['THE IMPACT','ABOUT 4 BILLION YEARS AGO'],na:.5},
 {c:'solo',a:'earth:shock:cheeks',bg:['mars:sus','venus:sus','mercury:sus'],bgw:2.4,k:[1.1,.95]},
 {c:'duo',a:'uranus:angry:pointR',b:'jupiter:sus',set:'night',sh:.05},
 {c:'boss',a:'jupiter:smug:shrug',set:'night',bg:['uranus:scared'],bgw:3},
 {c:'solo',a:'neptune:shock:hold',set:'night',k:[1.1,.95],x3(){at('photo',0,.95,1.05,1);}},
 {c:'solo',a:'uranus:scared',set:'night',k:[1.0,.9],fl:.0,x3(t,u){at('photo',0,mix(.9,1.75,eb(cl(u/.3))),mix(1,2.7,eb(cl(u/.3))),mix(1,1.55,cl(u/.3)))}}
]});
