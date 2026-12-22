import * as Q from '../../kit/world3d.js';import {play,PR,C,fxs,card,setNames} from '../../kit/island.js';
const {cl,ss,mix,eb,tx,pop,YEL,INK,lerpc,T,x,S,add,B,M,sph,sprite,GL,rnd}=Q;
const at=(p,X,Y,Z,s=1,ry=0,rz=0)=>{const g=PR[p];g.visible=true;g.position.set(X,Y,Z);g.scale.setScalar(s);g.rotation.set(0,ry,rz)};
play({part:"EPISODE 7",end:["JUPITER:", "HERO", "or VILLAIN?"],hi:/PROTECT|WELCOME|DINOSAURS|1994|21|HITS|ROCKS|THROW|REMEMBER|MAYBE|NAMES|GATE/,shots:[
 {c:'boss',a:'jupiter:smug:hips',k:[1.1,1.0],bg:['saturn:happy','neptune:happy'],bgw:5.6},
 {c:'solo',a:'earth:angry:hold',punch:.9,x3(){at('dino',0,.12,1.25,.72)}},
 {c:'boss',a:'jupiter:angry:up',note:['COMET SHOEMAKER-LEVY 9','JULY 1994'],na:.5,x3(t,u){fxs.hits(t,u,0,2.1,1.35)}},
 {c:'solo',a:'saturn:sad',set:'booth'},
 {c:'duo',a:'mars:angry:pointR',b:'jupiter:sus',x3(t,u){fxs.fly(t,cl((u-.7)/1.1),[1.7,2.6,1.2],[-4.4,2.2,2.4])}},
 {c:'solo',a:'earth:sad:hold',set:'night',k:[1.05,.78],bg:['jupiter:scared'],bgw:3,x3(){at('dino',0,.12,1.25,.72)}},
 {c:'solo',a:'jupiter:scared:shrug',set:'night',k:[1.05,.92],fl:1.25},
 {c:'solo',a:'earth:cry:hold',set:'night',k:[1.05,.92],bg:['mars:sad','venus:sad'],bgw:4,x3(t){at('dino',0,.12+.04*Math.sin(t*9),1.25,.72)}},
 {c:'solo',a:'mercury:scared:pointR',set:'night',k:[1.1,.9],bg:['saturn:scared','neptune:scared'],bgw:4,fl:.55}
]});
