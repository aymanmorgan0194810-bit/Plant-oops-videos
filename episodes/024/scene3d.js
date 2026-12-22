import * as Q from '../../kit/world3d.js';import {play,PR,C,fxs,card,setNames} from '../../kit/island.js';
const {cl,ss,mix,eb,tx,pop,YEL,INK,lerpc,T,x,S,add,B,M,sph,sprite,GL,rnd}=Q;
const at=(p,X,Y,Z,s=1,ry=0,rz=0)=>{const g=PR[p];g.visible=true;g.position.set(X,Y,Z);g.scale.setScalar(s);g.rotation.set(0,ry,rz)};
card('diary',1.0,1.15,(q,w,h)=>{q.fillStyle='#ffb52e';q.fillRect(0,0,w,h);q.strokeStyle='#8a3a00';q.lineWidth=14;q.strokeRect(16,16,w-32,h-32);q.fillStyle='#8a3a00';q.textAlign='center';q.font='70px L';q.fillText("SUN'S",w/2,190);q.fillText('DIARY',w/2,265);q.font='34px L';q.fillText('DO NOT READ!',w/2,360)});
play({part:"EPISODE 9",end:["VOTE THE", "SUN OUT?", "YES or NO"],hi:/DIARY|BACK|5 BILLION|RED GIANT|MEAN|EAT|ME|VENUS|MAYBE|VOTE|OUT/,shots:[
 {c:'solo',a:'mercury:shock:up',k:[1.12,.95],sh:.1,bg:['mars:shock','earth:shock'],bgw:4,x3(t){at('diary',.74,1.42,.45,.5,-.2,.12*Math.sin(t*14))}},
 {c:'boss',a:'sun:shock:point',bg:['saturn:sus','neptune:sus'],bgw:5.8,sh:.05},
 {c:'solo',a:'mercury:scared:hold',set:'night',k:[1.08,.92],x3(){at('diary',0,.36,.95,.52)},note:['IN ABOUT','5 BILLION YEARS'],na:.4,ny:1770},
 {c:'solo',a:'venus:sus',set:'night',bg:['mars:scared','saturn:scared'],bgw:4.4},
 {c:'solo',a:'mercury:shock:hold',set:'night',k:[1.05,.82],bg:['sun:dark'],bgw:3,x3(){at('diary',0,.36,.95,.52)}},
 {c:'duo',a:'mercury:scared:pointR',b:'venus:shock',set:'night',sh:.6},
 {c:'solo',a:'earth:scared',set:'night',k:[1.05,.8]},
 {c:'boss',a:'sun:dark:shrug',set:'night',k:[1.1,.9],red:1,fl:.0},
 {c:'tower',a:'pluto:angry:up',b:'sun:scared',set:'night',aey:0,sh:.05,k:[1.05,.9]}
]});
